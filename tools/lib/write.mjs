import fs from 'node:fs';
import path from 'node:path';
import { stringify } from 'yaml';

/** 递归按键字典序重排对象键；数组保持原顺序。 */
function sortKeys(value) {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value === null || typeof value !== 'object') return value;
  const sorted = {};
  for (const key of Object.keys(value).sort()) sorted[key] = sortKeys(value[key]);
  return sorted;
}

/** 稳定 JSON 文本：键字典序、2 空格缩进、末尾换行。 */
export function stableStringify(value) {
  return JSON.stringify(sortKeys(value), null, 2) + '\n';
}

function writeFile(filePath, text) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, text, 'utf8');
}

/** 以 stableStringify 写 JSON，父目录不存在时自动创建。 */
export function writeJson(filePath, value) {
  writeFile(filePath, stableStringify(value));
}

/** 以 yaml.stringify 写 YAML（键顺序保持传入顺序），父目录不存在时自动创建。 */
export function writeYaml(filePath, value) {
  writeFile(filePath, stringify(value));
}

/**
 * 清空生成物目录：解析后的绝对路径必须以 content/generated 结尾（先校验再删除），
 * 目录不存在时创建，清空后保留目录本身。
 */
export function clearGenerated(dir) {
  const resolved = path.resolve(dir);
  if (path.basename(resolved) !== 'generated' || path.basename(path.dirname(resolved)) !== 'content') {
    throw new Error(`拒绝清空非生成物目录：${resolved}（路径必须以 ${path.join('content', 'generated')} 结尾）`);
  }
  fs.mkdirSync(resolved, { recursive: true });
  for (const entry of fs.readdirSync(resolved)) {
    fs.rmSync(path.join(resolved, entry), { recursive: true, force: true });
  }
}
