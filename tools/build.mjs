import fs from 'node:fs';
import path from 'node:path';
import { extract } from './extract.mjs';
import { repoRoot } from './lib/paths.mjs';
import { readSite } from './lib/site.mjs';
import { renderSite } from './lib/layout.mjs';
import { validate } from './validate.mjs';

if (process.argv.includes('--refresh')) extract();
const site = readSite();
const output = renderSite(site);
validate(site,output);
for (const [file,data] of output) {
  const dest = path.join(repoRoot(),file);
  fs.mkdirSync(path.dirname(dest), {recursive:true});
  if (!fs.existsSync(dest) || fs.readFileSync(dest,'utf8')!==data) fs.writeFileSync(dest,data);
}
console.log('已生成 '+site.details.length+' 个详情页，'+Object.keys(site.items).length+' 个条目。');
