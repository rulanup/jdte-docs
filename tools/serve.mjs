import { registry } from './lib/locales.mjs';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { readSiteConfig, repoRoot } from './lib/paths.mjs';

export const mime = {'.xml':'application/xml','.txt':'text/plain','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.webp':'image/webp','.json':'application/json; charset=utf-8'};
export function server(production=false) {
  const {basePath,categories} = readSiteConfig();
  const base=production?'/':basePath;
  const root=production?path.join(repoRoot(),'.i18n/production'):repoRoot();
  return http.createServer((req,res)=>{
    const url=new URL(req.url,'http://localhost').pathname;
    if (!production && (url==='/' || url===base.slice(0,-1))) {
      res.writeHead(302,{location:base+new URL(req.url,'http://localhost').search}); res.end(); return;
    }
    let rel=url.startsWith(base)?url.slice(base.length)||'index.html':'';
    const locale=rel.split('/')[0];
    const localized=Object.hasOwn(registry.languages,locale)&&locale!==registry.default;
    if(localized) rel=rel.slice(locale.length+1)||'index.html';
    if(production && /^[\w/-]+$/.test(rel))rel+='.html';
    const file=path.join(root,localized?locale:'',rel);
    const html=/^(?:(\w+)\/)?[\w-]+\.html$/.exec(rel);
    const page=html && (!html[1] || Object.hasOwn(categories,html[1]));
    const ok=(page || rel==='robots.txt'||rel==='sitemap.xml'|| /^(?:css\/site\.css|js\/site\.js|assets\/(?:search-index\.json|factory\.png|showcase\.webp|(?:icons|materials)\/[\w-]+\.png))$/.test(rel)) && fs.existsSync(file);
    res.writeHead(ok?200:404,{'Content-Type':mime[ok?path.extname(file):'.html'],'Cache-Control':ok && /\.(png|webp)$/.test(file)?'private, max-age=300':'no-cache'});
    if (req.method==='HEAD') return res.end();
    fs.createReadStream(ok?file:path.join(root,localized?locale:'','404.html')).on('error',()=>res.end()).pipe(res);
  });
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const app = server();
  app.listen(Number(process.env.PORT||4173),'127.0.0.1',()=>{
    console.log(`http://127.0.0.1:${app.address().port}${readSiteConfig().basePath}`);
  });
}
