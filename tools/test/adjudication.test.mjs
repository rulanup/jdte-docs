import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {assess,decisions,digest,reconcile} from '../i18n/adjudication.mjs';
import {numbers} from '../i18n/checks.mjs';

test('Only the reviewed pair and exact diagnostics are accepted',()=>{
  const key='pages/sample',a='100 FE every 20 ticks',b='每 20 刻 100 FE';
  const issue={kind:'pages',key:'sample#section body',code:'numbers',message:'100'};
  const entry={source:digest(a),target:digest(b),expected:[issue],records:[{category:3,reason:'test'}]};
  const compare=(x,y,list)=>reconcile({[key]:entry},{pages:{sample:x}},{pages:{sample:y}},list);
  assert.deepEqual(compare(a,b,[issue]),[]);
  for(const cases of [[a+'!',b,[issue]],[a,b+'。',[issue]],[a,b,[]],[a,b,[issue,issue]],[a,b,[{...issue,message:'200'}]],[a,b,[{...issue,key:'other'}]]])
    assert(compare(...cases).length);
  assert(!assess({...entry,records:[{category:5,reason:'pending'}]},a,b,[issue]));
  assert(!assess({...entry,records:[]},a,b,[issue]));
});

test('English queue has a unique decision per original issue',()=>{
  const {general,strict}=decisions();
  const ids=Object.values({...general}).flatMap(e=>e.records.map(r=>r.id));
  assert.equal(new Set(ids).size,ids.length);
  for(let i=1;i<=306;i++)assert(ids.includes('E'+String(i).padStart(3,'0')));
  assert.equal(Object.keys(strict).length,23);
  const pages=JSON.parse(fs.readFileSync(new URL('../../content/locales/en/pages.json',import.meta.url)));
  for(const [key,entry] of Object.entries(strict)){
    const slug=key.slice(6);
    const src=fs.readFileSync(new URL('../../content/pages/'+slug+'.md',import.meta.url),'utf8').replaceAll('\r\n','\n');
    assert(assess(entry,src,pages[slug],entry.expected),slug);
    assert(!assess(entry,src+'!',pages[slug],entry.expected));
  }
});

test('Decimal fractions survive grouping, and recipes use the right stations',()=>{
  assert.deepEqual(numbers('0.405 mB, 0,405 mB, 2,147,483,647'),['0.405','0.405','2147483647']);
  const pack=lang=>JSON.parse(fs.readFileSync(new URL('../../content/locales/'+lang+'/pages.json',import.meta.url)));
  const en=pack('en');
  const recipe=(p,t)=>p['upgrades/'+t+'-essence-conversion-upgrade'].sections['升级与绑定'][1];
  assert.match(recipe(en,'advanced'),/Celestigem smithing template.*and Celestigem/);
  assert.match(recipe(en,'ultimate'),/Eclipse Alloy smithing template.*Time Crystal/);
  assert.match(recipe(pack('pt-BR'),'ultimate'),/^Na mesa de forja/);
  assert.doesNotMatch(en['goo/soil'].sections['催化耕地'][1],/four dirt/);
  assert.match(en['upgrades/advanced-ae-output-upgrade'].sections['传输速度'][1],/groups items by type.*2,147,483,647 mB/);
});
