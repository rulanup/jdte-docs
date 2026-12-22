import fs from 'node:fs';
import path from 'node:path';
import { extract } from './extract.mjs';
import { repoRoot, readSiteConfig } from './lib/paths.mjs';
import { readSite } from './lib/site.mjs';
import { multilingual } from './lib/locales.mjs';
import { validate } from './validate.mjs';

if (process.argv.includes('--refresh')) extract();
const production=process.argv.includes('--production');
const site=production?readSite({...readSiteConfig(),basePath:'/'}):readSite();
const target=production?path.join(repoRoot(),'.i18n/production'):repoRoot();
const output = multilingual(site,validate);

for (const [file,data] of output) {
  const dest = path.join(target,file);
  fs.mkdirSync(path.dirname(dest), {recursive:true});
  if (!fs.existsSync(dest) || fs.readFileSync(dest,'utf8')!==data) fs.writeFileSync(dest,data);
}
console.log('已生成 '+site.details.length+' 个详情页，'+Object.keys(site.items).length+' 个条目。');

if(production){
  for(const file of ['css/site.css','js/site.js','assets/icons','assets/materials','assets/factory.png','assets/showcase.webp']){
    const src=path.join(repoRoot(),file);
    if(fs.existsSync(src))fs.cpSync(src,path.join(target,file),{recursive:true});
  }
}
