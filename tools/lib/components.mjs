import { downloadLinks } from './downloads.mjs';
import { esc } from './markdown.mjs';

// Official mark: https://static-beta.curseforge.com/images/sprite.svg#site-logo-mobile
export const curseIcon = '<svg class="i cf-mark" aria-hidden="true" viewBox="0 0 32 32" fill="currentColor"><path d="M23.9074 12.0181C23.9074 12.0181 30.0327 11.0522 31 8.23523H21.6168V6H1L3.53975 8.94699V11.9664C3.53975 11.9664 9.94812 11.6332 12.427 13.5129C15.8202 16.6579 8.61065 20.9092 8.61065 20.9092L7.37439 25C9.30758 23.1593 12.9921 20.7781 19.7474 20.8929C17.1767 21.7053 14.5917 22.9743 12.5794 25H26.2354L24.9494 20.9092C24.9494 20.9092 15.0519 15.0732 23.9074 12.0184V12.0181Z"/></svg>';

const paths = {
  search:'M20.5 20.5 16 16 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',
  arrow:'M4 12h16m-6-6 6 6-6 6', next:'m9 6 6 6-6 6', prev:'m15 6-6 6 6 6',
  external:'M6 18 18 6M6 6h12v12', menu:'M3 6h18M3 12h18M3 18h18',
  sun:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z', close:'m6 6 12 12M6 18 18 6',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16', copy:'M9 9h11v12H9zM5 15H3V3h11v2',
  tune:'M3 6h4m4 0h10M3 18h10m4 0h4M11 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0m6 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  history:'M3 5v5h5M3 10a9 9 0 1 1 1 7M12 7v5l4 2', download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  sort:'M8 4v16m-4-4 4 4 4-4M16 20V4m-4 4 4-4 4 4',
};
export const svg = name => `<svg aria-hidden="true" viewBox="0 0 24 24" class="i i-${name}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[name]}"/></svg>`;
export const icon = (s,id,size=32,alt='') => `<img class="pixel" width="${size}" height="${size}" src="${s.base}${s.items[id].icon}" alt="${esc(alt)}">`;
export const chip = id => `<button class="copy" data-copy="jdte:${id}" title="复制 ID"><span>jdte:${id}</span>${svg('copy')}</button>`;
export const link = (s,id) => `<a class="item-link" href="${s.base}${s.items[id].url}">${icon(s,id,22)}${esc(s.items[id].name)}</a>`;
export const norm = id => id.replace('/', '-');
export const heading = (toc,id,title) => {
  toc.push({id,title,depth:2});
  return `<h2 id="${id}">${esc(title)}<a class="hash" aria-label="本节链接" href="#${id}">#</a></h2>`;
};

function ingredient(s, ref, count) {
  if (!ref) return '<span class="slot"></span>';
  if (ref.tag) return `<span class="slot" title="#${esc(ref.tag)}">#${esc(ref.tag)}</span>`;
  const name = ref.item || ref.id;
  const [ns,id] = name.split(':');
  const item = ns==='jdte' && s.items[id];
  const label = item ? item.name : s.materials[name];
  if (!label) throw Error('缺少材料名称 '+name);
  const image = item?.icon || 'assets/materials/'+ns+'-'+id+'.png';
  const tag = item ? 'a':'span';
  const display = `<img class="pixel" src="${s.base}${image}" alt="${esc(label)}" width="32" height="32">`;
  return `<${tag} class="slot" ${item?'href="'+s.base+item.url+'"':''} title="${esc(label+' · '+name)}">${display}${count>1?'<b>'+count+'</b>':''}</${tag}>`;
}

export function recipeGrid(s,recipe) {
  const smith = recipe.type === 'minecraft:smithing_transform';
  const type = smith ? '锻造台' : recipe.pattern ? '工作台 · 有序' : '工作台 · 无序';
  const cells = smith ? [recipe.template,recipe.base,recipe.addition] :
    Array.from({length:9},(_,i)=>recipe.pattern ? recipe.key[recipe.pattern[Math.floor(i/3)]?.[i%3]] : recipe.ingredients[i]);
  const conditions = (recipe['neoforge:conditions']||[]).map(c=>({ae2:'AE2',mysticalagriculture:'神秘农业',justdynathings:'Just Dyna Things'})[c.modid] || c.modid);
  const amounts = new Map();
  for (const cell of cells.filter(Boolean)) {
    const key = cell.item || '#'+cell.tag;
    amounts.set(key,(amounts.get(key)||0)+1);
  }
  const list = [...amounts].map(([key,n])=>{
    const id = key.startsWith('jdte:') && key.slice(5);
    const text = id ? link(s,id) : esc(s.materials[key] || key);
    return `<li title="${esc(key)}">${text}<span>× ${n}</span></li>`;
  }).join('');
  return `<div class="recipe">
    <div><strong>${type}</strong>${conditions.length?`<small>需要 ${esc(conditions.join('、'))}</small>`:''}
    <div class="workbench"><div class="grid">${cells.map(cell=>ingredient(s,cell)).join('')}</div>${svg('arrow')}${ingredient(s,recipe.result,recipe.result.count)}</div></div>
    <ul class="materials">${list}</ul></div>`;
}

export function configTable(s,section) {
  const {scope,key,title,options,id} = section;
  const fmt = val => esc(Array.isArray(val)?JSON.stringify(val):val);
  const rows = options.map(o=>`<tr data-option="${esc(o.key)}" id="${norm(id)}-${o.key}">
    <td><b>${esc(o.name)}</b><code>${esc(o.key)}</code>${o.desc ? '<small>'+esc(o.desc)+'</small>':''}${o.tooltip?'<small>备注　'+esc(o.tooltip)+'</small>':''}</td>
    <td>${fmt(o.default)}</td><td>${o.range?.map(fmt).join(' – ') || '—'}</td></tr>`).join('');
  return `<details class="settings" id="${norm(id)}"><summary>${svg('next')}<span>${esc(title)}<code>jdte.${key}</code></span><small>${s.config.files[scope].scope} · ${options.length} 项</small></summary>
    <div class="scroll"><table><thead><tr><th>配置项与键名</th><th>默认值</th><th>范围</th></tr></thead><tbody>${rows}</tbody></table></div>
    ${s.site.preview ? '' : `<a class="source-link" href="${s.site.repository}/blob/${s.site.revision}/src/main/java/com/jdte/setup/${section.filename==='JDTEConfig.java'?'':'config/'}${section.filename}">查看定义 ${svg('external')}</a>`}</details>`;
}

export function updateList(s,limit) {
  return s.releases.slice(0,limit).map(([version,date,summary,...ids])=>{
    const datedByCommit = /^0\.6\.5\.[2-9]$/.test(version);
    const preview = s.site.preview && version===s.site.version;
    const rev = s.site.preview ? s.site.publishedRevision : s.site.revision;
    const title = preview ? 'v'+version : `<a href="${s.site.repository}/blob/${rev}/docs/releases/${version}.md">v${version} ${svg('external')}</a>`;
    const links = downloadLinks(s.site,version);
    const channels = preview ? '' : `<div class="release-links"><a href="${links.curseforge}">${links.exact?'CurseForge':'CurseForge 项目'} ${svg('external')}</a><a href="${links.github}">GitHub Releases ${svg('external')}</a></div>`;
    const migration = version===s.site.version ? `<a href="${s.base}docs.html#升级旧存档">升级旧存档前请先阅读迁移说明 →</a>` : '';
    const stamp = preview ? '<span>未发布</span>' : `<time datetime="${date}">${date}${datedByCommit?' · 说明提交':''}</time>`;
    return `<section class="update" id="v${version}"><div><h3>${title}</h3>${stamp}</div><div><p>${esc(summary)} ${migration}</p>${channels}${ids.map(id=>link(s,id)).join(' ')}</div></section>`;
  }).join('');
}
