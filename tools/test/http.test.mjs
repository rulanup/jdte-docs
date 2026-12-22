import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { once } from 'node:events';
import { server, mime } from '../serve.mjs';
import { readSite } from '../lib/site.mjs';
import { multilingual } from '../lib/locales.mjs';

test('按 Pages 子路径实测页面、资源类型与深层 404',async t=>{
  const app=server().listen(0,'127.0.0.1');
  await once(app,'listening');
  t.after(()=>app.close());
  const s=readSite(), origin='http://127.0.0.1:'+app.address().port;
  const output=multilingual(s,()=>{});
  const missing=await fetch(origin+s.base+'a/b/c.html');
  assert.equal(missing.status,404);
  assert.equal((await missing.text()).replaceAll('\r\n','\n'),output.get('404.html'));
  for (const target of ['.git/config','content/entries.yaml','tools/build.mjs','../package.json']) {
    const res=await fetch(origin+s.base+target);
    assert.equal(res.status,404);
    await res.arrayBuffer();
  }
  const targets=new Set([...output.keys()].map(k=>s.base+k));
  for (const body of output.values()) {
    for (const [,href] of body.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (href.startsWith(s.base)&&href!==s.base) targets.add(href.split('#')[0]);
    }
  }
  const urls=[...targets];
  for (let i=0;i<urls.length;i+=12) await Promise.all(urls.slice(i,i+12).map(async href=>{
    const res=await fetch(origin+href);
    assert.equal(res.status,200,href);
    assert.equal(res.headers.get('Content-Type'),mime[path.extname(href)],href);
    const file=href.slice(s.base.length);
    if (output.has(file)) assert((await res.text()).replaceAll('\r\n','\n')===output.get(file),'请先重建 '+file);
    else assert((await res.arrayBuffer()).byteLength>0);
  }));
  t.diagnostic(urls.length+' 个页面与静态资源');
});
