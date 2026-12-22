import { downloadLinks } from './downloads.mjs';
import { esc } from './markdown.mjs';
import { categories } from './site.mjs';
import { curseIcon, icon, svg, heading, chip, recipeGrid, configTable, updateList, link } from './components.mjs';

const categoryGrid = s => `<div class="categories">${Object.entries(s.groups).map(([key,name])=>`
  <a href="${s.base}${key}.html"><div>${icon(s,categories[key][0],50)}<span>${s.byCategory[key].length} 项</span></div>
  <h3>${name} ${svg('arrow')}</h3><p>${categories[key][1]}</p></a>`).join('')}</div>`;

export function home(s) {
  const links=downloadLinks(s.site);
  return `<section class="hero"><div class="hero-copy">
    <a class="release" href="${s.base}changelog.html"><span></span>${s.versionLabel}　凝胶工程 ${svg('next')}</a>
    <h1>JDT <em>Extras</em></h1>
    <p>Just Dire Things 扩展模组文档</p>
    <div class="hero-deps">Minecraft ${s.meta.minecraftVersion}<i></i>NeoForge ${s.meta.neoVersionRange.slice(1,-2)}+<i></i>JDT ${s.meta.jdtModVersion}+</div>
    <div class="buttons"><a class="cf-download" href="${links.curseforge}">${curseIcon}${links.exact?'从 CurseForge 下载':'CurseForge 项目'}</a><a class="primary" href="${s.base}docs.html">阅读文档 ${svg('arrow')}</a></div>
    <div class="backup-download"><a href="${links.github}">备用下载 · GitHub Releases ${svg('external')}</a></div>
    </div><div class="cover"><img src="${s.base}assets/factory.png" alt="由大型矿物提取机、大型温室和自动化设备组成的像素工厂"></div>
  </section>
  <section class="browse"><div class="section-bar"><h2>浏览分类</h2><span>${Object.keys(s.items).length-s.byCategory.fluids.length} 个物品 · ${s.byCategory.fluids.length} 种流体</span></div>${categoryGrid(s)}</section>
  <section class="quick"><h2>常用参考</h2><div>${[['config','tune','配置参考'],['changelog','history','更新日志'],['docs#安装与检查','book','安装与依赖']].map(([slug,i,title])=>`<a href="${s.base}${slug.replace(/^([a-z]+)/,'$1.html')}">${svg(i)}${title}${svg('next')}</a>`).join('')}</div></section>`;
}

export function category(s,key,toc) {
  const entries = s.byCategory[key];
  const input = `<div class="filter">${svg('search')}<input type="search" aria-label="筛选本分类" placeholder="按名称、用途或 ID 筛选" data-filter><output>${entries.length} 项</output></div>`;
  const cards = entries.map(e=>{
    const dest = e.page!==key;
    const tag = dest?'a':'section';
    return `<${tag} ${dest?'href="'+s.base+e.url+'"':''} class="card" id="${e.id}" data-match="${esc(e.summary+' '+e.id+' '+e.name+' '+(e.keywords||''))}">
      ${icon(s,e.id,46)}<div><strong>${esc(e.name)}</strong><p>${esc(e.summary)}</p><code>jdte:${e.id}</code></div>${dest?svg('next'):''}</${tag}>`;
  }).join('');
  let table='';
  if (key==='upgrades') {
    const titles = ['名称','适用范围','上限','主要作用'];
    table=heading(toc,'compare','升级对照表')+`<div class="scroll"><table class="compare"><thead><tr>${titles.map((t,i)=>`<th><button data-sort="${i}">${t}${svg('sort')}</button></th>`).join('')}</tr></thead>
    <tbody>${entries.map(e=>`<tr data-match="${esc(e.summary+' '+e.id+' '+e.name+' '+e.target)}"><td>${link(s,e.id)}</td><td>${e.target}</td><td>${e.limit}</td><td>${esc(e.summary)}</td></tr>`).join('')}</tbody></table></div>`;
  }
  return `<h1>${s.groups[key]}</h1>${s.intro[key].html}${input}<p class="empty" hidden>没有匹配条目，试试其他关键词。</p>${heading(toc,'catalog','条目列表')}<div class="cards">${cards}</div>${table}`;
}

function docs(s,toc) {
  const labels = {neoforge:'NeoForge',justdirethings:'Just Dire Things',ae2:'Applied Energistics 2',appflux:'Applied Flux',productivebees:'Productive Bees',curios:'Curios API'};
  const rows = Object.entries(labels).map(([key,name])=>`<tr><td>${name}</td><td>${s.meta.dependencies[key].slice(1,-2)}+</td><td>${['neoforge','justdirethings'].includes(key)?'必需':'可选联动'}</td></tr>`).join('');
  const requirements = heading(toc,'requirements','版本与依赖');
  toc.push(...s.intro.docs.toc);
  return `<h1>入门指南</h1><p class="lead">JDT Extras 给 Just Dire Things 加入了凝胶工程、机器升级和克隆体。你可以从一块铁矿石开始，培育母岩，再用凝胶网络把收获送进工厂。</p>
${s.site.preview ? `    <aside class="advice warning"><strong>v${s.site.version} 尚未发布</strong><p>本页按 Minecraft 1.21.1 的开发版编写。发布页当前提供旧版下载，部分物品、配方和操作会有差异。</p></aside>
` : ''}    <img class="showcase" src="${s.base}assets/showcase.webp" alt="凝胶工程展台，前排是四档凝胶、土壤和太阳能板，后排是自动化机器和大型温室" width="1380" height="805">
    ${requirements}<div class="scroll"><table><thead><tr><th>组件</th><th>版本</th><th>要求</th></tr></thead><tbody>
    <tr><td>Minecraft</td><td>${s.meta.minecraftVersion}</td><td>必需</td></tr><tr><td>Java</td><td>21</td><td>必需</td></tr>${rows}</tbody></table></div>
    ${s.intro.docs.html}${heading(toc,'browse','按分类浏览')}${categoryGrid(s)}
    ${heading(toc,'latest','最近更新')}${updateList(s,3)}<a href="${s.base}changelog.html">全部更新日志 →</a>`;
}

function settings(s,toc) {
  toc.push(...s.intro.config.toc);
  const rows = Object.entries(s.config.files);
  const paths = rows.map(([key,file])=>`<a href="#${key}"><b>${file.scope}</b><code>${file.path}</code></a>`).join('');
  return `<h1>配置参考</h1><div class="file-list">${paths}</div>${s.intro.config.html}
    <div class="filter">${svg('search')}<input data-config type="search" aria-label="查找配置项" placeholder="按配置键或名称查找"><output>${s.config.sections.flatMap(x=>x.options).length} 项</output></div>
    <p class="empty" hidden>没有匹配的配置项。</p>
    ${rows.map(([key,file])=>`<section data-file>${heading(toc,key,file.scope+' · '+({common:'通用配置',local:'本地设置',server:'世界配置'})[key])}
      <code>${file.path}</code>${s.config.sections.filter(sc=>sc.scope===key).map(sc=>configTable(s,sc)).join('')}</section>`).join('')}`;
}

export function general(s,key,toc) {
  switch(key) {
    case 'index': return home(s);
    case 'docs': return docs(s,toc);
    case 'kubejs':
    case 'ruins':
      toc.push(...s.intro[key].toc);
      return '<h1>'+s.titles[key]+'</h1><div class="prose">'+s.intro[key].html+'</div>';
    case 'config': return settings(s,toc);
    case 'changelog':
      for (const [version] of s.releases) if (/\.0$/.test(version)) toc.push({id:'v'+version,title:'v'+version,depth:2});
      return `<h1>更新日志</h1><p class="lead">已发布的版本可点击版本号查看发行说明。未注明发布日期的版本按说明文件的提交日期标记。</p>${updateList(s)}`;
    case '404': return `<div class="notfound"><span>404</span><h1>没有找到这个页面</h1><p>试试搜索机器名称或注册 ID，或从下方分类继续浏览。</p><button class="primary" data-search>${svg('search')}搜索文档</button></div>${categoryGrid(s)}`;
    default: return category(s,key,toc);
  }
}

const sources = {
  creative_upgrade:'用晦潮凝胶催化扩展高级时间加速器，或探索遗城的隐藏箱。',
  creative_energy_cell:'用晦潮凝胶催化高级能量传输器，或探索遗城的隐藏箱。',
  extended_upgrade:'当前版本未提供这张卡的工作台配方。生存模式可直接合成对应扩展机型。',
  creative_solar_panel:'从创造模式物品栏获取，无生存合成配方。',
};

export function detail(s,p,toc) {
  const entries = p.entries.map(id=>s.items[id]);
  const first = entries[0], multi = entries.length>1;
  const title = `<div class="detail-head">${icon(s,first.id,72)}<div><h1>${esc(p.title)}</h1>
    ${multi?`<span class="muted">${entries.length} 个相关条目</span>`:chip(first.id)}</div></div><p class="lead">${esc(p.summary)}</p>`;
  const values = p.stats?.map(x=>[x.slice(0,x.lastIndexOf(' ')),x.slice(x.lastIndexOf(' ')+1)]) ||
    (first.limit && first.limit!=='—'? [[first.limit,'默认上限'],[first.target,'适用范围']]:[]);
  const stats = values.length?`<div class="stats">${values.map(([n,label])=>`<div><span>${label}</span><strong>${n}</strong></div>`).join('')}</div>`:'';
  const jumps = multi?`<nav class="variants" aria-label="相关条目">${entries.map(e=>`<a href="#${e.id}">${icon(s,e.id,22)}${esc(e.name)}</a>`).join('')}</nav>`:'';
  toc.push(...p.toc);
  const recipes = heading(toc,'recipes',first.kind==='fluid' ? (multi?'流体与用途':'装桶与运输') : multi?'各条目与配方':'获取方式')+entries.map(e=>{
    const recipes = s.recipes.byResult[e.id]||[];
    const recipe = recipes.map(r=>recipeGrid(s,r)).join('');
    const extra = sources[e.id] || (e.bucket && !multi ? '用空桶从储罐中取出 1,000 mB，即可装满一桶。' : e.summary);
    const related = e.bucket ? '装桶后得到 '+link(s,e.bucket) :
      e.fluid ? '桶内流体 '+link(s,e.fluid) : '';
    const intro = multi?`<div class="variant-head">${icon(s,e.id,40)}<h3>${esc(e.name)}</h3>${chip(e.id)}</div>`:'';
    return `<section class="variant" ${multi?'id="'+e.id+'"':''}>${intro}${multi && e.summary!==p.summary && recipe?'<p>'+esc(e.summary)+'</p>':''}${recipe || '<p>'+esc(extra)+'</p>'}${related && '<p>'+related+'</p>'}${multi?'<a class="overview-link" href="#main">↑ 查看'+esc(p.title)+'使用说明</a>':''}</section>`;
  }).join('');
  const settings = p.config?.length?heading(toc,'settings','相关配置')+p.config.map(key=>configTable(s,s.config.sections.find(c=>c.id===key))).join(''):'';
  const n = s.details.indexOf(p);
  const pager = [s.details[n-1],s.details[n+1]].map((t,i)=>t?`<a href="${s.base}${t.slug}.html"><small>${i?'下一篇':'上一篇'}</small>${esc(t.title)}</a>`:'<span></span>').join('');
  return `<div ${multi?'':'id="'+first.id+'"'}>${title}${stats}${jumps}</div><div class="prose">${p.html}</div>${recipes}${settings}<nav class="pager">${pager}</nav>`;
}
