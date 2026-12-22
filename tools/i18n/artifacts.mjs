import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {registry} from '../lib/locales.mjs';
import {legacy,readSite} from '../lib/site.mjs';
import {domain,url} from '../lib/discovery.mjs';
import {repoRoot} from '../lib/paths.mjs';
const root=path.join(repoRoot(),'.i18n/production');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const site=readSite(),ids=Object.keys(registry.languages);
const prefix=id=>id===registry.default?'':id+'/';
const pages=[...Object.keys(site.titles),...site.details.map(p=>p.slug)];
const sitemap=read('sitemap.xml');
assert(read('robots.txt').includes(domain+'sitemap.xml'));
const map=new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
let bytes=0;
for(const id of ids){
  let htmlBytes=0;
  const list=[...pages,...Object.keys(legacy).map(k=>'machines/'+k)];
  for(const slug of list){
    const file=prefix(id)+slug+'.html',html=read(file);
    htmlBytes+=Buffer.byteLength(html);
    assert(html.includes('<html lang="'+id+'"'),file);
    assert(!/localhost|127\.0\.0\.1|\/jdte-docs\/|[\uE000\uE001]/.test(html.split('</head>')[0]),file);
    const redirect=html.includes('http-equiv="refresh"');
    const dest=redirect?site.items[legacy[slug.slice(9)]].url.split('#')[0]:slug+'.html';
    if(redirect)assert(html.includes('content="0;url=/'+prefix(id)+site.items[legacy[slug.slice(9)]].url+'"'),file);
    assert(html.includes('rel="canonical" href="'+url(prefix(id)+dest)+'"'),file);
    for(const code of [...ids,'x-default']){
      const target=url(prefix(code==='x-default'?registry.default:code)+dest);
      assert(html.includes('hreflang="'+code+'" href="'+target+'"'),file+' '+target);
    }
    assert(html.includes('property="og:url" content="'+url(prefix(id)+dest)+'"'),file);
    if(!redirect&&slug!=='404')assert(map.delete(url(file)),file);
    for(const [,src] of html.matchAll(/ src="(\/[^"]+)"/g))assert(fs.existsSync(path.join(root,src)),src);
  }
  const index=read(prefix(id)+'assets/search-index.json');
  console.log(id,list.length,htmlBytes,Buffer.byteLength(index),JSON.parse(index).length);
  bytes+=htmlBytes;
}
assert.equal(map.size,0);
console.log('HTML bytes',bytes);
