// zip 条目读取：只读中央目录并按需 inflate，绝不把条目解压到磁盘。

import fs from 'node:fs';
import zlib from 'node:zlib';

const EOCD_SIGNATURE = 0x06054b50;
const CENTRAL_SIGNATURE = 0x02014b50;
const LOCAL_SIGNATURE = 0x04034b50;
const EOCD_SIZE = 22;
const MAX_COMMENT = 0xffff;
const CENTRAL_HEADER_SIZE = 46;
const LOCAL_HEADER_SIZE = 30;

/** 从 fd 的 position 处读满 length 字节（文件尾不足时返回已读到的部分）。 */
function readAt(fd, length, position) {
  const buffer = Buffer.alloc(length);
  const read = fs.readSync(fd, buffer, 0, length, position);
  return read === length ? buffer : buffer.subarray(0, read);
}

/** 在文件尾找中央目录结束记录：签名匹配且注释长度恰好抵到文件末尾的那一处。 */
function findEocd(tail) {
  for (let i = tail.length - EOCD_SIZE; i >= 0; i--) {
    if (tail.readUInt32LE(i) === EOCD_SIGNATURE && tail.readUInt16LE(i + 20) === tail.length - i - EOCD_SIZE) {
      return i;
    }
  }
  return -1;
}

/**
 * 读取 zip（jar）里某个条目的字节，支持 method 0（store）与 8（deflate）。
 * 条目不存在、压缩方法不支持或文件不是 zip 时抛错，错误信息带 entryPath。
 */
export function readZipEntry(jarPath, entryPath) {
  const fd = fs.openSync(jarPath, 'r');
  try {
    const size = fs.fstatSync(fd).size;
    const tailLength = Math.min(size, EOCD_SIZE + MAX_COMMENT);
    const tail = readAt(fd, tailLength, size - tailLength);
    const eocd = findEocd(tail);
    if (eocd < 0) {
      throw new Error(`不是合法的 zip（找不到中央目录结束记录）：${jarPath}`);
    }
    const centralDir = readAt(fd, tail.readUInt32LE(eocd + 12), tail.readUInt32LE(eocd + 16));
    for (let pos = 0; pos + CENTRAL_HEADER_SIZE <= centralDir.length; ) {
      if (centralDir.readUInt32LE(pos) !== CENTRAL_SIGNATURE) {
        throw new Error(`zip 中央目录损坏（偏移 ${pos}）：${jarPath}`);
      }
      const method = centralDir.readUInt16LE(pos + 10);
      const compressedSize = centralDir.readUInt32LE(pos + 20);
      const nameLength = centralDir.readUInt16LE(pos + 28);
      const extraLength = centralDir.readUInt16LE(pos + 30);
      const commentLength = centralDir.readUInt16LE(pos + 32);
      const localOffset = centralDir.readUInt32LE(pos + 42);
      const name = centralDir.toString('utf8', pos + CENTRAL_HEADER_SIZE, pos + CENTRAL_HEADER_SIZE + nameLength);
      if (name === entryPath) {
        if (method !== 0 && method !== 8) {
          throw new Error(`zip 条目 ${entryPath} 使用不支持的压缩方法 ${method}（${jarPath}）`);
        }
        const local = readAt(fd, LOCAL_HEADER_SIZE, localOffset);
        if (local.length < LOCAL_HEADER_SIZE || local.readUInt32LE(0) !== LOCAL_SIGNATURE) {
          throw new Error(`zip 条目 ${entryPath} 的本地文件头损坏（${jarPath}）`);
        }
        const dataStart = localOffset + LOCAL_HEADER_SIZE + local.readUInt16LE(26) + local.readUInt16LE(28);
        const raw = readAt(fd, compressedSize, dataStart);
        return method === 0 ? raw : zlib.inflateRawSync(raw);
      }
      pos += CENTRAL_HEADER_SIZE + nameLength + extraLength + commentLength;
    }
    throw new Error(`zip 条目不存在：${entryPath}（${jarPath}）`);
  } finally {
    fs.closeSync(fd);
  }
}
