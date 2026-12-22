import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { strict as assert } from 'node:assert';
import { readSite, legacy } from './lib/site.mjs';
import { multilingual, registry } from './lib/locales.mjs';
import { readJson, repoRoot, readSiteConfig } from './lib/paths.mjs';
import { validate } from './validate.mjs';

const root = repoRoot();
export function workerBuild() {
  const config = readJson(path.join(root,'deploy/worker.config.json'));
  assert.equal(config.name,'jdte-docs');
  assert.deepEqual(config.domains,['jdte.xingyea.xyz']);
  const site = readSite({...readSiteConfig(),basePath:'/'});
  const output = multilingual(site,validate);
  const locales=Object.keys(registry.languages).filter(id=>id!==registry.default);
  const redirects = {};
  for (const [slug,id] of Object.entries(legacy)) {
    const key='machines/'+slug+'.html';
    assert(output.delete(key));
    for(const lang of locales)assert(output.delete(lang+'/'+key));
    redirects['/'+key]='/'+site.items[id].url;
  }
  // Only copy the files referenced by this build. Never serve the worktree.
  const assets=new Map(), versions={};
  for (const body of output.values()) {
    for (const [,file] of body.matchAll(/\s(?:src|href)="\/((?:assets\/(?:icons|materials)\/[\w-]+\.png|assets\/factory\.png|assets\/showcase\.webp|css\/site\.css|js\/site\.js))"/g)) {
      if (assets.has(file)) continue;
      const source=path.join(root,file);
      assert.equal(fs.realpathSync(source),source);
      const data=fs.readFileSync(source);
      assets.set(file,data);
      versions['/'+file]=createHash('sha256').update(data).digest('hex').slice(0,16);
    }
  }
  for (const [file,body] of output) {
    const rel=locales.includes(file.split('/')[0])?file.slice(file.indexOf('/')+1):file;
    assert(/^(?:(?:items|upgrades|machines|extended|time|logistics|fluids|goo)\/)?[\w-]+\.html$|^assets\/search-index\.json$/.test(rel)||['robots.txt','sitemap.xml'].includes(file),file);
    if(file==='robots.txt'||file==='sitemap.xml'){assets.set(file,body);continue;}
    assert(!body.includes('/jdte-docs/'),file+' 仍包含旧路径');
    if (file.endsWith('.html')) {
      const html=body.replaceAll('href="/index.html"','href="/"')
        .replace(/\b(href|src)="(\/[^"]+)"/g,(attr,key,url)=>versions[url]?key+'="'+url+'?v='+versions[url]+'"':attr);
      assets.set(file,html);
    } else {
      const hits=JSON.parse(body);
      for (const hit of hits) {
        if (hit.page==='index.html') hit.page='';
        if (hit.icon) {
          assert(versions['/'+hit.icon],hit.icon);
          hit.icon+='?v='+versions['/'+hit.icon];
        }
      }
      assets.set(file,JSON.stringify(hits));
    }
  }
  for (const key of ['index.html','404.html','css/site.css','js/site.js','assets/search-index.json','assets/factory.png','assets/showcase.webp']) assert(assets.has(key),key);
  const routing={host:config.domains[0],redirects,versions,locales};
  return {config,routing,assets};
}

// cf deploy --prebuilt consumes the v0 Build Output layout. Each build is
// isolated, so removed pages and unrelated local files cannot enter an upload.
export function writeWorker({config,routing,assets}) {
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'jdte-docs-cf-'));
  const out=path.join(dir,'.cloudflare/output/v0');
  const worker=path.join(out,'workers/default');
  const bundle=path.join(worker,'bundle');
  fs.mkdirSync(bundle,{recursive:true});
  const manifest={type:'complete',mainModule:'index.mjs',modules:{'index.mjs':{type:'esm'},'handler.mjs':{type:'esm'}}};
  fs.writeFileSync(path.join(out,'config.json'),JSON.stringify({buildContext:{isPreview:false}}));
  fs.writeFileSync(path.join(worker,'worker.config.json'),JSON.stringify({...config,manifest}));
  fs.copyFileSync(path.join(root,'deploy/handler.mjs'),path.join(bundle,'handler.mjs'));
  fs.writeFileSync(path.join(bundle,'index.mjs'),"import { makeHandler } from './handler.mjs';\nexport default makeHandler("+JSON.stringify(routing)+");\n");
  for (const [name,data] of assets) {
    const file=path.join(worker,'assets',name);
    fs.mkdirSync(path.dirname(file),{recursive:true});
    fs.writeFileSync(file,data);
  }
  return dir;
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const build=workerBuild();
  console.log('Workers Static Assets: '+build.assets.size+' files, '+Object.keys(build.routing.redirects).length+' redirects');
  console.log(writeWorker(build));
}
