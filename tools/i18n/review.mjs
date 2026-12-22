import {decisions,reconcile} from './adjudication.mjs';
// Always rebuild the audit source from live files; never sign off a stale export.
import {execFileSync} from 'node:child_process';
execFileSync(process.execPath,['tools/i18n/prepare.mjs','--audit'],{stdio:['ignore','ignore','inherit']});
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {registry} from '../lib/locales.mjs';
import {checkUnitData} from './checks.mjs';
import {quantities} from '../lib/mechanics.mjs';
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const folder='.i18n/audit-current';
const kinds=['names','materials','pages','config','summaries','ui','releases'];
const source=Object.fromEntries(kinds.map(k=>[k,read(folder+'/source/'+k+'.json')]));
const fingerprint=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const baseline='docs/i18n/source-hashes.json';
const previous=fs.existsSync(baseline)?read(baseline):{};
const current={};
for(const [k,data] of Object.entries(source))for(const [key,value] of Object.entries(data))current[k+'/'+key]=fingerprint(value);
const stale=[...new Set([...Object.keys(current),...Object.keys(previous)])].filter(k=>previous[k]!==current[k]);
if(process.argv.includes('--snapshot'))fs.writeFileSync(baseline,JSON.stringify(current,null,2)+'\n');
else if(stale.length){console.error('Source added, edited or removed',stale);process.exitCode=1;}
for(const code of Object.keys(registry.languages)){
  if(code===registry.source)continue;
  const pack=Object.fromEntries(kinds.map(k=>[k,read('content/locales/'+code+'/'+k+'.json')]));
  const issues=kinds.flatMap(k=>checkUnitData(code,k,source[k],pack[k]).map(issue=>({...issue,kind:k})));
  // Review rates per section. Retain each occurrence and its unit, including newly introduced rates.
  const rates=t=>quantities(t.normalize('NFKC')
    .replace(/(\d+)\s*(?:萬|만)\s*FE/g,(_,n)=>Number(n)*10000+' FE')
    .replace(/(?:毎ティック|每 tick 補充|틱당)\s*([\d,]+) FE/g,(_,n)=>n+' FE/t')
    .replace(/FE (?:pro|par|por|за) tick/gi,'FE/t')
    .replace(/(?<![\d.])[1-9]\d{0,2}(?:[ .]\d{3})+(?!\d)/g,m=>m.replace(/[ .]/g,'')).replace(/(\d),(?!\d{3})(?=\d)/g,'$1.'))
    .filter(q=>/ (fe(?:\/t|\/mb)?|mb|%)$/.test(q)).sort();
  for(const [slug,page] of Object.entries(source.pages)){
    for(const [key,[,body]] of Object.entries(page.sections)){
      const a=rates(body),b=rates(pack.pages[slug]?.sections?.[key]?.[1]||'');
      if(JSON.stringify(a)!==JSON.stringify(b))issues.push({level:'review',code:'rates',key:slug+'#'+key,a,b});
    }
  }
  const report=Object.fromEntries(Object.entries(Object.groupBy(issues,x=>x.code)).map(([k,v])=>[k,v.length]));
  console.log(code,JSON.stringify(report));
  fs.writeFileSync(folder+'/'+code+'.json',JSON.stringify(issues,null,2)+'\n');
  if(code==='en'){
    const pending=reconcile(decisions().general,source,pack,issues);
    console.log('English review required:',pending.length,pending);
    if(pending.length)process.exitCode=1;
  }else if(issues.some(x=>x.level==='error'))process.exitCode=1;
}
