import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { requireSource, readSiteConfig, generatedDir } from './lib/paths.mjs';
import { readLang, entryNames } from './lib/lang.mjs';
import { readMeta } from './lib/meta.mjs';
import fs from 'node:fs';
import { parse } from 'yaml';
import { writeJson } from './lib/write.mjs';
import { collectConfig } from './lib/config.mjs';
import { collectConstants } from './lib/java-scan.mjs';
import { collectRecipes } from './lib/recipes.mjs';
import { resolveIconSources, resolveIcon } from './lib/models.mjs';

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

function collectMeta(sourceRoot, site) {
  const meta = readMeta(sourceRoot);
  if (meta.modVersion !== site.version) throw Error('源码 ' + meta.modVersion + ' 与站点 ' + site.version + ' 不一致，请核对 JDTE_SRC 和 site.yaml');
  const toml = fs.readFileSync(path.join(sourceRoot, 'src/main/resources/META-INF/neoforge.mods.toml'), 'utf8');
  const deps = [...toml.matchAll(/modId\s*=\s*"(\w+)"[\s\S]*?versionRange\s*=\s*"([^"]+)"/g)];
  meta.dependencies = Object.fromEntries(deps.map(([,id,range])=>[id,range
    .replace('${jdt_mod_version}',meta.jdtModVersion).replace('${neo_version_range}',meta.neoVersionRange)]));
  if (!meta.dependencies.justdirethings || !meta.dependencies.neoforge) throw Error('未找到模组依赖');
  delete meta.dependencies.minecraft;
  return meta;
}

function collectIcons(root, site, names) {
  const sources = resolveIconSources(root, site);
  const specs = Object.entries(names.kinds).map(([id,kind])=>resolveIcon(sources,id,kind,site.icons.overrides));
  const errors = specs.filter(s => s.unresolved);
  if (errors.length) throw Error(errors.map(s => s.id + ' ' + s.unresolved).join('\n'));
  return Object.fromEntries(specs.map(s => [s.id, s]));
}

/** 直接读取机型常量。历史发行说明的参数可能与当前实现不同。 */
function collectFacts(root) {
  const folder = path.join(root,'src/main/java/com/jdte/common');
  const facts = {};
  for (const type of ['AdvancedBioExtractor','ExtendedBioExtractor']) {
    const code = fs.readFileSync(path.join(folder,'blockentities',type+'BE.java'),'utf8');
    const values = collectConstants(code);
    for (const key of ['OUTPUT_SLOTS','BASE_ENERGY_CAPACITY','BASE_FLUID_CAPACITY','BASE_RADIUS']) {
      if (!Number.isFinite(values[key])) throw Error(type+' 缺少常量 '+key);
      facts[type+'.'+key] = values[key];
    }
  }
  return facts;
}

/** 全部提取成功才更新已知快照，保留目录中的其他文件。 */
export function extract(root = requireSource(), site = readSiteConfig(), write = true) {
  const meta = collectMeta(root, site);
  const names = collectNames(root, site);
  const icons = collectIcons(root, site, names);
  const recipes = collectRecipes(root, names.entries);
  const overrides = parse(fs.readFileSync(path.join(generatedDir(),'../config-overrides.yaml'),'utf8'));
  const config = collectConfig(root, readLang(root), overrides);
  const data = { meta, names, icons, recipes, config, facts:collectFacts(root) };
  if (write) for (const [key,value] of Object.entries(data)) writeJson(path.join(generatedDir(),key+'.json'),value);
  console.log(write ? '写入快照' : '检查快照', meta.modVersion, namesStats(names), {
    图标: Object.keys(icons).length, 配方产物: Object.keys(recipes.byResult).length, 其他配方: recipes.special.length,
    配置节: config.sections.length, 配置项: config.sections.flatMap(s=>s.options).length, 已排除旧键: config.staleLangKeys.length,
  });
  return data;
}

/** 命令行入口：--check 只打印统计。 */
function main() {
  try {
    const sourceRoot = requireSource();
    const site = readSiteConfig();
    extract(sourceRoot, site, !process.argv.includes('--check'));
  } catch (err) {
    console.error(`提取失败：${err.message}`);
    process.exitCode = 1;
  }
}

// 主模块守卫：被 import 时不执行入口。
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
