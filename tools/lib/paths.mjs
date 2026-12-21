import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE_CONFIG = path.join(REPO_ROOT, 'content', 'site.yaml');
const DEFAULT_SOURCE = 'D:\\Code\\java\\JDTE';

/** 仓库根绝对路径（由本模块位置向上两级解析）。 */
export function repoRoot() {
  return REPO_ROOT;
}

/** 解析 content/site.yaml。 */
export function readSiteConfig() {
  return parse(fs.readFileSync(SITE_CONFIG, 'utf8'));
}

/** 源码根：JDTE_SRC > site.source.root > 默认 D:\Code\java\JDTE。 */
export function resolveSource() {
  return process.env.JDTE_SRC || readSiteConfig()?.source?.root || DEFAULT_SOURCE;
}

/** resolveSource() 并校验目录存在，缺失时抛错并提示 JDTE_SRC。 */
export function requireSource() {
  const source = resolveSource();
  if (!fs.existsSync(source) || !fs.statSync(source).isDirectory()) {
    throw new Error(`源码目录不存在：${source}（请设置 JDTE_SRC 环境变量或修改 content/site.yaml 的 source.root）`);
  }
  return source;
}

/** 生成物目录 <repo>/content/generated。 */
export function generatedDir() {
  return path.join(REPO_ROOT, 'content', 'generated');
}

/** 读取并解析 JSON，剥离前导 UTF-8 BOM。 */
export function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
}
