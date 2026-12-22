// Regenerate the durable translation progress record from work-unit files.
// Usage: node tools/i18n/status.mjs
import fs from 'node:fs';
import path from 'node:path';
import { repoRoot } from '../lib/paths.mjs';
import { checkUnit, loadUnits } from './checks.mjs';

export const TARGET_LOCALES = ['ja', 'zh-TW', 'ko', 'pt-BR', 'ru', 'de', 'es', 'fr'];
const root = repoRoot();
const units = loadUnits();
const report = { updatedAt: new Date().toISOString(), locales: {} };
const lines = ['# 多语言翻译进度 / Translation progress', '', '> 本文件由 \x60node tools/i18n/status.mjs\x60 从 \x60.i18n/out/<locale>/<unit>.json\x60 自动生成，可随时重算；已完成的工作单元不会重复翻译。', '', '图例：✅ 全部通过（0 错误）　⚠️ 有警告（0 错误）　❌ 有错误或缺文件　· 尚未开始', '', '| 语言 | ' + Object.keys(units).join(' | ') + ' | 完成 |', '|---|' + Object.keys(units).map(() => '---').join('|') + '|---|'];
for (const locale of TARGET_LOCALES) {
  const row = [], detail = {};
  let done = 0;
  for (const unit of Object.keys(units)) {
    const issues = checkUnit(locale, unit);
    const errors = issues.filter(i => i.level === 'error').length, warnings = issues.filter(i => i.level === 'warn').length;
    const exists = fs.existsSync(path.join(root, '.i18n/out', locale, unit + '.json'));
    let mark = '·';
    if (exists) { mark = errors ? '❌' : warnings ? '⚠️' : '✅'; if (!errors) done++; }
    row.push(mark); detail[unit] = { exists, errors, warnings, issues: issues.slice(0, 30) };
  }
  report.locales[locale] = { units: detail, done, total: Object.keys(units).length };
  lines.push('| ' + locale + ' | ' + row.join(' | ') + ' | ' + done + '/' + Object.keys(units).length + ' |');
}
lines.push('', '## 单元说明', '', '| 单元 | 类别 | 条目数 | 源字符数 |', '|---|---|---|---|');
for (const [unit, meta] of Object.entries(units)) lines.push('| ' + unit + ' | ' + meta.kind + ' | ' + meta.keys.length + ' | ' + meta.chars + ' |');
fs.mkdirSync(path.join(root, 'docs/i18n'), { recursive: true });
fs.writeFileSync(path.join(root, '.i18n/progress.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(root, 'docs/i18n/PROGRESS.md'), lines.join('\n') + '\n', 'utf8');
console.log(lines.slice(0, 6 + TARGET_LOCALES.length).join('\n'));
