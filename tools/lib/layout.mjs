import { esc } from './markdown.mjs';
import { categories, legacy } from './site.mjs';
import { curseIcon, icon, svg } from './components.mjs';
import { general, detail } from './pages.mjs';

function sidebar(s,slug,category) {
  const navItem = (key,glyph)=>`<a href="${s.base}${key}.html" ${key===slug?'aria-current="page"':''}>${svg(glyph)}${s.titles[key]}</a>`;
  return `<aside class="sidebar" id="sidebar"><div class="mobile-close">文档导航<button data-close aria-label="关闭导航">${svg('close')}</button></div>
    <nav aria-label="文档导航">${navItem('docs','book')}${navItem('ruins','book')}${navItem('config','tune')}${navItem('kubejs','tune')}${navItem('changelog','history')}
    <div class="side-label">条目分类</div>
    ${Object.entries(s.groups).map(([key,name])=>`<details data-group="${key}" ${key===category?'open':''}>
      <summary>${icon(s,categories[key][0],23)}${name} <small>${s.byCategory[key].length}</small>${svg('next')}</summary>
      <a class="sub" href="${s.base}${key}.html" ${slug===key?'aria-current="page"':''}>分类总览</a>
      ${s.byCategory[key].map(e=>`<a class="sub" data-entry="${e.id}" href="${s.base}${e.url}">${icon(s,e.id,19)}${esc(e.name)}</a>`).join('')}
    </details>`).join('')}</nav></aside><button class="shade" tabindex="-1" data-close aria-label="关闭导航遮罩"></button>`;
}

function frame(s,key,html,toc,page) {
  const base=s.base, landing=key==='index', category=page?.category || (Object.hasOwn(s.groups,key)?key:'');
  const name = page?.title || s.titles[key];
  const description = page?.summary || 'JDT Extras 中文文档，查询机器、升级卡、工具的使用方法、合成配方和配置。';
  const shortcut = (slug,text)=>`<a ${key===slug?'aria-current="page"':''} href="${base}${slug}.html">${text}</a>`;
  const nav = page?`<nav class="crumb">${shortcut('docs','文档')}${svg('next')}${shortcut(category,s.groups[category])}${svg('next')}<span>${esc(name)}</span></nav>`:'';
  const contents = toc.length?`<aside class="toc"><strong>本页目录</strong>${toc.map(t=>`<a class="depth-${t.depth}" href="#${t.id}">${t.title}</a>`).join('')}</aside>`:'';
  return `<!doctype html>
<html lang="zh-CN" data-base="${base}">
<head>
<meta charset="utf-8">
${key==='404'?'<base href="'+base+'">':''}
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(name)} · JDT Extras 中文文档</title>
<meta name="description" content="${esc(description)}">
<link rel="icon" type="image/png" href="${base}assets/icons/advanced_time_accelerator.png">
<script>try{document.documentElement.dataset.theme=localStorage.getItem('jdte.theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}catch{}</script>
<link rel="stylesheet" href="${base}css/site.css">
<script src="${base}js/site.js" defer></script>
</head>
<body class="${landing?'landing':'document'}" data-entry-id="${page?.entries[0]||''}">
<a class="skip" href="${key==='404'?base+'docs.html':'#main'}">跳到正文</a>
<header><div class="bar">
${landing?'':`<button class="hamburger" aria-label="打开导航" aria-expanded="false" aria-controls="sidebar">${svg('menu')}</button>`}
<a class="brand" href="${base}index.html">${icon(s,'advanced_time_accelerator',36)}JDT Extras</a>
<a class="version" href="${base}changelog.html">${s.versionLabel}</a>
<button class="search-button" data-search aria-labelledby="search-caption search-shortcut" aria-keyshortcuts="Control+k Meta+k" aria-haspopup="dialog">${svg('search')}<span id="search-caption">搜索文档</span> <kbd id="search-shortcut">Ctrl K</kbd></button>
<nav class="topnav">${shortcut('index','首页')}${shortcut('docs','文档')}${shortcut('changelog','更新日志')}<a class="cf-nav" aria-label="CurseForge" href="${s.site.downloads.curseforge}">${curseIcon}CurseForge</a><a href="${s.site.repository}">GitHub ${svg('external')}</a></nav>
<button class="theme" aria-label="切换主题">${svg('sun')}${svg('moon')}</button>
</div></header>
<div class="layout">${landing?'':sidebar(s,key,category)}
<main id="main" tabindex="-1">${nav}${html}
<footer><span>JDT Extras · ${s.versionLabel}</span><a class="cf-nav" href="${s.site.downloads.curseforge}">${curseIcon}CurseForge</a><a href="${s.site.repository}${s.site.preview?'':'/tree/'+s.site.revision}">${s.site.preview?'项目主页':'源码 '+s.site.revision.slice(0,8)} ${svg('external')}</a></footer>
</main>${contents}</div>
<dialog aria-label="搜索文档"><div class="search-line">${svg('search')}<input type="search" role="combobox" aria-label="搜索关键词" aria-controls="results" aria-expanded="true" autocomplete="off" placeholder="输入名称、注册 ID 或配置键"><button data-dismiss aria-label="关闭搜索">${svg('close')}</button></div>
<small id="search-status" role="status" aria-live="polite"></small><div role="listbox" aria-label="搜索文档" id="results"></div><div class="tips">↑ ↓ 选择　 Enter 打开　 Esc 关闭</div></dialog>
<div id="notice" role="status"></div>
</body></html>
`;
}

export function renderSite(s) {
  const output = new Map();
  for (const key of Object.keys(s.titles)) {
    const toc = [];
    output.set(key+'.html',frame(s,key,general(s,key,toc),toc));
  }
  for (const p of s.details) {
    const toc = [];
    output.set(p.slug+'.html',frame(s,p.slug,detail(s,p,toc),toc,p));
  }
  for (const [slug,id] of Object.entries(legacy)) {
    const dest = s.base+s.items[id].url;
    const name = 'machines/'+slug+'.html';
    if (output.has(name)) throw Error('旧地址与新地址重叠 '+name);
    output.set(name,`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${esc(s.items[id].name)} · JDT Extras</title>
<meta http-equiv="refresh" content="0;url=${dest}"><link rel="canonical" href="${dest}"></head>
<body><a href="${dest}">前往新版文档 · ${esc(s.items[id].name)}</a></body></html>
`);
  }
  output.set('assets/search-index.json',JSON.stringify(s.search,null,2)+'\n');
  return output;
}
