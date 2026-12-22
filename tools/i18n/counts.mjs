import {decisions,reconcile} from './adjudication.mjs';
import fs from 'node:fs';
import {compareQuantityCounts} from '../lib/mechanics.mjs';
const facts=JSON.parse(fs.readFileSync('content/generated/facts.json'));
const resolve=t=>t.replace(/\{\{([\w.]+)\}\}/g,(_,k)=>facts[k]??'');
const pages=JSON.parse(fs.readFileSync('content/locales/en/pages.json'));
const sources={},issues=[];
for(const [slug,p] of Object.entries(pages)){
  sources[slug]=fs.readFileSync('content/pages/'+slug+'.md','utf8').replaceAll('\r\n','\n');
  const source=sources[slug].replace(/^---\n[\s\S]*?\n---\n/,'');
  const target=[p.intro,...Object.values(p.sections).flat()].join('\n');
  try{ compareQuantityCounts(slug,resolve(source),resolve(target)); }
  catch(error){
    if(error.code!=='ERR_ASSERTION')throw error;
    console.log(error.message);
    issues.push(error.message.trim());
  }
}

const pending=reconcile(decisions().strict,{pages:sources},{pages},issues);
console.log('Quantity differences:',issues.length,'Review required:',pending.length,pending);
if(pending.length)process.exitCode=1;
