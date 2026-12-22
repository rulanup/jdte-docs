import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {isDeepStrictEqual} from 'node:util';

export const digest=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
export const decisions=()=>JSON.parse(readFileSync(new URL('../../docs/i18n/en-decisions.json',import.meta.url)));
export function unit(issue){
  if(typeof issue==='string')return 'pages/'+issue.split(' ')[0];
  const kind=issue.kind||'pages';
  let key=issue.key;
  if(kind==='pages')key=key.split(/[.#]/)[0];
  if(kind==='config')key=key.split('.')[0];
  return kind+'/'+key;
}

// Require the complete diagnostic, the original text pair and a documented disposition.
// Page-level hashes intentionally invalidate neighboring decisions when a paragraph moves.
export function assess(entry,source,target,actual){
  if(!entry||!source||!target||entry.source!==digest(source)||entry.target!==digest(target))return false;
  if(!entry.records.length||!entry.records.every(r=>[1,2,3,4].includes(r.category)&&r.reason?.trim()))return false;
  return isDeepStrictEqual(actual,entry.expected);
}
export function reconcile(book,source,pack,issues){
  const groups=Object.groupBy(issues,unit);
  const pending=[];
  for(const name of new Set([...Object.keys(book),...Object.keys(groups)])){
    const kind=name.split('/')[0],key=name.slice(kind.length+1);
    if(!assess(book[name],source[kind]?.[key],pack[kind]?.[key],groups[name]||[]))pending.push(name);
  }
  return pending;
}
