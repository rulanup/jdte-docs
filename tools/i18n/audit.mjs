// Post-assembly semantic audit for a target locale.
// Usage: node tools/i18n/audit.mjs <locale> [--json]
import fs from 'node:fs';
import path from 'node:path';
import { repoRoot, readJson } from '../lib/paths.mjs';
import { HAN, NO_HAN_LOCALES } from './checks.mjs';
import { markdown } from '../lib/markdown.mjs';

const locale = process.argv[2];
if (!locale) { console.error('usage: node tools/i18n/audit.mjs <locale>'); process.exit(2); }
const root = repoRoot();
const srcDir = path.join(root, '.i18n/source');
const outDir = path.join(root, 'content/locales', locale);
const kinds = ['names', 'materials', 'config', 'pages', 'releases', 'summaries', 'ui'];
const src = Object.fromEntries(kinds.map(k => [k, readJson(path.join(srcDir, k + '.json'))]));
const tgt = Object.fromEntries(kinds.map(k => [k, readJson(path.join(outDir, k + '.json'))]));
const terms = readJson(path.join(outDir, 'terms.json'));

function flatten(value, prefix, out) {
  if (typeof value === 'string') { out.push([prefix, value]); return out; }
  if (Array.isArray(value)) { value.forEach((v, i) => flatten(v, prefix + '[' + i + ']', out)); return out; }
  if (value && typeof value === 'object') { for (const [k, v] of Object.entries(value)) flatten(v, prefix ? prefix + '.' + k : k, out); return out; }
  return out;
}
const flat = {};
for (const k of kinds) {
  const a = new Map(flatten(src[k], '', [])), b = new Map(flatten(tgt[k], '', []));
  flat[k] = { src: a, tgt: b };
}
const report = { locale, kinds: {}, collisions: [], glossary: [], identical: {} };
const errors = [], warnings = [];

// ---------- A. UI replacement collisions ----------
const ui = tgt.ui;
const keys = Object.keys(ui).sort((a, b) => b.length - a.length);
const pattern = new RegExp(keys.map(k => k.replace(/[.*+?^\x24{}()|[\]\\]/g, '\\\x24&')).join('|'), 'gu');
const htmlKinds = ['names', 'materials', 'config', 'pages', 'releases', 'summaries'];
for (const kind of htmlKinds) for (const [p, text] of flat[kind].tgt) {
  const replaced = text.replace(pattern, m => ui[m] === undefined ? m : ui[m]);
  if (replaced !== text) {
    const hits = keys.filter(k => text.includes(k) && ui[k] !== k);
    report.collisions.push({ kind, path: p, keys: hits, before: text.slice(0, 180), after: replaced.slice(0, 180) });
  }
}

// ---------- B. Han / residual script checks ----------
for (const kind of kinds) {
  let total = 0, han = 0, identical = 0, identicalHan = 0, maxIdenticalLen = 0;
  const identicalSamples = [];
  for (const [p, s] of flat[kind].src) {
    const t = flat[kind].tgt.get(p); total++;
    if (typeof t !== 'string') continue;
    const prose = t.replace(/\]\([^)]*\)/g, ']').replace(/https?:\/\/[^\s)]+/g, '');
    if (HAN.test(prose)) han++;
    if (s === t) { identical++; if (HAN.test(s)) { identicalHan++; maxIdenticalLen = Math.max(maxIdenticalLen, s.length); if (identicalSamples.length < 200) identicalSamples.push({ path: p, source: s }); } }
  }
  report.kinds[kind] = { strings: total, withHan: han, identical, identicalHan };
  report.identical[kind] = identicalSamples;
  if (NO_HAN_LOCALES.has(locale) && han) errors.push(kind + ': ' + han + ' target strings contain Han characters');
  if (CJK(locale) && identicalHan) warnings.push(kind + ': ' + identicalHan + ' strings identical to Simplified Chinese source (review whether valid in ' + locale + ')');
}
function CJK(l) { return l === 'ja' || l === 'zh-TW'; }

// ---------- C. Glossary consistency ----------
for (const id of Object.keys(terms.names)) {
  const zhName = src.names[id], targetName = terms.names[id];
  let expected = 0, matched = 0; const misses = [];
  for (const kind of ['config', 'pages', 'releases', 'summaries']) for (const [p, s] of flat[kind].src) {
    if (!s.includes(zhName)) continue;
    expected++;
    const t = flat[kind].tgt.get(p) || '';
    const hit = ['ja','zh-TW'].includes(locale) ? t.includes(targetName) : t.toLocaleLowerCase(locale).includes(targetName.toLocaleLowerCase(locale));
    if (hit) matched++;
    else if (misses.length < 8) misses.push({ kind, path: p, source: s.slice(0, 150), target: t.slice(0, 150) });
  }
  report.glossary.push({ id, zh: zhName, target: targetName, expected, matched, misses });
}

// ---------- C2. Rendered Markdown sanity: emphasis must not leak as literal markers ----------
const markdownIssues = [];
for (const [slug, p] of Object.entries(tgt.pages)) {
  const texts = [];
  if (p.intro) texts.push([slug + '.intro', p.intro]);
  for (const [id, [, body]] of Object.entries(p.sections)) texts.push([slug + '#' + id, body]);
  for (const [where, text] of texts) {
    if (!text) continue;
    const html = markdown(text, '/jdte-docs/').html;
    const visible = html.replace(/<pre>[\s\S]*?<\/pre>/g, '').replace(/<code>[\s\S]*?<\/code>/g, '');
    const bad = visible.match(/\*\*|::: (?:tip|warning|danger)/);
    if (bad) markdownIssues.push({ where, marker: bad[0] });
  }
}
report.markdownIssues = markdownIssues;

// ---------- D. forbidden renderings in corpus ----------
const corpus = JSON.stringify([tgt.pages, tgt.names, tgt.releases, tgt.summaries, tgt.materials]);
for (const wrong of terms.forbidden) if (corpus.toLowerCase().includes(wrong.toLowerCase())) errors.push('forbidden term present: ' + wrong);

fs.mkdirSync(path.join(root, '.i18n/audit'), { recursive: true });
fs.writeFileSync(path.join(root, '.i18n/audit', locale + '.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');
if (process.argv.includes('--json')) console.log(JSON.stringify(report, null, 2));
else {
  console.log('== audit ' + locale + ' ==');
  for (const [k, v] of Object.entries(report.kinds)) console.log('  ' + k.padEnd(10), 'strings', String(v.strings).padStart(4), 'Han', String(v.withHan).padStart(4), 'identical', String(v.identical).padStart(3), '(Han ' + v.identicalHan + ')');
  console.log('  UI-key overlaps in translated text (neutralized by content shielding):', report.collisions.length);
  console.log('  Rendered Markdown issues:', report.markdownIssues.length);
  for (const m of report.markdownIssues.slice(0, 10)) console.log('    - ' + m.where + ': literal ' + m.marker);
  for (const c of report.collisions.slice(0, 12)) console.log('    - ' + c.kind + ' ' + c.path + ' keys=' + c.keys.join('/') + ' :: ' + c.before.slice(0, 100));
  const g = report.glossary.filter(x => x.expected);
  const totalExp = g.reduce((a, x) => a + x.expected, 0), totalMatch = g.reduce((a, x) => a + x.matched, 0);
  console.log('  Glossary exact-name occurrences: ' + totalMatch + '/' + totalExp + ' matched across ' + g.length + ' canonical terms');
  for (const x of g.filter(x => x.expected && x.matched < x.expected)) console.log('    - ' + x.id + ' (' + x.zh + ' → ' + x.target + ') ' + x.matched + '/' + x.expected);
  console.log('  errors:', errors.length, errors.slice(0, 8));
  console.log('  warnings:', warnings.length, warnings.slice(0, 8));
}
if (errors.length) process.exitCode = 1;