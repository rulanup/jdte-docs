import { esc } from './markdown.mjs';
import { categories } from './site.mjs';
import { icon, svg, heading, chip, recipeGrid, configTable, updateList, link } from './components.mjs';

const categoryGrid = s => `<div class="categories">${Object.entries(s.groups).map(([key,name])=>`
  <a href="${s.base}${key}.html"><div>${icon(s,categories[key][0],50)}<span>${s.byCategory[key].length} 项</span></div>
  <h3>${name} ${svg('arrow')}</h3><p>${categories[key][1]}</p></a>`).join('')}</div>`;

export function home(s) {
  return `<section class="hero"><div class="hero-copy">
    <a class="release" href="${s.base}changelog.html"><span></span>v${s.site.version}　分身模块与创造能量单元 ${svg('next')}</a>
    <h1>JDT <em>Extras</em></h1>
    <p>Just Dire Things 扩展模组文档</p>
    <div class="hero-deps">Minecraft ${s.meta.minecraftVersion}<i></i>NeoForge ${s.meta.neoVersionRange.slice(1,-2)}+<i></i>JDT ${s.meta.jdtModVersion}+</div>
    <div class="buttons"><a class="primary" href="${s.base}docs.html">阅读文档 ${svg('arrow')}</a><a href="${s.site.repository}/releases/tag/v${s.site.version}">${svg('download')}下载模组</a></div>
    </div><div class="cover"><img src="${s.base}assets/factory.png" alt="由大型矿物提取机、大型温室和自动化设备组成的像素工厂"></div>
  </section>
  <section class="browse"><div class="section-bar"><h2>浏览分类</h2><span>${Object.keys(s.items).length} 个条目</span></div>${categoryGrid(s)}</section>
  <section class="quick"><h2>常用参考</h2><div>${[['config','tune','配置参考'],['changelog','history','更新日志'],['docs#安装与检查','book','安装与依赖']].map(([slug,i,title])=>`<a href="${s.base}${slug.replace(/^([a-z]+)/,'$1.html')}">${svg(i)}${title}${svg('next')}</a>`).join('')}</div></section>`;
}

export function category(s,key,toc) {
  const entries = s.byCategory[key];
  const input = `<div class="filter">${svg('search')}<input type="search" aria-label="筛选本分类" placeholder="按名称、用途或 ID 筛选" data-filter><output>${entries.length} 项</output></div>`;
  const cards = entries.map(e=>{
    const dest = e.page!==key;
    const tag = dest?'a':'section';
    return `<${tag} ${dest?'href="'+s.base+e.url+'"':''} class="card" id="${e.id}" data-match="${esc(e.summary+' '+e.id+' '+e.name)}">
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
  return `<h1>入门指南</h1><p class="lead">JDT Extras 是 Just Dire Things 的 NeoForge 扩展模组。你可以用升级卡改造已有机器，也可以搭建自己的种植、矿物提取和战利品生产线。</p>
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
    <div class="filter">${svg('search')}<input data-config type="search" aria-label="查找配置项" placeholder="查找配置键或中文名称"><output>${s.config.sections.flatMap(x=>x.options).length} 项</output></div>
    <p class="empty" hidden>没有匹配的配置项。</p>
    ${rows.map(([key,file])=>`<section data-file>${heading(toc,key,file.scope+' · '+({common:'通用配置',local:'本地设置',server:'世界配置'})[key])}
      <code>${file.path}</code>${s.config.sections.filter(sc=>sc.scope===key).map(sc=>configTable(s,sc)).join('')}</section>`).join('')}`;
}

export function general(s,key,toc) {
  switch(key) {
    case 'index': return home(s);
    case 'docs': return docs(s,toc);
    case 'config': return settings(s,toc);
    case 'changelog':
      for (const [version] of s.releases) if (/\.0$/.test(version)) toc.push({id:'v'+version,title:'v'+version,depth:2});
      return `<h1>更新日志</h1><p class="lead">选择版本号可查看对应的完整发行说明。未注明发布日期的版本按说明文件的提交日期标记。</p>${updateList(s)}`;
    case '404': return `<div class="notfound"><span>404</span><h1>没有找到这个页面</h1><p>试试搜索机器名称或注册 ID，或从下方分类继续浏览。</p><button class="primary" data-search>${svg('search')}搜索文档</button></div>${categoryGrid(s)}`;
    default: return category(s,key,toc);
  }
}

const sources = {
  time_freezer:'此版本没有随附标准工作台配方。请查看整合包配方或创造物品栏。',
  extended_time_freezer:'用扩展升级右键时间定格器进行原地转换。',
  ae_crafting_read_upgrade:'此版本没有随附标准工作台配方。需要 AE2 才能启用这张卡。',
  creative_energy_cell:'从创造模式物品栏获取，无生存合成配方。',
  creative_solar_panel:'从创造模式物品栏获取，无生存合成配方。',
  guide:'由游戏内指南模组提供，使用容量升级图标。',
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
  const recipes = heading(toc,'recipes',multi?'各条目与配方':'获取方式')+entries.map(e=>{
    const recipes = s.recipes.byResult[e.id]||[];
    const recipe = recipes.map(r=>recipeGrid(s,r)).join('');
    const extra = sources[e.id] || (e.id.endsWith('_part')?'与主机一起生成，不单独合成。':e.summary);
    const intro = multi?`<div class="variant-head">${icon(s,e.id,40)}<h3>${esc(e.name)}</h3>${chip(e.id)}</div>`:'';
    return `<section class="variant" ${multi?'id="'+e.id+'"':''}>${intro}${multi && e.summary!==p.summary && recipe?'<p>'+esc(e.summary)+'</p>':''}${recipe || '<p>'+esc(extra)+'</p>'}${multi?'<a class="overview-link" href="#main">↑ 查看'+esc(p.title)+'使用说明</a>':''}</section>`;
  }).join('');
  const settings = p.config?.length?heading(toc,'settings','相关配置')+p.config.map(key=>configTable(s,s.config.sections.find(c=>c.id===key))).join(''):'';
  const n = s.details.indexOf(p);
  const pager = [s.details[n-1],s.details[n+1]].map((t,i)=>t?`<a href="${s.base}${t.slug}.html"><small>${i?'下一篇':'上一篇'}</small>${esc(t.title)}</a>`:'<span></span>').join('');
  return `<div ${multi?'':'id="'+first.id+'"'}>${title}${stats}${jumps}</div><div class="prose">${p.html}</div>${recipes}${settings}<nav class="pager">${pager}</nav>`;
}
