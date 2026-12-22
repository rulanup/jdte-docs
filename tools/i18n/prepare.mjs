// Build the Simplified Chinese source pack and split the translatable corpus into
// resumable work units under .i18n/. Run: node tools/i18n/prepare.mjs
import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { repoRoot, readJson } from '../lib/paths.mjs';
import { markdown } from '../lib/markdown.mjs';

const root = repoRoot();
const work = path.join(root, '.i18n',process.argv.includes('--audit')?'audit-current':'');
const enDir = path.join(root, 'content/locales/en');
const readEn = name => readJson(path.join(enDir, name + '.json'));
const srcDir = path.join(work, 'source');
const unitsDir = path.join(work, 'units');
for (const d of [srcDir, path.join(unitsDir, 'zh'), path.join(unitsDir, 'en')]) fs.mkdirSync(d, { recursive: true });
const writeJson = (file, data) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8'); };
const text = file => fs.readFileSync(path.join(root, file), 'utf8').replaceAll('\r\n', '\n');

// ---------- UI strings: keys are the Chinese template strings ----------
const enUi = readEn('ui');
const ui = Object.fromEntries(Object.keys(enUi).map(k => [k, k]));

// ---------- names / materials / releases / summaries ----------
const generated = readJson(path.join(root, 'content/generated/names.json'));
const enNames = readEn('names');
const names = {};
for (const id of Object.keys(enNames)) { if (!generated.entries[id]) throw Error('missing zh name ' + id); names[id] = generated.entries[id]; }
if (Object.keys(names).length !== Object.keys(generated.entries).length) throw Error('name count mismatch');

const yaml = file => parseYaml(text('content/' + file));
const materials = yaml('materials.yaml');
const enMaterials = readEn('materials');
if (JSON.stringify(Object.keys(materials).sort()) !== JSON.stringify(Object.keys(enMaterials).sort())) throw Error('materials keys differ');

const releases = {};
for (const row of yaml('releases.yaml')) releases[row[0]] = row[2];
const enReleases = readEn('releases');
if (JSON.stringify(Object.keys(releases).sort()) !== JSON.stringify(Object.keys(enReleases).sort())) throw Error('releases keys differ');

const entries = yaml('entries.yaml');
const enSummaries = readEn('summaries');
const summaries = {};
for (const id of Object.keys(enSummaries)) { if (!entries[id]?.summary) throw Error('missing summary ' + id); summaries[id] = entries[id].summary; }

// ---------- config ----------
const genCfg = readJson(path.join(root, 'content/generated/config.json'));
const enConfig = readEn('config');
const config = {};
const configNotes = [];
for (const sc of genCfg.sections) {
  const out = { title: sc.title, options: {} };
  const ref = enConfig[sc.id];
  if (!ref) throw Error('en config missing ' + sc.id);
  for (const o of sc.options) {
    const t = { name: o.name };
    // Chinese lang entries win; where the mod ships no Chinese description the
    // English in-source comment is the only available semantic source.
    const descZh = o.desc || o.commentEn || null;
    const hasEnDesc = Object.hasOwn(ref.options[o.key] || {}, 'desc');
    if (hasEnDesc) {
      if (!descZh) throw Error('no source description for ' + sc.id + '.' + o.key);
      t.desc = descZh;
      if (!o.desc) configNotes.push(sc.id + '.' + o.key + ' desc from English comment');
    }
    if (o.tooltip) t.tooltip = o.tooltip;
    out.options[o.key] = t;
  }
  config[sc.id] = out;
}

// ---------- pages ----------
function scanHeadings(body) {
  const lines = body.split('\n');
  const out = [];
  let fence = null, cur = null, intro = [];
  for (const line of lines) {
    const f = /^\s*(\x60{3,}|~{3,})/.exec(line);
    if (f) {
      const mark = f[1][0];
      if (!fence) fence = mark; else if (fence === mark) fence = null;
    }
    if (!fence) {
      const h = /^(#{1,6})[ \t]+(.+?)[ \t]*$/.exec(line);
      if (h && h[1].length <= 3) { cur = { depth: h[1].length, title: h[2].replace(/[ \t]+#+[ \t]*$/, '').trim(), lines: [] }; out.push(cur); continue; }
    }
    if (cur) cur.lines.push(line); else intro.push(line);
  }
  return { intro: intro.join('\n').trim(), headings: out.map(h => ({ depth: h.depth, title: h.title, body: h.lines.join('\n').trim() })) };
}

const enPages = readEn('pages');
const pages = {};
const pageNotes = [];
for (const [slug, ref] of Object.entries(enPages)) {
  let raw = text('content/pages/' + slug + '.md');
  let fm = {};
  if (raw.startsWith('---\n')) {
    const m = /^---\n([\s\S]*?)\n---\n/.exec(raw);
    if (!m) throw Error('bad frontmatter ' + slug);
    fm = parseYaml(m[1]);
    raw = raw.slice(m[0].length);
  }
  // JavaScript examples are shared verbatim by the generator; packs reference them as {{exampleN}}.
  let exampleIndex = 0;
  raw = raw.replace(/\x60\x60\x60js\n[\s\S]*?\x60\x60\x60/g, () => '{{example' + (exampleIndex++) + '}}');
  const parsed = markdown(raw, '/jdte-docs/');
  const scanned = scanHeadings(raw);
  const ids = parsed.toc.map(t => t.id);
  const refIds = Object.keys(ref.sections);
  if (JSON.stringify(ids) !== JSON.stringify(refIds)) { pageNotes.push('TOC mismatch ' + slug + '\n  zh=' + JSON.stringify(ids) + '\n  en=' + JSON.stringify(refIds)); continue; }
  if (parsed.toc.length !== scanned.headings.length) throw Error('heading scan mismatch ' + slug + ' toc=' + parsed.toc.length + ' scan=' + scanned.headings.length);
  const entry = {};
  if (Object.hasOwn(ref, 'title')) entry.title = fm.title;
  if (Object.hasOwn(ref, 'intro')) entry.intro = scanned.intro;
  if (Object.hasOwn(ref, 'summary')) entry.summary = fm.summary;
  entry.sections = {};
  parsed.toc.forEach((t, i) => { entry.sections[t.id] = [t.title, scanned.headings[i].body]; });
  pages[slug] = entry;
}
if (pageNotes.length) { console.log(pageNotes.join('\n')); throw Error('page structure mismatches: ' + pageNotes.length); }

const pack = { ui, config, names, materials, pages, releases, terms: null, summaries };
for (const [k, v] of Object.entries({ ui, config, names, materials, pages, releases, summaries })) writeJson(path.join(srcDir, k + '.json'), v);

// ---------- chunking ----------
const stats = {};
function chunkObject(name, obj, measure, target) {
  const keys = Object.keys(obj);
  const items = keys.map(k => ({ k, size: measure(obj[k]) }));
  const total = items.reduce((a, b) => a + b.size, 0);
  // Choose chunk count so that each chunk stays below the target character budget.
  const n = Math.max(1, Math.ceil(total / target));
  const chunks = Array.from({ length: n }, () => ({ keys: [], size: 0 }));
  // Greedy longest-processing-time first keeps page groups balanced, then order keys back to source order.
  for (const it of [...items].sort((a, b) => b.size - a.size)) {
    const c = chunks.reduce((a, b) => (a.size <= b.size ? a : b));
    c.keys.push(it.k); c.size += it.size;
  }
  for (const c of chunks) c.keys.sort((a, b) => keys.indexOf(a) - keys.indexOf(b));
  const nonEmpty = chunks.filter(c => c.keys.length);
  nonEmpty.forEach((c, i) => {
    const unit = name + '-' + String(i + 1).padStart(2, '0');
    const pick = (src, keysSubset) => Object.fromEntries(c.keys.map(k => [k, src[k]]));
    writeJson(path.join(unitsDir, 'zh', unit + '.json'), pick(obj, c.keys));
    const ref = pick(name === 'pages' ? enPages : name === 'config' ? enConfig : name === 'names' ? enNames : name === 'materials' ? enMaterials : name === 'releases' ? enReleases : enSummaries, c.keys);
    writeJson(path.join(unitsDir, 'en', unit + '.json'), ref);
    stats[unit] = { kind: name, keys: c.keys, chars: c.size };
  });
}
const strSize = v => JSON.stringify(v).length;
chunkObject('pages', pages, strSize, 9000);
chunkObject('config', config, strSize, 9000);
for (const [name, obj, ref] of [['names', names, enNames], ['materials', materials, enMaterials], ['releases', releases, enReleases], ['summaries', summaries, enSummaries], ['ui', ui, enUi]]) {
  const unit = name;
  writeJson(path.join(unitsDir, 'zh', unit + '.json'), obj);
  writeJson(path.join(unitsDir, 'en', unit + '.json'), ref);
  stats[unit] = { kind: name, keys: Object.keys(obj), chars: strSize(obj) };
}
writeJson(path.join(work, 'units.json'), stats);
let totalChars = 0;
for (const [unit, s] of Object.entries(stats)) { totalChars += s.chars; console.log(unit.padEnd(14), String(s.keys.length).padStart(3), 'keys', String(s.chars).padStart(7), 'chars'); }
console.log('TOTAL units', Object.keys(stats).length, 'chars', totalChars);
if (configNotes.length) console.log('config desc from English comment:', configNotes.length);