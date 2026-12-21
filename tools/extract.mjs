import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { requireSource, readSiteConfig, generatedDir, readJson } from './lib/paths.mjs';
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

// 语言文件还有世界方块和提示文本。按实际物品注册取名，用手记物品表检查遗漏。
export function collectNames(root) {
  const java = file => fs.readFileSync(path.join(root,'src/main/java/com/jdte',file+'.java'),'utf8');
  const items = java('setup/JDTEItems');
  const fluids = java('setup/JDTEFluids');
  const goo = java('common/fluid/GooFluid');
  const ids = new Set();
  for (const [,id] of items.matchAll(/\b(?:ITEMS\.register|blockItem)\(\s*"(\w+)"/g)) ids.add(id);
  for (const [,id] of fluids.matchAll(/BUCKET_ITEMS\.register\(\s*"(\w+)"/g)) ids.add(id);
  const tints = {};
  for (const [,id,rgb] of fluids.matchAll(/new FuelFluid\("(\w+)",\s*0xff([\da-f]{6})/gi)) {
    tints[id+'_bucket'] = '#'+rgb;
  }
  for (const [,name,rgb] of goo.matchAll(/^\s*(\w+)\([^,\n]+,\s*(?:true|false),\s*0xff([\da-f]{6})\)/gmi)) {
    tints[name.toLowerCase()+'_goo_fluid_bucket'] = '#'+rgb;
  }
  for (const id of Object.keys(tints)) ids.add(id);
  const journal = readJson(path.join(root,'src/main/resources/assets/jdte/journal/items.json'));
  const mismatch = [...ids.symmetricDifference(new Set(Object.keys(journal)))];
  if (mismatch.length) throw Error('物品注册与工程手记不一致 '+mismatch.join(', '));
  const lang = readLang(root, LOCALE);
  const { entries, kinds } = entryNames(lang, [], ids);

  // 工程手记只列物品。独立注册的流体按源 ID 收录，流动状态与液体方块共用该条目。
  const sources = [...fluids.matchAll(/\bFLUIDS\.register\(\s*"(\w+)_source"/g)].map(m=>m[1]);
  for (const bucket of Object.keys(tints)) sources.push(bucket.replace(/_bucket$/, ''));
  for (const base of sources) {
    const source = base+'_source';
    const name = lang['fluid_type.jdte.'+base+'_type'];
    if (!name || !ids.has(base+'_bucket') || entries[source]) throw Error('流体注册信息不完整或重复 '+source);
    if (tints[base+'_bucket']) tints[source] = tints[base+'_bucket'];
    kinds[source] = 'fluid';
    entries[source] = name;
  }
  const lifeTint = java('client/JDTEClientSetup').match(/LifeFluidType\.FLOWING_TEXTURE,\s*0xff([a-f\d]{6})/i);
  if (!lifeTint) throw Error('未找到生命流体的显示颜色');
  tints.life_fluid_source = '#'+lifeTint[1].toLowerCase();
  return { names:{ locale: LOCALE, entries, kinds }, tints };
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

function collectIcons(root, site, names, tints) {
  const sources = resolveIconSources(root, site);
  const specs = Object.entries(names.kinds).map(([id,kind])=> {
    if (kind==='fluid') {
      const texture = id==='life_fluid_source' ? 'jdte:block/life_fluid_still' :
        id.endsWith('_fuel_source') ? 'jdte:block/fuel_still' : 'minecraft:block/water_still';
      const spec = resolveIcon(sources,id,kind,{[id]:texture});
      if (!tints[id]) throw Error('未找到流体颜色 '+id);
      return {...spec, tint:tints[id]};
    }
    if (!tints[id]) return resolveIcon(sources,id,kind,site.icons.overrides);
    const spec = resolveIcon(sources,id,kind,{[id]:['minecraft:item/bucket','minecraft:item/water_bucket']});
    return {...spec, tint:tints[id]};
  });
  const errors = specs.filter(s => s.unresolved);
  if (errors.length) throw Error(errors.map(s => s.id + ' ' + s.unresolved).join('\n'));
  return Object.fromEntries(specs.map(s => [s.id, s]));
}

/** 直接读取机型常量。历史发行说明的参数可能与当前实现不同。 */
function collectFacts(root) {
  const folder = path.join(root,'src/main/java/com/jdte/common');
  const facts = {};
  const extractor = ['OUTPUT_SLOTS','BASE_ENERGY_CAPACITY','BASE_FLUID_CAPACITY','BASE_RADIUS'];
  const fields = {AdvancedBioExtractor:extractor, ExtendedBioExtractor:extractor, LargeGreenhouse:['INPUT_SLOTS','STRUCTURE_WORK_MULTIPLIER']};
  for (const [type,keys] of Object.entries(fields)) {
    const code = fs.readFileSync(path.join(folder,'blockentities',type+'BE.java'),'utf8');
    const values = collectConstants(code);
    for (const key of keys) {
      if (!Number.isFinite(values[key])) throw Error(type+' 缺少常量 '+key);
      facts[type+'.'+key] = values[key];
    }
  }
  return facts;
}

/** 全部提取成功才更新已知快照，保留目录中的其他文件。 */
export function extract(root = requireSource(), site = readSiteConfig(), write = true) {
  const meta = collectMeta(root, site);
  const {names,tints} = collectNames(root);
  const icons = collectIcons(root, site, names, tints);
  const recipes = collectRecipes(root, names.entries);
  const overrides = parse(fs.readFileSync(path.join(generatedDir(),'../config-overrides.yaml'),'utf8'));
  const config = collectConfig(root, readLang(root), overrides);
  const data = { meta, names, icons, recipes, config, facts:collectFacts(root) };
  if (write) for (const [key,value] of Object.entries(data)) writeJson(path.join(generatedDir(),key+'.json'),value);
  console.log(write ? '写入快照' : '检查快照', meta.modVersion, { 条目:Object.keys(names.entries).length }, {
    流体: Object.values(names.kinds).filter(k=>k==='fluid').length, 图标: Object.keys(icons).length, 配方产物: Object.keys(recipes.byResult).length, 其他配方: recipes.special.length,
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
