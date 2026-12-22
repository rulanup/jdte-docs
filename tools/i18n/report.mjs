// Generate the coverage report and manual-review register from assembled locales.
// Usage: node tools/i18n/report.mjs
import fs from 'node:fs';
import path from 'node:path';
import { repoRoot, readJson } from '../lib/paths.mjs';

const root = repoRoot();
const TARGETS = ['ja','zh-TW','ko','pt-BR','ru','de','es','fr'];
const kinds = ['names','materials','config','pages','releases','summaries','ui'];
const src = Object.fromEntries(kinds.map(k => [k, readJson(path.join(root,'.i18n/source',k+'.json'))]));
const countSrc = {
  names: Object.keys(src.names).length,
  materials: Object.keys(src.materials).length,
  releases: Object.keys(src.releases).length,
  summaries: Object.keys(src.summaries).length,
  ui: Object.keys(src.ui).length,
  pages: Object.keys(src.pages).length,
  sections: Object.values(src.pages).reduce((a,p)=>a+Object.keys(p.sections).length,0),
  configSections: Object.keys(src.config).length,
  configOptions: Object.values(src.config).reduce((a,s)=>a+Object.keys(s.options).length,0),
};
const sourceCounts = source => ({
  names: Object.keys(source.names).length,
  materials: Object.keys(source.materials).length,
  releases: Object.keys(source.releases).length,
  summaries: Object.keys(source.summaries).length,
  ui: Object.keys(source.ui).length,
  pages: Object.keys(source.pages).length,
  sections: Object.values(source.pages).reduce((a,p)=>a+Object.keys(p.sections).length,0),
  configSections: Object.keys(source.config).length,
  configOptions: Object.values(source.config).reduce((a,s)=>a+Object.keys(s.options).length,0),
});
const progress = fs.existsSync(path.join(root,'.i18n/progress.json')) ? readJson(path.join(root,'.i18n/progress.json')) : null;
const audit = code => fs.existsSync(path.join(root,'.i18n/audit',code+'.json')) ? readJson(path.join(root,'.i18n/audit',code+'.json')) : null;
function htmlCount(code){ const dir=path.join(root,code); if(!fs.existsSync(dir))return 0; let n=0; (function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name); if(e.isDirectory())walk(p); else if(e.name.endsWith('.html'))n++;}})(dir); return n; }
function searchCount(code){ const f=path.join(root,code,'assets/search-index.json'); return fs.existsSync(f)?readJson(f).filter(e=>e.id).length:0; }
const layout = new Map();
const layoutDir=path.join(root,'.i18n/layout');
if(fs.existsSync(layoutDir)) for(const f of fs.readdirSync(layoutDir).filter(f=>f.startsWith('report-'))) {
  const data=readJson(path.join(layoutDir,f));
  for(const [code,v] of Object.entries(data.locales||{})) { const n=(v.layoutIssues||[]).length; if(!layout.has(code)||layout.get(code)<n) layout.set(code,n); }
}
const rows=[];
for(const code of TARGETS){
  const dir=path.join(root,'content/locales',code);
  const have=k=>fs.existsSync(path.join(dir,k+'.json'));
  const pack=Object.fromEntries(kinds.map(k=>[k,have(k)?readJson(path.join(dir,k+'.json')):null]));
  const counts=pack.names?sourceCounts(pack):{};
  const p=progress?.locales?.[code];
  const a=audit(code);
  const markdownIssues=a?.markdownIssues?.length||0;
  const errors=(p?Object.values(p.units).reduce((n,u)=>n+u.errors,0):0);
  const warnings=(p?Object.values(p.units).reduce((n,u)=>n+u.warnings,0):0);
  rows.push({code,done:p?p.done+'/'+p.total:'0/0',errors,warnings,counts,html:htmlCount(code),search:searchCount(code),markdownIssues,layout:layout.get(code)??null,notes:0});
}
const notesDir=path.join(root,'.i18n/notes'), outNotes=path.join(root,'docs/i18n/notes');
fs.mkdirSync(outNotes,{recursive:true});
const noteFiles=fs.existsSync(notesDir)?fs.readdirSync(notesDir).filter(f=>f.endsWith('.md')&&TARGETS.some(l=>f.startsWith(l+'-'))).sort():[];
for(const f of noteFiles) fs.copyFileSync(path.join(notesDir,f),path.join(outNotes,f));
for(const row of rows) row.notes=noteFiles.filter(f=>f.startsWith(row.code+'-')).length;
const lines=[
  '# JDTE 多语言适配报告 / Localization report','',
  '> 由 tools/i18n/report.mjs 生成。目标语言：ja、zh-TW、ko、pt-BR、ru、de、es、fr；英文为默认语言，简体中文为源语言。','',
  '## 覆盖率','',
  '| 语言 | 单元 | 错误 | 警告 | 名称 | 材料 | 页面 | 章节 | 配置节 | 配置项 | 界面 | 发行说明 | 摘要 | 搜索条目 | HTML 页 | Markdown 问题 | 布局问题 | 复核笔记 |',
  '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|'
];
for(const r of rows){
  const c=r.counts;
  lines.push('| '+[r.code,r.done,r.errors,r.warnings,
    c.names?c.names+'/'+countSrc.names:'0/'+countSrc.names,
    c.materials?c.materials+'/'+countSrc.materials:'0/'+countSrc.materials,
    c.pages?c.pages+'/'+countSrc.pages:'0/'+countSrc.pages,
    c.sections?c.sections+'/'+countSrc.sections:'0/'+countSrc.sections,
    c.configSections?c.configSections+'/'+countSrc.configSections:'0/'+countSrc.configSections,
    c.configOptions?c.configOptions+'/'+countSrc.configOptions:'0/'+countSrc.configOptions,
    c.ui?c.ui+'/'+countSrc.ui:'0/'+countSrc.ui,
    c.releases?c.releases+'/'+countSrc.releases:'0/'+countSrc.releases,
    c.summaries?c.summaries+'/'+countSrc.summaries:'0/'+countSrc.summaries,
    r.search, r.html, r.markdownIssues, r.layout??'—', r.notes].join(' | ')+' |');
}
lines.push('', '## 说明', '',
  '- 单元是 .i18n/out/<locale>/ 中通过严格占位符/数值/Markdown 结构检查的工作单元数量。',
  '- 名称 238、材料 118、页面 115、章节 '+countSrc.sections+'、配置节 '+countSrc.configSections+'、配置项 '+countSrc.configOptions+'、界面 '+countSrc.ui+'、发行说明 '+countSrc.releases+'、摘要 '+countSrc.summaries+'。',
  '- Markdown 问题由 tools/i18n/audit.mjs 检查渲染后的强调/提示块是否泄漏为字面标记。',
  '- 布局问题由 tools/i18n-browser-check.mjs 在 1440/900/390/320 四种宽度下逐页检查图片、横向溢出、未渲染标记和越界文本。',
  '- 完整待人工复核清单见 docs/i18n/MANUAL-REVIEW.md 与 docs/i18n/notes/。',''
);
fs.writeFileSync(path.join(root,'docs/i18n/REPORT.md'),lines.join('\n'),'utf8');
const review=['# 待人工复核清单 / Human review register','','> 自动汇总各语言的术语与逐单元复核笔记；每条记录由对应翻译/术语子代理生成。',''];
for(const f of noteFiles){
  review.push('','---','','## '+f.replace(/\.md$/,''),'');
  review.push(fs.readFileSync(path.join(notesDir,f),'utf8').trim());
}
fs.writeFileSync(path.join(root,'docs/i18n/MANUAL-REVIEW.md'),review.join('\n')+'\n','utf8');
console.log('wrote docs/i18n/REPORT.md and docs/i18n/MANUAL-REVIEW.md; notes '+noteFiles.length);
for(const r of rows) console.log(r.code, r.done, 'html',r.html,'search',r.search,'md',r.markdownIssues,'layout',r.layout);