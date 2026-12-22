// Merge translated work units into content/locales/<locale>/ and emit a glossary.
// Usage: node tools/i18n/assemble.mjs <locale> [--quiet]
import fs from 'node:fs';
import path from 'node:path';
import { repoRoot, readJson } from '../lib/paths.mjs';

const locale = process.argv[2];
if (!locale) { console.error('usage: node tools/i18n/assemble.mjs <locale>'); process.exit(2); }
const root = repoRoot();
const work = path.join(root, '.i18n');
const units = readJson(path.join(work, 'units.json'));
const srcDir = path.join(work, 'source');
const outDir = path.join(work, 'out', locale);
const destDir = path.join(root, 'content/locales', locale);
const writeJson = (file, data) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8'); };

const kinds = ['ui', 'config', 'names', 'materials', 'pages', 'releases', 'summaries'];
const merged = Object.fromEntries(kinds.map(k => [k, {}]));
const missing = [];
for (const [unit, meta] of Object.entries(units)) {
  const file = path.join(outDir, unit + '.json');
  if (!fs.existsSync(file)) { missing.push(unit); continue; }
  let data;
  try { data = readJson(file); } catch (e) { missing.push(unit + ' (invalid JSON: ' + e.message + ')'); continue; }
  if (meta.kind === 'pages' || meta.kind === 'config') Object.assign(merged[meta.kind], data);
  else merged[meta.kind] = data;
}
// Keep the same key order as the Chinese source pack.
for (const kind of ['pages', 'config']) {
  const order = Object.keys(readJson(path.join(srcDir, kind + '.json')));
  merged[kind] = Object.fromEntries(order.filter(k => k in merged[kind]).map(k => [k, merged[kind][k]]));
}
const haveNames = Object.keys(merged.names).length === Object.keys(readJson(path.join(srcDir, 'names.json'))).length;
const haveMaterials = Object.keys(merged.materials).length === Object.keys(readJson(path.join(srcDir, 'materials.json'))).length;
if (haveNames && haveMaterials) {
  const lines = ['# ' + locale + ' 术语对照表（由已完成的 names / materials 自动生成）', '', '> 翻译正文时，物品名与材料名必须与本表目标语言列完全一致。', '', '## 物品、方块与流体', '', '| 注册 ID | 简体中文（语义基准） | English (reference) | ' + locale + ' |', '|---|---|---|---|'];
  const zhNames = readJson(path.join(srcDir, 'names.json'));
  const enNames = readJson(path.join(root, 'content/locales/en/names.json'));
  for (const id of Object.keys(zhNames)) lines.push('| ' + id + ' | ' + zhNames[id] + ' | ' + enNames[id] + ' | ' + merged.names[id] + ' |');
  lines.push('', '## 外部材料', '', '| 注册 ID | 简体中文（语义基准） | English (reference) | ' + locale + ' |', '|---|---|---|---|');
  const zhM = readJson(path.join(srcDir, 'materials.json'));
  const enM = readJson(path.join(root, 'content/locales/en/materials.json'));
  for (const id of Object.keys(zhM)) lines.push('| ' + id + ' | ' + zhM[id] + ' | ' + enM[id] + ' | ' + merged.materials[id] + ' |');
  fs.mkdirSync(path.join(work, 'glossary'), { recursive: true });
  fs.writeFileSync(path.join(work, 'glossary', locale + '.md'), lines.join('\n') + '\n', 'utf8');
}
if (missing.length) { console.log(locale + ': incomplete, ' + missing.length + ' missing unit(s): ' + missing.join(', ')); process.exitCode = 1; }
else {
  for (const kind of kinds) writeJson(path.join(destDir, kind + '.json'), merged[kind]);
  // Terminology file: canonical names must agree with names.json; forbidden renderings must be absent.
  const specFile = path.join(root, 'tools/i18n/terms', locale + '.json');
  if (fs.existsSync(specFile)) {
    const spec = readJson(specFile);
    const names = {};
    for (const id of spec.names) { if (!merged.names[id]) throw Error('terms: unknown id ' + id); names[id] = merged.names[id]; }
    writeJson(path.join(destDir, 'terms.json'), { names, forbidden: spec.forbidden });
  } else console.log(locale + ': terms spec missing (tools/i18n/terms/' + locale + '.json); terms.json not written');
  console.log(locale + ': assembled ' + kinds.length + ' packs into content/locales/' + locale);
}
