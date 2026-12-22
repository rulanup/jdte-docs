import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compareMechanics, compareQuantityCounts } from '../lib/mechanics.mjs';

const pages=JSON.parse(readFileSync(new URL('../../content/locales/en/pages.json',import.meta.url),'utf8'));
test('Equivalent quantities pass, unit or magnitude drift fails',()=>{
  compareMechanics('tank','1,000 mB，5 倍，40 刻，2 秒','1 B, 5×, 40 ticks, two seconds');
  for(const [a,b] of [['10 FE/t','10 FE'],['10 mB','10 B'],['20 ticks','20 seconds'],['0.1%','1%'],['64×','64 FE'],['128 ticks','12 ticks']]){
    assert.throws(()=>compareMechanics('example',a,b),/missing mechanics/);
  }
});

test('Mechanics with shared quantities retain their conditions and consequences',()=>{
  function verify(slug,section,...checks){
    const p=pages[slug];
    const body=section?p.sections[section][1]:p.intro;
    for(const check of checks) assert.match(body,check,slug+' '+section+' '+check);
  }
  verify('upgrades/creative-upgrade','生存获取',/720 ticks/,/1%/,/Failure destroys/,/5%/,/mutually exclusive/);
  verify('logistics/creative-energy-cell','生存获取',/720 ticks/,/0\.1%/,/consumes the transmitter/,/mutually exclusive/);
  verify('upgrades/ultimate-overclock-upgrade','机器与供电',/10 operations per tick/,/50×/,/500 FE/,/250,000 FE\/t/);
  verify('machines/charged-lightning-rod','供电预算',/5,000,000 FE\/t/,/Only successfully spawned bolts/,/energy use pause/);
  verify('machines/large-mineral-extractor',null,/only when all four survey slots are empty/,/stale survey stops/,/4×/,/outer boundary/,/only FE/);
  verify('machines/loot-fabricator',null,/0\.2 mB/,/4 mB/,/does not consume fluid or FE/,/100x/);
  verify('items/time-multitool','时间流体速度',/1024x \| 1024 mB/,/entire batch fall back to 1x/,/actually removed/);
  verify('items/player-clone-module','培育和维生',/200 FE and 5 mB per second/,/60 seconds/,/Redstone pauses work and consumption/);
  verify('machines/life-synthesis-vat','核心参数',/262,144 mB/,/production stops when full/,/never loses progress/);
  verify('time/time-freezer','功能',/100 FE and 100 mB/,/waives both energy and fluid costs/);
});

test('Reject repeated, extra, swapped and signed quantities',()=>{
  for(const [a,b] of [['100 FE，100 FE','100 FE'],['100 FE','100 FE, 20 ticks'],
    ['100 FE，20 刻','20 FE every 100 ticks'],['-5 FE','5 FE'],['1e4 FE','4 FE']])
    assert.throws(()=>compareQuantityCounts('drift',a,b));
});
