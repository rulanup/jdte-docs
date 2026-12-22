import { downloadLinks } from '../lib/downloads.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkText, multilingual, registry } from '../lib/locales.mjs';
import { readSite } from '../lib/site.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { repoRoot, readJson } from '../lib/paths.mjs';

let cached;
function getBuilt(){ if(!cached){ const site=readSite(); cached={site,built:multilingual(site,()=>{})}; } return cached; }

test('Reject empty translations, changed placeholders and Chinese in English strings',()=>{
  assert.throws(()=>checkText('sample','名称',' ','en'),/Missing/);
  assert.throws(()=>checkText('sample','共 {n} 项','{count} entries','en'),/Placeholder/);
  assert.throws(()=>checkText('sample','{{tank.capacity}}','100','en'),/Placeholder/);
  assert.throws(()=>checkText('sample','物品','Items 物品','en'),/Untranslated/);
  checkText('sample','物品','Item','ja');
  checkText('sample','共 {n} 项','{n} entries','en');
  // Non-CJK target locales may not silently keep Chinese source text.
  assert.throws(()=>checkText('sample','物品','物品','de'),/Untranslated/);
  assert.throws(()=>checkText('sample','物品','아이템 物品','ko'),/Untranslated/);
  checkText('sample','物品','Gegenstand','de');
});

test('Languages share pages, IDs, recipes, config keys, section anchors and examples',()=>{
  const {site,built}=getBuilt();
  assert.equal(registry.default,'en');
  const index=key=>JSON.parse(built.get(key+'assets/search-index.json'));
  const structure=rows=>rows.map(({id,page,key,icon})=>[id,page,key,icon]);
  const english=index('');
  assert.equal(english.filter(e=>e.id).length,Object.keys(site.items).length);
  const locales=Object.keys(registry.languages).filter(code=>code!==registry.default);
  const prefix=code=>code===registry.default?'':code+'/';
  assert.deepEqual(structure(english),structure(index('zh-CN/')));
  for(const code of locales) assert.deepEqual(structure(english),structure(index(prefix(code))),code+' search index structure differs from English');
  const ids=html=>[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  const patterns=[/class="workbench"/g,/data-option="[^"]*"/g,/<code class="language-js">[\s\S]*?<\/code>/g];
  const checkLinks=(doc,file)=>{for(const [,href] of doc.matchAll(/\shref="([^"]+)"/g)){
    if(!href.startsWith(site.base)||!href.includes('.html'))continue;
    const [dest,anchor]=href.slice(site.base.length).split('#');
    assert(built.has(dest),file+' -> '+dest);
    if(anchor) assert(built.get(dest).includes('id="'+decodeURIComponent(anchor)+'"'),file+' -> '+href);
  }};
  for(const [file,html] of built){
    if(!file.endsWith('.html')) continue;
    if(locales.some(code=>file.startsWith(prefix(code)))) continue;
    const zh=built.get('zh-CN/'+file);
    assert(zh,file);
    assert.deepEqual(ids(html),ids(zh),file);
    assert.match(html,/lang="en"/);
    assert.match(zh,/lang="zh-CN"/);
    for(const regex of patterns) assert.deepEqual(html.match(regex),zh.match(regex),file);
    checkLinks(html,file);checkLinks(zh,'zh-CN/'+file);
  }
  for(const code of locales){
    const p=prefix(code);
    const files=[...built.keys()].filter(file=>file.startsWith(p)&&file.endsWith('.html'));
    assert(files.length>0,code+' produced no HTML');
    for(const file of files){
      const html=built.get(file), rel=file.slice(p.length), zh=built.get('zh-CN/'+rel);
      assert(zh,'missing zh-CN counterpart for '+file);
      assert.deepEqual(ids(html),ids(zh),file);
      assert.match(html,new RegExp('lang="'+code+'"'));
      for(const regex of patterns) assert.deepEqual(html.match(regex),zh.match(regex),file);
      for(const [,href] of html.matchAll(/\shref="([^"]+)"/g)){
        if(!href.startsWith(site.base)||!href.includes('.html'))continue;
        const [dest,anchor]=href.slice(site.base.length).split('#');
        assert(built.has(dest),file+' -> '+dest);
        if(anchor) assert(built.get(dest).includes('id="'+decodeURIComponent(anchor)+'"'),file+' -> '+href);
      }
    }
  }
});
test('Every locale ships localized metadata, language menu and its own search index',()=>{
  const {site,built}=getBuilt();
  const codes=Object.keys(registry.languages);
  const generated=readJson(path.join(repoRoot(),'content/generated/names.json')).entries;
  const prefix=code=>code===registry.default?'':code+'/';
  for(const code of codes){
    const p=prefix(code);
    const files=[...built.keys()].filter(file=>file.endsWith('.html')&&(p?file.startsWith(p):!codes.some(other=>other!==code&&file.startsWith(prefix(other)))));
    assert(files.length>0,code+' produced no HTML');
    for(const file of files){
      const rel=p?file.slice(p.length):file;
      const html=built.get(file);
      assert.match(html,new RegExp('<html lang="'+code+'"'),file);
      assert(html.includes('data-pages="'+site.base+p+'"'),file+' data-pages');
      assert.equal((html.match(/rel="alternate" hreflang=/g)||[]).length,codes.length+1,file+' hreflang alternates');
      if(!html.includes('http-equiv="refresh"')){
        assert.equal((html.match(/<option value=/g)||[]).length,codes.length+1,file+' language options');
        assert(html.includes('value="'+site.base+p+rel+'"'),file+' locale option must point at the same page');
      }
    }
    const names=code==='zh-CN'?generated:readJson(path.join(repoRoot(),'content/locales',code,'names.json'));
    const index=JSON.parse(built.get(p+'assets/search-index.json')).filter(e=>e.id);
    assert.equal(index.length,Object.keys(site.items).length,code+' search items');
    for(const hit of index) assert.equal(hit.name,names[hit.id],code+' search name not localized: '+hit.id);
    if(['ko','pt-BR','ru','de','es','fr'].includes(code)){
      for(const file of files){
        const html=built.get(file).replace(/<select id="locale"[\s\S]*?<\/select>/,'').replace(/(?:id|href)="[^"]*"/g,'');
        const bad=html.match(/.{0,30}\p{Script=Han}.{0,50}/u);
        assert(!bad,code+' '+file+' residual Han: '+bad?.[0]);
      }
    }
  }
});
test('CurseForge files require an exact match and never replace development URLs',()=>{
  const {site:{site,releases},built}=getBuilt();
  const {curseforge,files}=site.downloads;
  assert.equal(curseforge,'https://www.curseforge.com/minecraft/mc-mods/jdte');
  assert.equal(files['1.0.0.0'],10506564);
  assert.equal(new Set(Object.values(files)).size,Object.keys(files).length);
  for(const version of Object.keys(files))assert(releases.some(([v])=>v===version),version);
  assert.equal(downloadLinks(site,'0.6.0.2-fix1').curseforge,curseforge);
  assert.equal(downloadLinks(site,'0.6.0.2').curseforge,curseforge+'/files/8987578');
  const preview=downloadLinks({...site,preview:true});
  assert.equal(preview.curseforge,curseforge);
  assert.equal(preview.github,site.repository+'/releases');
  assert.throws(()=>downloadLinks({...site,downloads:{curseforge,files:{invalid:'oops'}}},'invalid'));
  for(const code of Object.keys(registry.languages)){
    const prefix=code===registry.default?'':code+'/';
    const home=built.get(prefix+'index.html'),docs=built.get(prefix+'docs.html'),log=built.get(prefix+'changelog.html');
    const current=downloadLinks(site);
    assert(home.includes('class="cf-download" href="'+current.curseforge+'"'),code);
    assert(home.includes('href="'+site.repository+'">GitHub'),code);
    assert(home.includes('class="primary" href="'+site.basePath+prefix+'docs.html"'),code);
    for(const html of [home,docs,log]){
      assert(!/@curseforge|@github-releases|forgecdn\.net|curseforge\.com[^"]*\/download\//.test(html));
      assert.match(html,/<footer>.*?class="cf-nav"/);
      assert.match(html,/<nav class="topnav">.*?class="cf-nav"/);
    }
    for(const html of [home,docs]){
      const main=html.split('<main id="main"')[1].split('<footer>')[0];
      assert(main.includes(current.curseforge)&&main.includes(current.github),code);
      assert(main.indexOf(current.curseforge)<main.indexOf(current.github));
    }
    for(const [v] of releases){
      if(site.preview&&v===site.version)continue;
      const section=log.split('id="v'+v+'"')[1].split('</section>')[0];
      const expected=files[v]?curseforge+'/files/'+files[v]:curseforge;
      assert(section.includes('href="'+expected+'"'),code+' '+v);
      assert(section.includes('href="'+site.repository+'/releases/tag/v'+v+'"'),code+' '+v);
      assert(section.includes('/docs/releases/'+v+'.md'),code+' '+v);
    }
  }
});
