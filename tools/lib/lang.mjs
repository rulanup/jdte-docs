import path from 'node:path';
import { readJson } from './paths.mjs';

const LANG_DIR = path.join('src', 'main', 'resources', 'assets', 'jdte', 'lang');
const ENTRY_KEY = /^(block|item)\.jdte\.(.+)$/;
const CONFIG_PREFIX = 'config.jdte.jdte.';

/** 读取 <sourceRoot>/src/main/resources/assets/jdte/lang/<locale>.json（默认 zh_cn）。 */
export function readLang(sourceRoot, locale = 'zh_cn') {
  return readJson(path.join(sourceRoot, LANG_DIR, `${locale}.json`));
}

/**
 * 收敛 block.jdte.* 与 item.jdte.* 为「条目 id → 名称」（id 为去掉前缀后的全部剩余，可含点）。
 * kinds 按前缀取 'block' / 'item'，只覆盖 entries；excluded 只收 lang 中实际存在的排除键，顺序同传入顺序。
 */
export function entryNames(lang, excludeKeys, registered) {
  const excluded = excludeKeys.filter((key) => Object.hasOwn(lang, key));
  const skip = new Set(excluded);
  const entries = {};
  const kinds = {};
  for (const [key, name] of Object.entries(lang)) {
    const hit = ENTRY_KEY.exec(key);
    if (!hit || skip.has(key) || (registered && !registered.has(hit[2]))) continue;
    entries[hit[2]] = name;
    kinds[hit[2]] = hit[1];
  }
  for (const id of registered || []) {
    if (!entries[id]) throw Error('注册物品缺少中文名 '+id);
  }
  return { entries, excluded, kinds };
}

/**
 * 把 config.jdte.jdte.* 分类为节标题（titles，键为节名）与选项（options，键为 "<节>.<选项>"）。
 * 4 段为节标题、5 段为选项名、6 段且末段为 desc / tooltip 时归入对应选项；其它键一律忽略。
 */
export function classifyConfigKeys(lang) {
  const titles = {};
  const options = {};
  const details = [];
  for (const [key, value] of Object.entries(lang)) {
    if (!key.startsWith(CONFIG_PREFIX)) continue;
    const parts = key.split('.');
    if (parts.length === 4) {
      titles[parts[3]] = value;
    } else if (parts.length === 5) {
      options[`${parts[3]}.${parts[4]}`] = { name: value, desc: null, tooltip: null };
    } else if (parts.length === 6 && (parts[5] === 'desc' || parts[5] === 'tooltip')) {
      details.push([`${parts[3]}.${parts[4]}`, parts[5], value]);
    }
  }
  // 真实 lang 中有 desc 排在选项名之前的键，故等选项名收集完再挂载；无选项名的说明不单独成项。
  for (const [optionKey, field, value] of details) {
    if (Object.hasOwn(options, optionKey)) options[optionKey][field] = value;
  }
  return { titles, options };
}
