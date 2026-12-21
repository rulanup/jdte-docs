import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { readSiteConfig, repoRoot } from './lib/paths.mjs';

export const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.json':'application/json; charset=utf-8'};
export function server() {
  const base = readSiteConfig().basePath;
  return http.createServer((req,res)=>{
    const url=new URL(req.url,'http://localhost').pathname;
    if (url==='/' || url===base.slice(0,-1)) {
      res.writeHead(302,{location:base+'index.html'}); res.end(); return;
    }
    const rel=url.startsWith(base)?url.slice(base.length)||'index.html':'';
    const file=path.join(repoRoot(),rel);
    const ok=/^(?:(?:items|logistics|extended|machines|time|upgrades)\/)?[\w-]+\.html$|^(?:css\/site\.css|js\/site\.js|assets\/(?:search-index\.json|factory\.png|(?:icons|materials)\/[\w-]+\.png))$/.test(rel)&&fs.existsSync(file);
    res.writeHead(ok?200:404,{'Content-Type':mime[ok?path.extname(file):'.html'],'Cache-Control':'no-cache'});
    if (req.method==='HEAD') return res.end();
    fs.createReadStream(ok?file:path.join(repoRoot(),'404.html')).on('error',()=>res.end()).pipe(res);
  });
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const app = server();
  app.listen(Number(process.env.PORT||4173),'127.0.0.1',()=>{
    console.log(`http://127.0.0.1:${app.address().port}${readSiteConfig().basePath}`);
  });
}
