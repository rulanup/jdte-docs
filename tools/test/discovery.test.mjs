import fs from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
import {matchLanguage,url} from '../lib/discovery.mjs';
import {registry,russianCount} from '../lib/locales.mjs';
import {checkUnitData} from '../i18n/checks.mjs';

test('language preference, script, region and canonical paths',()=>{
  const ids=Object.keys(registry.languages);
  for(const [id,tags] of Object.entries({'zh-CN':['zh','zh-CN','zh-SG','zh-Hans-HK'],'zh-TW':['zh-HK','zh-TW','zh-MO','zh-Hant-CN'],ja:['ja-JP'],ko:['ko-KR'],'pt-BR':['pt','pt-BR','pt-PT'],en:['en-US','zz'],fr:['fr-CA'],de:['de-AT'],es:['es-MX'],ru:['ru-RU']})){
    for(const tag of tags)assert.equal(matchLanguage(ids,['bad_tag','it',tag]),id,tag);
  }
  assert.equal(matchLanguage(ids,['en-GB','ja']),'en');
  assert.equal(url('ja/index.html'),'https://jdte.xingyea.xyz/ja/');
  assert.equal(url('config.html'),'https://jdte.xingyea.xyz/config');
});

test('injected locale drift fails without touching shipping packs',()=>{
  const sample={a:'{n} 100 FE',b:'Time'};
  for(const broken of [{a:sample.a},{...sample,c:'extra'},{...sample,a:'100 FE'},{...sample,b:'中文'},{...sample,a:'{n} 200 FE'}]){
    assert(checkUnitData('de','ui',sample,broken).some(x=>x.level==='error'));
  }
  const page=body=>({test:{intro:body,sections:{}}});
  for(const link of ['[x](/b.html#one)','[x](/a.html#missing)','[x](/a.html']){
    assert(checkUnitData('fr','pages',page('[x](/a.html#one)'),page(link)).some(x=>x.code==='links'));
  }
});

test('Russian number agreement and teen exceptions',()=>{
  for(const [n,word] of [[1,'запись'],[2,'записи'],[4,'записи'],[5,'записей'],[11,'записей'],[12,'записей'],[13,'записей'],[14,'записей'],[21,'запись'],[102,'записи']]){
    assert.equal(russianCount(n,'项'),n+' '+word);
  }
  assert.equal(russianCount(23,'个相关条目'),'23 связанные записи');
});

test('reject negotiation loops, lost negation, wrong defaults and swapped locale indexes',()=>{
  const read=f=>fs.readFileSync(new URL('../../'+f,import.meta.url),'utf8');
  const verifyScript=script=>{
    const hops=[];
    vm.runInNewContext(script,{navigator:{languages:['en']},location:{pathname:'/',search:'',hash:'',replace:x=>hops.push(x)}},{timeout:1000});
    assert.deepEqual(hops,[]);
  };
  const script=read('index.html').match(/<script>([\s\S]*?)<\/script>/)[1];
  verifyScript(script);
  assert.throws(()=>verifyScript(script+';location.replace("/")'),assert.AssertionError);
  const intro=JSON.parse(read('content/locales/en/pages.json'))['machines/loot-fabricator'].intro;
  const rule=text=>assert.match(text,/does not consume fluid or FE/);
  rule(intro);
  assert.throws(()=>rule(intro.replace('does not consume','consumes')));
  const option=JSON.parse(read('content/generated/config.json')).sections.flatMap(s=>s.options).find(v=>v.key==='filterSlotsPerUpgrade');
  const checkDefault=o=>assert.equal(o.default,9);
  checkDefault(option);
  assert.throws(()=>checkDefault({...option,default:10}));
  const names=JSON.parse(read('content/locales/ja/names.json'));
  const verifyIndex=file=>{
    for(const hit of JSON.parse(read(file)).filter(x=>x.id))assert.equal(hit.name,names[hit.id]);
  };
  verifyIndex('ja/assets/search-index.json');
  assert.throws(()=>verifyIndex('de/assets/search-index.json'));
  assert.throws(()=>assert.equal(russianCount(11,'项'),'11 запись'));
});
