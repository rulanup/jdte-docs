import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { requireSource, readSiteConfig, generatedDir } from './lib/paths.mjs';
import { readLang, entryNames } from './lib/lang.mjs';
import { readMeta } from './lib/meta.mjs';
import { clearGenerated, writeJson } from './lib/write.mjs';

const LOCALE = 'zh_cn';

/** content/site.yaml 的 lang.excludeEntryKeys，缺失时抛错并指出键名。 */
function excludeEntryKeys(site) {
  const keys = site.lang?.excludeEntryKeys;
  if (!Array.isArray(keys)) throw new Error('content/site.yaml 缺少 lang.excludeEntryKeys（字符串数组）');
  return keys;
}

function collectNames(sourceRoot, site) {
  const { entries, excluded, kinds } = entryNames(readLang(sourceRoot, LOCALE), excludeEntryKeys(site));
  return { locale: LOCALE, entries, excluded, kinds };
}

function namesStats(value) {
  return { 条目: Object.keys(value.entries).length, 排除键: value.excluded.length };
}

function collectMeta(sourceRoot) {
  return readMeta(sourceRoot);
}

/** 提取步骤，按顺序执行：collect 返回要写盘的值，stats 返回打印的统计；后续任务在数组末尾追加。 */
const STEPS = [
  { file: 'names.json', collect: collectNames, stats: namesStats },
  { file: 'meta.json', collect: collectMeta, stats: (meta) => meta },
];

/** 依次执行提取步骤：write 为 true 时先清空 content/generated 再写盘，否则只打印统计。 */
function runSteps(sourceRoot, site, write) {
  if (write) clearGenerated(generatedDir());
  for (const step of STEPS) {
    const value = step.collect(sourceRoot, site);
    if (write) writeJson(path.join(generatedDir(), step.file), value);
    const stats = Object.entries(step.stats(value)).map(([key, val]) => `${key} ${val}`).join('，');
    console.log(`${write ? '写入' : '检查'} ${step.file}：${stats}`);
  }
}

/** 命令行入口：--check 只打印统计；无参数时清空 content/generated 并写盘。 */
function main() {
  try {
    const sourceRoot = requireSource();
    const site = readSiteConfig();
    runSteps(sourceRoot, site, !process.argv.includes('--check'));
  } catch (err) {
    console.error(`提取失败：${err.message}`);
    process.exitCode = 1;
  }
}

// 主模块守卫：被 import 时不执行入口。
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
