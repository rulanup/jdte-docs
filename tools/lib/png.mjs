// PNG 尺寸读取：只解析 IHDR 的宽高，不解码像素。

const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/** 读取 PNG 的 IHDR 宽高；不是合法 PNG 时抛错。 */
export function readPngSize(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 24 || !buffer.subarray(0, 8).equals(SIGNATURE)) {
    throw new Error('不是合法的 PNG：缺少 8 字节签名或 IHDR');
  }
  if (buffer.toString('latin1', 12, 16) !== 'IHDR') {
    throw new Error('不是合法的 PNG：首个块不是 IHDR');
  }
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  if (width === 0 || height === 0) {
    throw new Error('不是合法的 PNG：IHDR 宽高为 0');
  }
  return { width, height };
}
