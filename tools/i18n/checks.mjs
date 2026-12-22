// Structural and semantic-preservation checks for translation work units.
// These checks are deliberately stricter than tools/lib/locales.mjs: they run on
// every leaf string, not only on rendered pages.
import fs from 'node:fs';
import path from 'node:path';
import { repoRoot, readJson } from '../lib/paths.mjs';

export const HAN = /\p{Script=Han}/u;
export const NO_HAN_LOCALES = new Set(['ko', 'pt-BR', 'ru', 'de', 'es', 'fr']);
export const CJK_LOCALES = new Set(['ja', 'zh-TW']);

export const tokens = s => s.match(/\{\{[\w.]+\}\}|\{[a-zA-Z_]\w*\}|%(?:\d+\$)?[sd]/g)?.sort() || [];

export function normalizeNumbers(text) {
  return text
    .replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    // Chinese ten-thousand/hundred-million units are multiplied comments: 2000 万 = 20,000,000.
    .replace(/(?<![A-Za-z0-9])(\d+(?:\.\d+)?)\s*(?:万|萬|만)/g, (_, n) => String(Number(n) * 10000))
    .replace(/(?<![A-Za-z0-9])(\d+(?:\.\d+)?)\s*(?:亿|億|억)/g, (_, n) => String(Number(n) * 100000000))
    .replace(/(\d)[\u00a0\u202f\u2009'’](?=\d{3}(?!\d))/g, '$1')
    // A leading zero identifies a decimal fraction, including 0.405 mB.
    .replace(/(?<![\d.,])[1-9]\d{0,2}(?:[.,]\d{3})+(?!\d)/g, m=>m.replace(/[.,]/g,''))
    .replace(/(\d),(\d)/g, '$1.$2');
}
export function numbers(text) {
  return normalizeNumbers(text).match(/\d+(?:\.\d+)?/g) || [];
}
export function numberDiff(source, target) {
  const a = numbers(source), b = numbers(target);
  const count = list => list.reduce((m, x) => m.set(x, (m.get(x) || 0) + 1), new Map());
  const ca = count(a), cb = count(b);
  const missing = [], extra = [];
  for (const [k, n] of ca) if ((cb.get(k) || 0) < n) missing.push(k + (cb.get(k) ? '×' + (n - cb.get(k)) : ''));
  for (const [k, n] of cb) if ((ca.get(k) || 0) < n) extra.push(k + (ca.get(k) ? '×' + (n - ca.get(k)) : ''));
  return { missing, extra };
}

export function mdShape(text) {
  const code = [...text.matchAll(/\x60([^\x60\n]+)\x60/g)].map(m => m[1]).sort();
  return {
    links: [...text.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)].map(m => m[1]).sort(),
    code,
    // Spans without Han are identifiers, paths, keys or code and must survive verbatim.
    // A few Han-containing spans are human-readable formulas and may be localized.
    codeTechnical: code.filter(x => !HAN.test(x)),
    counts: {
      bold: (text.match(/\*\*/g) || []).length,
      tables: (text.match(/^\s*\|.*\|\s*$/gm) || []).length,
      lists: (text.match(/^\s*(?:[-*+]|\d+[.)])\s+/gm) || []).length,
      advice: (text.match(/^:::/gm) || []).length,
      quotes: (text.match(/^>/gm) || []).length,
      fences: (text.match(/^\s*\x60{3}/gm) || []).length,
    },
  };
}
function sameArray(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

function checkString(locale, key, source, target, issues, opts = {}) {
  const err = (code, message) => issues.push({ level: 'error', code, key, message });
  if (typeof target !== 'string' || !target.trim()) { if (!(opts.allowEmpty && target === '')) err('empty', 'missing or empty translation'); return; }
  const ts = tokens(source), tt = tokens(target);
  if (!sameArray(ts, tt)) err('placeholder', 'placeholders ' + JSON.stringify(tt) + ' != source ' + JSON.stringify(ts));
  const nd = numberDiff(source, target);
  if (nd.missing.length) err('numbers', 'missing [' + nd.missing.join(', ') + ']' + (nd.extra.length ? ' extra [' + nd.extra.join(', ') + ']' : ''));
  else if (nd.extra.length) issues.push({ level: 'warn', code: 'numbers-extra', key, message: 'extra numbers [' + nd.extra.join(', ') + '] (check they render a source word numeral)' });
  if (NO_HAN_LOCALES.has(locale)) {
    // Markdown link targets and bare URLs legitimately keep Chinese anchor fragments
    // (for example /ruins.html#宝箱); they are preserved byte-for-byte by design.
    const prose = target.replace(/\]\([^)]*\)/g, ']').replace(/https?:\/\/[^\s)]+/g, '');
    if (HAN.test(prose)) err('han', 'unexpected Han character: ' + prose.match(/.{0,12}\p{Script=Han}.{0,12}/u)?.[0]);
  }
  if (opts.markdown) {
    const a = mdShape(source), b = mdShape(target);
    if (!sameArray(a.links, b.links)) err('links', 'markdown links differ: ' + JSON.stringify(b.links.filter(x => !a.links.includes(x))) + ' / missing ' + JSON.stringify(a.links.filter(x => !b.links.includes(x))));
    const countOf = list => list.reduce((m, x) => m.set(x, (m.get(x) || 0) + 1), new Map());
    const targetCounts = countOf(b.code);
    const missingCode = [...countOf(a.codeTechnical)].filter(([x, n]) => (targetCounts.get(x) || 0) < n).map(([x]) => x);
    if (missingCode.length) err('code', 'technical inline code changed or missing: ' + JSON.stringify(missingCode));
    if (a.code.length !== b.code.length) err('code', 'inline code span count ' + b.code.length + ' != source ' + a.code.length + (a.code.length !== b.code.length ? ' (formula spans must stay in backticks)' : ''));
    for (const k of Object.keys(a.counts)) if (a.counts[k] !== b.counts[k]) err('markdown', k + ' count ' + b.counts[k] + ' != source ' + a.counts[k]);
  }
}

export function checkUnitData(locale, kind, source, target) {
  const issues = [];
  if (!target || typeof target !== 'object' || Array.isArray(target)) return [{ level: 'error', code: 'shape', key: '', message: 'target is not an object' }];
  const sk = Object.keys(source), tk = Object.keys(target);
  const missing = sk.filter(k => !tk.includes(k)), extra = tk.filter(k => !sk.includes(k));
  if (missing.length) issues.push({ level: 'error', code: 'keys', key: '', message: 'missing keys: ' + missing.join(', ') });
  if (extra.length) issues.push({ level: 'error', code: 'keys', key: '', message: 'unexpected keys: ' + extra.join(', ') });
  for (const k of sk) {
    if (!tk.includes(k)) continue;
    const s = source[k], t = target[k];
    if (kind === 'pages') {
      if (!t || typeof t !== 'object' || Array.isArray(t)) { issues.push({ level: 'error', code: 'shape', key: k, message: 'page is not an object' }); continue; }
      const pMiss = Object.keys(s).filter(x => !(x in t)), pExtra = Object.keys(t).filter(x => !(x in s));
      if (pMiss.length || pExtra.length) issues.push({ level: 'error', code: 'shape', key: k, message: 'page fields missing [' + pMiss + '] extra [' + pExtra + ']' });
      for (const f of ['title', 'summary']) if (f in s) checkString(locale, k + '.' + f, s[f], t[f], issues);
      if ('intro' in s) { if (typeof t.intro !== 'string') issues.push({ level: 'error', code: 'shape', key: k + '.intro', message: 'not a string' }); else if (s.intro) checkString(locale, k + '.intro', s.intro, t.intro, issues, { markdown: true }); else if (t.intro.trim()) issues.push({ level: 'error', code: 'shape', key: k + '.intro', message: 'intro should stay empty' }); }
      if (!t.sections || typeof t.sections !== 'object') { issues.push({ level: 'error', code: 'shape', key: k + '.sections', message: 'missing sections' }); continue; }
      const sSec = Object.keys(s.sections), tSec = Object.keys(t.sections);
      const miss = sSec.filter(x => !tSec.includes(x)), ext = tSec.filter(x => !sSec.includes(x));
      if (miss.length || ext.length) issues.push({ level: 'error', code: 'sections', key: k, message: 'section keys missing [' + miss + '] extra [' + ext + ']' });
      for (const id of sSec) {
        if (!tSec.includes(id)) continue;
        const [st, sb] = s.sections[id], tv = t.sections[id];
        if (!Array.isArray(tv) || tv.length !== 2) { issues.push({ level: 'error', code: 'shape', key: k + '#' + id, message: 'section is not [title, body]' }); continue; }
        checkString(locale, k + '#' + id + ' title', st, tv[0], issues);
        if (sb) checkString(locale, k + '#' + id + ' body', sb, tv[1], issues, { markdown: true });
        else if (tv[1] !== '') issues.push({ level: 'error', code: 'shape', key: k + '#' + id, message: 'body should stay empty for heading-only parent' });
      }
    } else if (kind === 'config') {
      if (!t || typeof t !== 'object' || Array.isArray(t)) { issues.push({ level: 'error', code: 'shape', key: k, message: 'section is not an object' }); continue; }
      if (Object.keys(t).sort().join() !== Object.keys(s).sort().join()) issues.push({ level: 'error', code: 'shape', key: k, message: 'section fields differ' });
      checkString(locale, k + '.title', s.title, t.title, issues);
      if (!t.options || typeof t.options !== 'object') { issues.push({ level: 'error', code: 'shape', key: k + '.options', message: 'missing options' }); continue; }
      const so = Object.keys(s.options), to = Object.keys(t.options);
      const miss = so.filter(x => !to.includes(x)), ext = to.filter(x => !so.includes(x));
      if (miss.length || ext.length) issues.push({ level: 'error', code: 'options', key: k, message: 'option keys missing [' + miss + '] extra [' + ext + ']' });
      for (const o of so) {
        if (!to.includes(o)) continue;
        const a = s.options[o], b = t.options[o];
        if (!b || typeof b !== 'object' || Array.isArray(b)) { issues.push({ level: 'error', code: 'shape', key: k + '.' + o, message: 'option is not an object' }); continue; }
        const af = Object.keys(a).sort(), bf = Object.keys(b).sort();
        if (af.join() !== bf.join()) issues.push({ level: 'error', code: 'shape', key: k + '.' + o, message: 'option fields [' + bf + '] != source [' + af + ']' });
        for (const f of af) if (f in b) checkString(locale, k + '.' + o + '.' + f, a[f], b[f], issues);
      }
    } else {
      checkString(locale, k, s, t, issues);
    }
  }
  return issues;
}

export function unitPaths(locale, unit) {
  const root = repoRoot();
  const src = path.join(root, '.i18n/units/zh', unit + '.json');
  const out = path.join(root, '.i18n/out', locale, unit + '.json');
  return { src, out };
}
export function loadUnits() { return readJson(path.join(repoRoot(), '.i18n/units.json')); }
export function checkUnit(locale, unit) {
  const units = loadUnits();
  const { src, out } = unitPaths(locale, unit);
  if (!fs.existsSync(out)) return [{ level: 'error', code: 'missing', key: '', message: 'translation file not found: ' + path.relative(repoRoot(), out) }];
  let target;
  try { target = readJson(out); } catch (e) { return [{ level: 'error', code: 'json', key: '', message: e.message }]; }
  return checkUnitData(locale, units[unit].kind, readJson(src), target);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replaceAll('\\', '/'))) {
  const [locale, ...rest] = process.argv.slice(2);
  const units = loadUnits();
  const names = rest.length ? rest : Object.keys(units);
  let bad = 0;
  for (const unit of names) {
    if (!units[unit]) { console.error('unknown unit ' + unit); bad++; continue; }
    const issues = checkUnit(locale, unit);
    const errors = issues.filter(i => i.level === 'error'), warnings = issues.filter(i => i.level === 'warn');
    bad += errors.length;
    if (errors.length || warnings.length) { console.log((errors.length ? 'FAIL ' : 'PASS ') + unit + ' (' + errors.length + ' errors, ' + warnings.length + ' warnings)'); for (const i of [...errors, ...warnings].slice(0, 40)) console.log('  - [' + i.level + ':' + i.code + '] ' + i.key + ': ' + i.message); if (issues.length > 40) console.log('  … ' + (issues.length - 40) + ' more'); }
    else console.log('PASS ' + unit);
  }
  process.exitCode = bad ? 1 : 0;
}