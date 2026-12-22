import { downloadLinks } from './downloads.mjs';
import {discover,domain,url} from './discovery.mjs';
import fs from 'node:fs';
import { compareMechanics } from './mechanics.mjs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { repoRoot, readJson, generatedDir } from './paths.mjs';
import { markdown, esc } from './markdown.mjs';
import { renderSite } from './layout.mjs';

const dir=path.join(repoRoot(),'content/locales');
export const registry=readJson(path.join(dir,'index.json'));
const facts=readJson(path.join(generatedDir(),'facts.json'));
const tokens=s=>s.match(/\{\{[\w.]+\}\}|\{[a-zA-Z_]\w*\}|%(?:\d+\$)?[sd]/g)?.sort()||[];
function required(value,key){
  assert(typeof value==='string'&&value.trim(),'Missing translation: '+key);
  return value;
}
export function checkText(key,source,value,locale) {
  required(value,key);
  assert.deepEqual(tokens(value),tokens(source),'Placeholder mismatch: '+key);
  // Link targets intentionally keep the Chinese anchor fragments of the source site.
  const prose=value.replace(/\]\([^)]*\)/g,']').replace(/https?:\/\/[^\s)]+/g,'');
  if(locale==='en') assert(!/\p{Script=Han}|\b(?:TODO|FIXME|undefined)\b/u.test(prose),'Untranslated: '+key);
  // Non-CJK target locales must not fall back to Chinese source text.
  if(['ko','pt-BR','ru','de','es','fr'].includes(locale)) assert(!/\p{Script=Han}/u.test(prose),'Untranslated ('+locale+'): '+key);
}

function load(locale){
  const get=key=>readJson(path.join(dir,locale,key+'.json'));
  const pack=Object.fromEntries(['ui','config','names','materials','pages','releases','terms','summaries'].map(k=>[k,get(k)]));
  for(const kind of ['ui','names','materials','config','pages','releases','summaries']){
    const keys=Object.keys(readJson(path.join(dir,registry.default,kind+'.json'))).sort();
    assert.deepEqual(Object.keys(pack[kind]).sort(),keys,locale+' '+kind+' key drift');
  }
  for(const [k,v] of Object.entries(pack.ui)) checkText(k,k,v,locale);
  for(const [id,term] of Object.entries(pack.terms.names)) assert.equal(pack.names[id],term,'Terminology: '+id);
  // Only translated VALUES are checked. Page/section JSON keys are deliberately kept
  // as the Chinese anchor IDs and must not trigger a terminology violation.
  const strings=value=>typeof value==='string'?[value]:Array.isArray(value)?value.flatMap(strings):value&&typeof value==='object'?Object.values(value).flatMap(strings):[];
  const corpus=strings([pack.pages,pack.names,pack.releases,pack.summaries,pack.materials]).join('\n').toLowerCase();
  for(const wrong of pack.terms.forbidden) assert(!corpus.includes(wrong.toLowerCase()),'Terminology: '+wrong);
  return pack;
}

function translatePage(page,slug,pack,base,locale,downloads){
  const data=pack.pages[slug];
  assert(data,'Missing page: '+slug);
  const examples=[];
  const source=fs.readFileSync(path.join(repoRoot(),'content/pages',slug+'.md'),'utf8').replaceAll('\r\n','\n')
    .replace(/^---\n[\s\S]*?\n---\n/,'').replace(/\x60\x60\x60js\n[\s\S]*?\x60\x60\x60/g,m=>'{{example'+(examples.push(m)-1)+'}}');
  const ids=page.toc.map(h=>h.id);
  assert.deepEqual(Object.keys(data.sections).sort(),[...ids].sort(),'Missing sections: '+slug);
  const parts=[data.intro||''];
  for (const [i,h] of page.toc.entries()) {
    const [title,body]=data.sections[h.id];
    required(title,slug+'#'+h.id);
    if(!body && !(page.toc[i+1]?.depth>h.depth)) throw Error('Empty section: '+slug+h.id);
    parts.push('#'.repeat(h.depth)+' '+title+'\n\n'+body);
  }
  const raw=parts.join('\n\n');
  checkText(slug,source,raw,locale);
  const expanded=raw.replace(/\{\{([\w.]+)\}\}/g,(_,k)=>{
    const v=k.startsWith('example')?examples[Number(k.slice(7))]:facts[k]?.toLocaleString('en-US');
    return required(v,k);
  });
  if(locale==='en'){
    const resolveFacts=text=>text.replace(/\{\{([\w.]+)\}\}/g,(_,key)=>facts[key]??'');
    compareMechanics(slug,resolveFacts(source),resolveFacts(raw));
  }
  const rendered=markdown(expanded,base,[...page.html.matchAll(/<h[2-6] id="([^"]+)"/g)].map(m=>m[1]),downloads);
  assert.deepEqual(rendered.toc.map(t=>t.id),ids,slug+' heading structure');
  Object.assign(page,rendered);
  if(page.slug){
    page.title=required(data.title,slug);
    page.summary=required(data.summary,slug);
  }
}

function translateModel(s,pack,locale){
  for(const [source,translations] of [[s.items,pack.names],[s.materials,pack.materials],[{...s.intro,...Object.fromEntries(s.details.map(p=>[p.slug,p]))},pack.pages]]) {
    assert.deepEqual(Object.keys(translations).sort(),Object.keys(source).sort(),'Locale keys differ from source');
  }
  const tr=k=>required(pack.ui[k],k);
  for(const k in s.groups) s.groups[k]=tr(s.groups[k]);
  for(const k in s.titles) s.titles[k]=s.groups[k]||tr(s.titles[k]);
  const titles=new Map();
  for(const p of s.details){
    translatePage(p,p.slug,pack,s.base,locale,downloadLinks(s.site));
    titles.set(p.slug+'.html',p);
  }
  for(const k in s.intro) translatePage(s.intro[k],k,pack,s.base,locale,downloadLinks(s.site));
  for(const e of Object.values(s.items)){
    e.name=required(pack.names[e.id],e.id);
    const p=titles.get(e.page+'.html');
    e.summary=pack.summaries[e.id]||p?.summary||tr('装饰玩偶');
    if(p?.entries.length===1) assert.equal(p.title,e.name,'Term mismatch '+e.id);
    if(e.target && e.target!=='AE2') e.target=tr(e.target);
  }
  for(const k in s.materials) s.materials[k]=required(pack.materials[k],k);
  for(const row of s.releases) row[2]=required(pack.releases[row[0]],row[0]);
  const settings=new Map();
  for(const sc of s.config.sections){
    const data=pack.config[sc.id];
    assert.deepEqual(Object.keys(data.options).sort(),sc.options.map(o=>o.key).sort(),sc.id);
    sc.title=required(data?.title,sc.id);
    const url='config.html#'+sc.id.replace('/','-');
    settings.set(url,sc.title);
    for(const o of sc.options){
      const t=data.options[o.key];
      o.name=required(t?.name,o.key);
      for(const field of ['desc','tooltip']) if(o[field]) required(t[field],o.key+'.'+field);
      o.desc=t.desc;o.tooltip=t.tooltip;
      settings.set(url+'-'+o.key,o.name);
    }
  }
  for(const hit of s.search){
    if(hit.id){
      const e=s.items[hit.id];
      Object.assign(hit,{name:e.name,summary:e.summary,category:s.groups[e.category]});
    }else if(settings.has(hit.page)){
      hit.name=settings.get(hit.page);hit.category=hit.category.replace('配置',tr('配置'));
    }else if(titles.has(hit.page)){
      const p=titles.get(hit.page);hit.name=p.title;hit.category=s.groups[p.category];
    }else{
      hit.name=required(s.titles[hit.page.split('.')[0]],hit.page);hit.category=tr('文档');
    }
  }
}

const messages=['切换至浅色主题','切换至深色主题','找到 {n} 项','没有匹配结果，试试更短的关键词。','常用条目','正在读取索引…','无法读取搜索索引，请检查网络后重新打开搜索。','已复制','复制 ID','{n} 项'];
const plural=new Intl.PluralRules('ru');
export function russianCount(n,key){
  const forms=key==='项'?['запись','записи','записей']:['связанная запись','связанные записи','связанных записей'];
  return n+' '+forms[({one:0,few:1})[plural.select(Number(n))]??2];
}

// Shield already-translated text from the template-string replacement pass below.
// Templates keep their Chinese UI literals; translated model fields are swapped for
// private-use sentinels before rendering and restored after UI replacement. Without
// this, a target-language word that happens to equal a Chinese UI key (for example
// Japanese 配置 inside 液体配置機) would be rewritten by the global replacement.
function protectTranslated(s,pack){
  assert(!/[\uE000\uE001]/u.test(JSON.stringify([s,pack])),'Reserved translation token');
  const restore=new Map();let next=0;
  const keep=value=>{const token='\uE000'+String(next++).padStart(6,'0')+'\uE001';restore.set(token,value);return token;};
  const text=value=>typeof value==='string'&&value?keep(esc(value)):value;
  // Rendered markdown keeps its structural HTML; only its fixed accessibility label comes from the UI pack.
  const html=value=>{if(typeof value!=='string'||!value)return value;const label=pack.ui['本节链接'];return keep(label===undefined?value:value.replaceAll('aria-label="本节链接"','aria-label="'+esc(label)+'"'));};
  const json=value=>typeof value==='string'&&value?keep(JSON.stringify(value).slice(1,-1)):value;
  for(const k in s.groups)s.groups[k]=text(s.groups[k]);
  for(const k in s.titles)s.titles[k]=text(s.titles[k]);
  for(const e of Object.values(s.items)){e.name=text(e.name);e.summary=text(e.summary);if(typeof e.target==='string')e.target=text(e.target);}
  for(const k in s.materials)s.materials[k]=text(s.materials[k]);
  for(const row of s.releases)row[2]=text(row[2]);
  for(const sc of s.config.sections){
    sc.title=text(sc.title);
    for(const o of sc.options){o.name=text(o.name);if(typeof o.desc==='string')o.desc=text(o.desc);if(typeof o.tooltip==='string')o.tooltip=text(o.tooltip);}
  }
  const page=p=>{if(typeof p.title==='string')p.title=text(p.title);if(typeof p.summary==='string')p.summary=text(p.summary);if(typeof p.html==='string')p.html=html(p.html);if(Array.isArray(p.toc))for(const t of p.toc)t.title=text(t.title);};
  for(const p of s.details)page(p);
  for(const k in s.intro)page(s.intro[k]);
  for(const hit of s.search){if(typeof hit.name==='string')hit.name=json(hit.name);if(typeof hit.summary==='string')hit.summary=json(hit.summary);if(typeof hit.category==='string')hit.category=json(hit.category);}
  return value=>{if(!value.includes('\uE000'))return value;return value.replace(/\uE000\d{6}\uE001/g,token=>required(restore.get(token),token));};
}
export function multilingual(site,validate){
  const result=new Map(),root=site.base;
  const structures=new Map();
  const {languages,source,default:primary}=registry;
  assert(languages[primary]&&languages[source]);
  for(const id of Object.keys(languages))assert(/^[a-z]{2,3}(?:-[a-zA-Z0-9]+)*$/.test(id),'Invalid locale '+id);
  const prefix=code=>code===primary?'':code+'/';
  for(const code of Object.keys(languages)){
    const s=structuredClone(site);
    const pack=code===source?null:load(code);
    if(pack)translateModel(s,pack,code);
    const english=readJson(path.join(dir,primary,'names.json'));
    for(const hit of s.search)if(hit.id && code!==primary)hit.alias=english[hit.id];
    const restore=pack?protectTranslated(s,pack):value=>value;
    const output=renderSite(s);

    const keys=Object.keys(pack?.ui||{}).sort((a,b)=>b.length-a.length);
    const pattern=new RegExp('(?:id|href)="[^"]*"|'+keys.map(k=>k.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&')).join('|'),'gu');
    const words=messages.map(k=>pack?required(pack.ui[k],k):k);
    for(let [file,text] of output){
      if(file.endsWith('.html')){
        if(code==='ru')text=text.replace(/(\d+) (个相关条目|项)/g,(_,n,key)=>{
          return russianCount(n,key);
        });
        if(pack)text=text.replace(pattern,m=>pack.ui[m]===undefined?m:esc(pack.ui[m]));
        text=restore(text);
        text=text.replace('lang="zh-CN"','lang="'+code+'" data-pages="'+root+prefix(code)+'" data-messages="'+esc(JSON.stringify(words))+'"');
        if(code==='en'){
          const visible=text.replace(/(?:id|href)="[^"]*"/g,'');
          const bad=visible.match(/.{0,26}\p{Script=Han}.{0,55}/u);
          assert(!bad,file+' residual Chinese: '+bad?.[0]);
        }

        const auto=({"zh-CN":"自动","zh-TW":"自動",ja:"自動",ko:"자동","pt-BR":"Automático",ru:"Авто",de:"Automatisch",es:"Automático",fr:"Automatique",en:"Automatic"})[code]||"Auto";
        const language={"en":"Language","zh-CN":"语言","zh-TW":"語言","ja":"言語","ko":"언어","de":"Sprache","es":"Idioma","fr":"Langue","pt-BR":"Idioma","ru":"Язык"}[code]||'Language';
        const menu='<select id="locale" aria-label="'+esc(language)+'">'+Object.entries(languages).map(([id,name])=>'<option value="'+root+prefix(id)+file+'"'+(id===code?' selected':'')+'>'+esc(name)+'</option>').join('')+'<option value="auto">'+auto+'</option></select>';
        text=text.replace('<button class="theme"',()=>menu+'<button class="theme"');
      }else{text=restore(text);if(code==='en')assert(!/\p{Script=Han}/u.test(text),'Chinese in search index');}
      if(file.endsWith('.html')){
        const ids=[...text.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
        if(structures.has(file))assert.deepEqual(ids,structures.get(file),'Anchor mismatch '+file);
        else structures.set(file,ids);
      }
      output.set(file,text);
      if(prefix(code)&&file.endsWith('.html'))text=text.replace(/href="([^"]+)"/g,(attr,url)=>url.startsWith(root)&&url.includes('.html')?'href="'+root+prefix(code)+url.slice(root.length)+'"':attr)
        .replace('content="0;url='+root,'content="0;url='+root+prefix(code));
      if(file.endsWith('.html'))text=text.replace('<select id="locale"',()=>'<noscript>'+Object.keys(languages).map(id=>'<a lang="'+id+'" href="'+root+prefix(id)+file+'">'+id+'</a> ').join('')+'</noscript><select id="locale"');
      if(file.endsWith('.html'))text=discover(text,file,code,root,languages,primary);
      result.set(prefix(code)+file,text);
    }
    validate(s,output);
  }
  const pages=[...result].filter(([file,html])=>file.endsWith('.html')&&!file.endsWith('404.html')&&!html.includes('http-equiv="refresh"'));
  result.set('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(([file])=>'<url><loc>'+url(file)+'</loc></url>').join('\n')+'\n</urlset>\n');
  result.set('robots.txt','User-agent: *\nAllow: /\nSitemap: '+domain+'sitemap.xml\n');
  return result;
}