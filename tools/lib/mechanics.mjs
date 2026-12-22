import assert from 'node:assert/strict';

// Compare the player's costs and rates, ignoring formatting, links and list numbering.
// Do not equate FE per operation with FE/t, or real seconds with game ticks.
export function quantities(markdown) {
  const text=markdown.replace(/\]\([^)]+\)/g,']').replaceAll('**','')
    .replace(/(\d)[,_](?=\d{3})/g,'$1').replace(/(\d+)\s*万\s*FE/g,(_,n)=>n*10000+' FE')
    .replace(/每秒\s*20\s*刻|20 TPS/gi,'20 TPS')
    .replace(/每\s*tick\s*补充\s*([\d.]+)\s*FE/gi,'$1 FE/t')
    .replace(/(\d+)[- ]growth ticks/gi,'$1 ticks')
    .replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|twelve|thirteen|sixteen|seventeen|twenty)\b/gi,
      w=>({one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twelve:12,thirteen:13,sixteen:16,seventeen:17,twenty:20})[w.toLowerCase()]);
  const units=/((?<!\d)[+-]?\d+(?:\.\d+)?(?:e[+-]?\d+)?)\s*-?\s*(FE\/(?:tick|t|mB)|FE(?![a-z])|mB|B(?![a-z])|%|[×x](?![a-z0-9])|倍|游戏刻|刻|ticks?|秒|seconds?|s\b|分钟|minutes?|TPS)/gi;
  const found=[];
  for(const [,value,raw] of text.matchAll(units)) {
    const unit=raw.toLowerCase();
    const label=/^(?:刻|游戏刻|ticks?)$/.test(unit)?'ticks':
      /^(?:秒|seconds?|s)$/.test(unit)?'seconds':/^(?:分钟|minutes?)$/.test(unit)?'minutes':
      /^(?:倍|×|x)$/.test(unit)?'×':unit==='fe/tick'?'fe/t':unit;
    found.push(unit==='b'?Number(value)*1000+' mb':Number(value)+' '+label);
  }
  return found;
}

export function compareQuantityCounts(slug,source,english) {
  const actual=quantities(english);
  const missing=quantities(source).filter(q=>{
    const index=actual.indexOf(q);
    if(index===-1)return true;
    actual.splice(index,1);
    return false;
  });
  assert(!missing.length && !actual.length,slug+' missing mechanics: '+missing.join(', ')+'; extra: '+actual.join(', '));
}

// Original minimum coverage gate, also used during rendering.
export function compareMechanics(slug,source,english){
  const actual=new Set(quantities(english));
  const missing=quantities(source).filter(q=>!actual.has(q));
  assert(!missing.length,slug+' missing mechanics: '+missing.join(', '));
}
