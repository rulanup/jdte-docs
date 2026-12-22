// Optional real-browser smoke test. Playwright is not needed to build or serve the site.
import { createRequire } from 'node:module';
import { once } from 'node:events';
import { strict as assert } from 'node:assert';
import { server } from './serve.mjs';
import { readSite, legacy } from './lib/site.mjs';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright');
const site=readSite(), app=server().listen(0,'127.0.0.1');
await once(app,'listening');
const origin='http://127.0.0.1:'+app.address().port;
const base=origin+site.base;
const errors=[];
let browser;

async function interactions(page) {
  await page.goto(base);
  assert.equal(await page.getAttribute('html','lang'),'en');
  for(const path of ['docs.html?test=1#安装与检查','machines/bio-crusher.html#extended_bio_crusher','config.html#common-content-showFumoDolls']){
    await page.goto(base+path);
    for(const [locale,prefix] of [['zh-CN','zh-CN/'],['en','']]){
      const file=path.split(/[?#]/)[0];
      await page.selectOption('#locale',site.base+prefix+file);
      await page.waitForURL(new URL(base+prefix+path).href);
      assert.equal(await page.getAttribute('html','lang'),locale);
      assert(await page.evaluate(()=>!!document.getElementById(decodeURIComponent(location.hash.slice(1)))));
    }
  }
  await page.goto(base+'zh-CN/docs.html');
  await page.keyboard.press('/');
  await page.fill('dialog input','生命流体桶');
  await page.waitForSelector('#hit-0[href$="#life_fluid_bucket"]');
  await page.keyboard.press('Enter');
  await page.waitForURL(base+'zh-CN/items/life-fluid-bucket.html#life_fluid_bucket');
  await page.goto(base+'fluids.html');
  await page.fill('[data-filter]','jdte:life_fluid_block');
  assert.equal(await page.locator('.card:visible').count(),1);
  await page.locator('#life_fluid_source').click();
  await page.waitForURL('**/fluids/life.html#life_fluid_source');
  await page.locator('.variant a[href$="#life_fluid_bucket"]').click();
  await page.waitForURL('**/items/life-fluid-bucket.html#life_fluid_bucket');
  await page.locator('[data-search]').click();
  for (const q of ['Life Fluid','jdte:life_fluid_source','life_fluid_flowing','life_fluid_block']) {
    await page.fill('dialog input',q);
    await page.waitForSelector('#hit-0[href$="#life_fluid_source"]');
  }
  await page.fill('dialog input','生命流体桶');
  await page.waitForSelector('#hit-0[href$="#life_fluid_bucket"]');
  await page.fill('dialog input','Life Fluid Bucket');
  await page.waitForSelector('#hit-0[href$="#life_fluid_bucket"]');
  await page.keyboard.press('Escape');
  await page.goto(base+'goo.html');
  await page.fill('[data-filter]','Goo Network Controller');
  await page.locator('.card:visible[href$="#goo_controller"]').click();
  await page.waitForURL('**/goo/network.html#goo_controller');
  await page.goto(base);
  await page.locator('[data-search]').click();
  await page.fill('dialog input','jdte:player_clone_module');
  await page.waitForSelector('#results a');
  await page.keyboard.press('Enter');
  await page.waitForURL('**/items/player-clone-module.html#player_clone_module');
  // 多条目页默认定位到物品配方。先返回说明，再检查目录高亮。
  await page.locator('#player_clone_module .overview-link').click();
  await page.waitForURL('**/items/player-clone-module.html#main');
  await page.waitForFunction(()=>document.querySelector('.toc .current')?.textContent==='Deploy and take control');
  await page.locator('.toc a').nth(1).click();
  await page.waitForFunction(()=>document.querySelector('.toc .current')?.textContent==='Record and replay');
  await page.locator('.theme').click();
  await page.reload();
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  await page.locator('.copy').first().click();
  assert.equal(await page.evaluate(()=>window.copiedText),'jdte:player_clone_module');
  await page.keyboard.press('Control+k');
  await page.fill('dialog input','experienceFluidPerPoint');
  await page.waitForSelector('#results a');
  await page.keyboard.press('Enter');
  await page.waitForSelector('details[open] tr:target');
  assert.equal(await page.locator('tr:target').getAttribute('data-option'),'experienceFluidPerPoint');
  await page.fill('[data-config]','jdte.content.showFumoDolls');
  assert.equal(await page.locator('tr[data-option]:visible').count(),1);
  await page.fill('[data-config]','timeAcceleratorAccelerationDurationSeconds');
  assert.equal(await page.locator('tr[data-option]:visible').count(),2);
  await page.fill('[data-config]','');
  assert.equal(await page.locator('details.settings[open]').count(),0);
  await page.goto(base+'upgrades.html');
  await page.fill('[data-filter]','Overclock');
  assert.equal(await page.locator('.card:visible').count(),await page.locator('.compare tbody tr:visible').count());
  await page.fill('[data-filter]','');
  await page.click('[data-sort="2"]');
  assert.equal(await page.locator('th[aria-sort]').getAttribute('aria-sort'),'ascending');
  await page.click('[data-sort="2"]');
  assert.equal(await page.locator('th[aria-sort]').getAttribute('aria-sort'),'descending');
  const missing=await page.goto(base+'a/b/c.html');
  assert.equal(missing.status(),404);
  assert.equal(await page.locator('header').evaluate(el=>getComputedStyle(el).position),'sticky');
  await page.keyboard.press('/');
  await page.fill('dialog input','Bio Crusher');
  await page.waitForSelector('#results a');
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.locator('[aria-selected=true]').getAttribute('id'),'hit-1');
  await page.fill('dialog input','extended_bio_crusher');
  await page.keyboard.press('Enter');
  await page.waitForURL('**/machines/bio-crusher.html#extended_bio_crusher');
  assert.equal(await page.locator('details[data-group=extended] [aria-current]').innerText(),'Extended Bio Crusher');
  await page.setViewportSize({width:390,height:844});
  await page.click('.hamburger');
  await page.waitForSelector('body.drawer');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.hamburger').getAttribute('aria-expanded'),'false');
  await page.click('.hamburger');
  await page.click('.sidebar a[href$="/docs.html"]');
  await page.waitForURL('**/docs.html');
  console.log('搜索、配置锚点、复制、主题持久化、中文目录、分类筛选、排序、深层 404 和移动导航均通过');
}

async function audit(page,files) {
  for (const file of files) {
    await page.goto(base+file+'.html');
    for (const width of [1440,900,390,320]) {
      await page.setViewportSize({width,height:880});
      const issue=await page.evaluate(async()=>{
        await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
        const bad=[...document.images].filter(img=>!img.naturalWidth).map(i=>i.getAttribute('src'));
        const overflow=document.documentElement.scrollWidth-innerWidth;
        const raw=document.querySelector('main').innerText.match(/\*\*|<RecipeFor|<ItemImage|::: (?:tip|warning|danger)|undefined/);
        if (bad.length || overflow>1 || raw) return {bad,overflow,raw:raw?.[0]};
        return null;
      });
      if (issue) errors.push({file,width,...issue});
    }
  }
}

try {
  browser=await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL,executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH||undefined});
  const ctx=await browser.newContext({locale:'en-US',colorScheme:'light',viewport:{width:1390,height:900}});
  // 测试复制的内容，不覆盖开发者的系统剪贴板。
  await ctx.addInitScript(()=>{
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.copiedText=text;}}});
  });
  ctx.on('page',page=>{
    page.setDefaultTimeout(Number(process.env.BROWSER_TIMEOUT||15000));
    page.on('pageerror',err=>errors.push(String(err)));
  });
  const page=await ctx.newPage();
  await interactions(page);
  for (const [old,id] of Object.entries(legacy)) {
    await page.goto(base+'machines/'+old+'.html',{waitUntil:'commit'});
    await page.waitForURL(base+site.items[id].url);
  }
  const files=[...Object.keys(site.titles),...site.details.map(p=>p.slug)].flatMap(k=>[k,'zh-CN/'+k]);
  await Promise.all(Array.from({length:3},async(_,i)=>audit(await ctx.newPage(),files.filter((_,n)=>n%3===i))));
  assert.deepEqual(errors,[]);
  console.log(files.length+' 个页面 × 4 种宽度，'+Object.keys(legacy).length+' 个旧链接通过 Chromium 验收');
} finally {
  await browser?.close();
  app.close();
}