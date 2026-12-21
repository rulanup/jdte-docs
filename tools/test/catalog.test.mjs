import test from 'node:test';
import assert from 'node:assert/strict';
import { convertGuide } from '../lib/guide.mjs';
import { markdown, local } from '../lib/markdown.mjs';
import { parseSection } from '../lib/config.mjs';
import { groupRecipes } from '../lib/recipes.mjs';
import { readSite, legacy } from '../lib/site.mjs';
import { renderSite } from '../lib/layout.mjs';
import { validate } from '../validate.mjs';

test('GuideME 选节，清理插图、配方和空标题，保留代码与链接',()=>{
  const source = '---\ntitle: 示例\n---\n# 示例\n## 甲\n<BlockImage id="x" />\n### 只有配方\n<RecipeFor id="x" />\n### 用法\n[升级](extended-upgrade.md)\n## 乙\n内容';
  assert.equal(convertGuide(source,{include:['2:甲']}),'### 用法\n[升级](/extended/extended-upgrade.html)');
  assert.throws(()=>convertGuide(source,{include:['2:丙']}),/找不到/);
  assert.equal(convertGuide(source,{exclude:['2:甲']}),'## 乙\n内容');
});

test('保留中文锚点、同名去重、提示框内部排版与站点路径',()=>{
  const {html,toc}=markdown('## 概述\n\n::: warning 示例\n**电量** [安装](/docs.html)\n:::\n\n## 概述\n\n<script>x</script>','/demo/');
  assert.deepEqual(toc.map(t=>t.id),['概述','概述-2']);
  assert.match(html,/class="advice warning"/);
  assert.match(html,/<strong>电量<\/strong>/);
  assert.match(html,/href="\/demo\/docs.html"/);
  assert.doesNotMatch(html,/<script>/);
  assert.equal(local('/demo/','/demo/docs.html'),'/demo/docs.html');
  assert.throws(()=>local('/demo/','javascript:alert(1)'));
  assert.throws(()=>local('/demo/','../other'));
});

test('配置按真实键、文件和 lang 三者解析，未识别的默认值必须报错',()=>{
  const text='builder.translation("config.jdte.jdte.localTimer").push("timer");\n oldField=builder.translation("config.jdte.jdte.localTimer.label").defineInRange("durationV2",1_000L,0,Long.MAX_VALUE);';
  const lang={titles:{localTimer:'时间'},options:{'localTimer.label':{name:'持续时间'}}};
  const section=parseSection(text,'TimerLocalConfig.java',lang);
  assert.equal(section.id,'local/timer');
  const {key,field,langKey,range}=section.options[0];
  assert.deepEqual([key,field,langKey,range],['durationV2','oldField','localTimer.label',[0,'9223372036854775807']]);
  assert.throws(()=>parseSection(text.replace('1_000L','OTHER'),'TimerLocalConfig.java',lang),/不支持/);
});

test('保留合成条件、锻造与自定义容器配方，不把机器配方误作普通合成',()=>{
  const recipes = groupRecipes([
    ['a.json',{type:'jdte:large_portable_container',source_item:'justdirethings:fuel_canister',result:'jdte:x'}],
    ['b.json',{type:'jdte:infusion',output:{id:'jdte:x'}}],
  ],{x:'容器'});
  assert.equal(recipes.byResult.x[0].ingredients.length,6);
  assert.equal(recipes.special.length,1);
  assert.throws(()=>groupRecipes([['bad.json',{type:'minecraft:crafting_shaped',pattern:['AB'],key:{A:{}},result:{id:'jdte:x'}}]],{x:'容器'}),/缺少材料/);
});

const site=readSite();
const output=renderSite(site);

test('快照覆盖凝胶工程、分身配方与三种配置作用域',()=>{
  assert.equal(site.items.player_clone_module.name,'分身模块');
  assert.equal(site.items.creative_energy_cell.name,'创造能量单元');
  assert.match(output.get('machines/large-greenhouse.html'),/12 个模板槽/);
  assert.match(output.get('kubejs.html'),/jdte:gel_catalysis/);
  const extractor = output.get('machines/bio-extractor.html');
  assert.match(extractor,/9 \/ 18/);
  assert.match(extractor,/32,000 mB/);
  assert.doesNotMatch(extractor,/\{\{.*?\}\}/);
  assert.equal(site.recipes.byResult.creative_energy_cell,undefined);
  assert.equal(site.items.engineering_journal.name,'凝胶工程手记');
  assert.equal(site.items.goo_controller.page,'goo/network');
  assert.equal(site.recipes.byResult.player_clone_module[0].key.A.item,'jdte:advanced_consciousness_core');
  assert.equal(site.recipes.byResult.advanced_essence_conversion_upgrade[0].template.item,'justdirethings:template_celestigem');
  assert.equal(site.recipes.byResult.ae_output_upgrade[0]['neoforge:conditions'][0].modid,'ae2');
  assert.equal(site.recipes.byResult.advanced_essence_conversion_upgrade[0].base.item,'jdte:essence_conversion_upgrade');
  const cfg=new Map(site.config.sections.map(s=>[s.id,s.options]));
  assert.deepEqual(['common','local','server'].map(k=>cfg.get(k+'/timeAccelerator').length),[24,2,2]);
  assert.equal(cfg.get('server/clones').length,6);
  assert.equal(cfg.get('server/clones').find(o=>o.key==='maxDeployed').default,4);
  assert.equal(cfg.get('common/solarPanel').length,8);
  assert.deepEqual(cfg.get('common/infusion').find(o=>o.key==='spawnEggModBlacklist').default,['occultism']);
  assert.equal(cfg.get('common/bioCrusher').find(o=>o.field==='bioCrusherExperienceFluidMultiplier').key,'experienceFluidPerPoint');
  assert.equal(cfg.get('common/entityAccelerator').find(o=>o.key==='extendedMaxMultiplier').default,512);
  assert(!cfg.get('common/senderReceiver').some(o=>o.key==='basicItemSenderRate'));
});

test('流体源使用独立图标与条目，流动状态、方块和桶能找到对应说明',()=>{
  const fluids=site.byCategory.fluids;
  assert.equal(fluids.length,24);
  assert.equal(fluids.filter(e=>e.id.endsWith('_goo_fluid_source')).length,15);
  assert.equal(fluids.filter(e=>e.id.endsWith('_fuel_source')).length,8);
  assert.equal(site.items.life_fluid_source.name,'生命流体');
  const search=JSON.parse(output.get('assets/search-index.json'));
  for (const fluid of fluids) {
    const base=fluid.id.replace(/_source$/,'');
    const bucket=site.items[base+'_bucket'];
    assert.equal(fluid.kind,'fluid');
    assert.notEqual(bucket.icon,fluid.icon);
    assert.equal(bucket.fluid,fluid.id);
    assert.equal(fluid.bucket,bucket.id);
    assert(output.get(fluid.page+'.html').includes(site.base+bucket.url));
    assert(output.get(bucket.page+'.html').includes(site.base+fluid.url));
    const hit=search.find(e=>e.id===fluid.id);
    assert.equal(hit.category,'流体');
    assert.equal(hit.page,fluid.url);
    for (const suffix of ['_block','_flowing']) {
      assert(hit.keywords.includes(base+suffix));
      assert(!site.items[base+suffix]);
    }
  }
});

test('目录排除机器占位方块，版本标记和链接符合发布状态',()=>{
  const search=JSON.parse(output.get('assets/search-index.json'));
  assert(search.some(e=>e.id==='rockmarrow_goo_fluid_bucket'));
  for (const id of Object.keys(site.items)) assert.doesNotMatch(id,/_part$|_fluid_block$|^guide$|^extended_energy_transmitter$/);
  for (const html of output.values()) {
    assert(!html.includes('结构部件'));
    if (site.site.preview) {
      assert(!html.includes(site.site.revision));
      assert(!html.includes('/tag/v'+site.site.version));
      assert(!html.includes('/releases/'+site.site.version+'.md'));
    }
  }
  if (site.site.preview) assert.match(output.get('index.html'),/未发布/);
  else {
    const {repository,version,revision} = site.site;
    assert(output.get('index.html').includes(repository+'/releases/tag/v'+version));
    assert(output.get('config.html').includes(repository+'/blob/'+revision+'/src/main/java/'));
    const log = output.get('changelog.html');
    assert(log.includes(repository+'/blob/'+revision+'/docs/releases/'+version+'.md'));
    assert.match(site.releases[0][1],/^\d{4}-\d{2}-\d{2}$/);
    assert(log.includes('datetime="'+site.releases[0][1]+'"'));
    assert(log.includes('docs.html#升级旧存档'));
    for (const html of output.values()) assert.doesNotMatch(html,/未发布|开发版|datetime="null"/);
  }
});

test('KubeJS 示例的 JavaScript 语法有效',()=>{
  const blocks = [...output.get('kubejs.html').matchAll(/<code class="language-js">([\s\S]*?)<\/code>/g)];
  assert.equal(blocks.length,4);
  for (const [,source] of blocks) {
    const js=source.replaceAll('&#39;',"'").replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&');
    assert.doesNotThrow(()=>new Function('ServerEvents',js));
  }
});

test('全站可离线构建，合并页导航不自跳，旧链接指向有效条目',()=>{
  validate(site,output);
  const html=output.get('machines/bio-crusher.html');
  assert(html.includes('id="extended_bio_crusher"'));
  assert.equal(site.items.extended_bio_crusher.category,'extended');
  for (const [idx,p] of site.details.entries()) {
    const body=output.get(p.slug+'.html');
    const pager=body.split('<nav class="pager">')[1].split('</nav>')[0];
    const targets=[...pager.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
    assert.deepEqual(targets,[site.details[idx-1],site.details[idx+1]].filter(Boolean).map(x=>site.base+x.slug+'.html'));
    const expected=p.entries.reduce((n,id)=>n+(site.recipes.byResult[id]||[]).length,0);
    assert.equal(body.match(/class="workbench"/g)?.length||0,expected,p.slug);
  }
  for (const [key,id] of Object.entries(legacy)) assert(output.get('machines/'+key+'.html').includes('url='+site.base+site.items[id].url));
});

test('丢失变体锚点、错误前缀或错版索引会被构建校验拦截',()=>{
  for (const [file,from,to] of [
    ['machines/bio-crusher.html','id="extended_bio_crusher"','id="wrong"'],
    ['docs.html','href="'+site.base+'css/site.css"','href="css/site.css"'],
    ['assets/search-index.json','"id": "player_clone_module"','"id": "missing"'],
  ]) {
    const bad=new Map(output);
    bad.set(file,output.get(file).replace(from,to));
    assert.throws(()=>validate(site,bad));
  }
});
