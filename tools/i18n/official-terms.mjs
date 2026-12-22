// Build per-locale lookup tables of official mod translations for external materials.
import fs from 'node:fs';
import path from 'node:path';
import { repoRoot, readJson } from '../lib/paths.mjs';
const root = repoRoot();
const materials = readJson(path.join(root, '.i18n/units/zh/materials.json'));
const jdtDir = 'D:/mc-mod/JustDireThings-1.21.1/JustDireThings-1.21.1/build/resources/main/assets/justdirethings/lang';
const ae2Dir = 'D:/mc-mod/Applied-Energistics-2-main/build/resources/main/assets/ae2/lang';
const jdtMap = { ja: 'ja_jp', 'pt-BR': 'pt_br', ru: 'ru_ru' };
const ae2Map = { ja: 'ja_jp', 'zh-TW': 'zh_tw', ko: 'ko_kr', 'pt-BR': 'pt_br', ru: 'ru_ru', de: 'de_de', es: 'es_es', fr: 'fr_fr' };
const jdt = fs.existsSync(jdtDir) ? readJson(path.join(jdtDir, 'en_us.json')) : {};
const ae2 = fs.existsSync(ae2Dir) ? readJson(path.join(ae2Dir, 'en_us.json')) : {};
function lookup(lang, prefix, id) {
  for (const kind of ['item', 'block']) { const k = kind + '.' + prefix + '.' + id; if (Object.hasOwn(lang, k)) return lang[k]; }
  return null;
}
for (const locale of ['ja', 'zh-TW', 'ko', 'pt-BR', 'ru', 'de', 'es', 'fr']) {
  const out = {};
  const jdtLang = jdtMap[locale] ? readJson(path.join(jdtDir, jdtMap[locale] + '.json')) : null;
  const ae2Lang = ae2Map[locale] ? readJson(path.join(ae2Dir, ae2Map[locale] + '.json')) : null;
  for (const id of Object.keys(materials)) {
    const [ns, name] = id.split(':');
    if (ns === 'justdirethings' && jdtLang) { const en = lookup(jdt, 'justdirethings', name); const tr = lookup(jdtLang, 'justdirethings', name); if (en || tr) out[id] = { en, official: tr }; }
    if (ns === 'ae2' && ae2Lang) { const en = lookup(ae2, 'ae2', name); const tr = lookup(ae2Lang, 'ae2', name); if (en || tr) out[id] = { en, official: tr }; }
  }
  fs.mkdirSync(path.join(root, '.i18n/official'), { recursive: true });
  fs.writeFileSync(path.join(root, '.i18n/official', locale + '.json'), JSON.stringify(out, null, 2) + '\n', 'utf8');
  console.log(locale, 'official material matches', Object.keys(out).length, 'with target text', Object.values(out).filter(v => v.official).length);
}