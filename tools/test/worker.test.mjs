import test from 'node:test';
import assert from 'node:assert/strict';
import { workerBuild } from '../build-worker.mjs';
import { makeHandler } from '../../deploy/handler.mjs';
import { legacy } from '../lib/site.mjs';

const {config,assets,routing}=workerBuild();
const handler=makeHandler(routing);
const origin='https://'+routing.host;
const env={ASSETS:{async fetch(req) {
  const path=new URL(req.url).pathname.slice(1);
  const file=assets.get(path);
  if (!file) return new Response(assets.get('404.html'),{status:404});
  const headers={ETag:'"current"'};
  if (req.headers.get('If-None-Match')==='"current"') return new Response(null,{status:304,headers});
  return new Response(req.method==='HEAD'?null:file,{headers});
}}};
const get=(path,options)=>handler.fetch(new Request(origin+path,options),env);

test('Workers 构建仅包含公开站点，不打包源文件、旧站目录或其他服务配置',()=>{
  assert.equal(config.name,'jdte-docs');
  assert.deepEqual(config.domains,['jdte.xingyea.xyz']);
  assert.equal(config.workersDev,false);
  assert.equal(config.previewUrls,false);
  assert.equal(config.assets.runWorkerFirst,true);
  assert.equal(config.env.ASSETS.type,'assets');
  for (const [file,body] of assets) {
    assert.match(file,/^(?:robots\.txt|sitemap\.xml|[\w-]+\/assets\/search-index\.json|[\w/-]+\.html|css\/site\.css|js\/site\.js|assets\/(?:search-index\.json|showcase\.webp|[\w/-]+\.png))$/);
    if (typeof body==='string') assert(!body.includes('/jdte-docs/'),file);
  }
  assert.equal(assets.get('index.html').includes('data-base="/"'),true);
  assert.equal(assets.get('404.html').includes('<base href="/">'),true);
});

test('根路径、搜索链接、带版本的资源与所有内部锚点都有实际目标', async()=>{
  const home=await get('/');
  assert.equal(home.status,200);
  assert.equal(await home.text(),assets.get('index.html'));
  const links=new Set();
  for (const [file,html] of assets) if (file.endsWith('.html')) {
    for (const [,url] of html.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
      if (!url.startsWith('https://')) links.add(new URL(url,origin+'/'+file).href);
    }
  }
  for (const hit of JSON.parse(assets.get('assets/search-index.json'))) {
    links.add(origin+'/'+hit.page);
    if(hit.icon) links.add(origin+'/'+hit.icon);
  }
  for (const href of links) {
    const url=new URL(href);
    assert.equal(url.origin,origin);
    const file=url.pathname.slice(1)||'index.html';
    assert(assets.has(file),href);
    if(url.hash) assert(assets.get(file).includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),href);
    if(routing.versions[url.pathname]) assert.equal(url.searchParams.get('v'),routing.versions[url.pathname],href);
  }
  assert.equal((await get('/items/player-clone-module')).status,200);
});

test('旧地址合并为一次站内跳转，保留查询和机器变体，禁止跳转其他域名',async()=>{
  const target=origin+'/items/player-clone-module.html?x=1';
  const upgrade=await handler.fetch(new Request(target.replace('https:','http:')),env);
  assert.equal(upgrade.status,308);
  assert.equal(upgrade.headers.get('location'),target);
  for (const path of ['/jdte-docs','/jdte-docs/','/index.html','/jdte-docs/index.html']) {
    assert.equal((await get(path)).headers.get('location'),origin+'/');
  }
  for (const slug of Object.keys(legacy)) {
    const path='/machines/'+slug+'.html';
    for (const prefix of ['','/jdte-docs']) {
      const response=await get(prefix+path+'?test=1');
      const dest=new URL(response.headers.get('location'));
      assert.equal(response.status,308);
      assert.equal(dest.origin,origin);
      assert.equal(dest.search,'?test=1');
      assert.equal(dest.pathname+dest.hash,routing.redirects[path]);
      assert(assets.get(dest.pathname.slice(1)).includes('id="'+dest.hash.slice(1)+'"'));
    }
  }
  assert.equal(new URL((await get('/jdte-docs//example.org/path')).headers.get('location')).origin,origin);
  assert.equal((await handler.fetch(new Request('https://example.org/'),env)).status,404);
});

test('缓存只对正确版本的资源长期生效，深层 404、HEAD、ETag 和方法均有明确行为',async()=>{
  for (const path of ['/','/assets/search-index.json','/js/site.js','/css/site.css?v=old']) {
    const res=await get(path);
    assert.match(res.headers.get('cache-control'),/must-revalidate/);
    assert.equal(res.headers.get('etag'),'"current"');
    assert.equal((await get(path,{headers:{'If-None-Match':'"current"'}})).status,304);
  }
  for (const [path,version] of Object.entries(routing.versions)) {
    const res=await get(path+'?v='+version,{method:'HEAD'});
    assert.equal(res.status,200,path);
    assert.equal(res.body,null);
    assert.match(res.headers.get('cache-control'),/immutable/);
  }
  for (const path of ['/a/b/c.html','/content/site.yaml','/package.json','/.git/config','/404.html']) {
    const res=await get(path);
    assert.equal(res.status,404,path);
    assert.equal(await res.text(),assets.get('404.html'));
    assert.equal(res.headers.get('cache-control'),'no-store');
  }
  assert.equal((await get('/',{method:'POST'})).status,405);
});

test('Every language resolves home, clean URLs, explicit HTML and legacy anchors',async()=>{
  for(const locale of routing.locales){
    const prefix='/'+locale;
    for(const suffix of ['/','/docs','/docs.html','/machines/bio-crusher']){
      const r=await get(prefix+suffix);
      assert.equal(r.status,200);
      assert((await r.text()).includes('lang="'+locale+'"'));
    }
    assert.equal((await get(prefix+'/404')).status,404);
    for(const [old,target] of Object.entries(routing.redirects)){
      const r=await get(prefix+old+'?test=1');
      const url=new URL(r.headers.get('Location'));
      assert.equal(url.pathname+url.hash,prefix+target);
      assert.equal(url.search,'?test=1');
    }
  }
});
