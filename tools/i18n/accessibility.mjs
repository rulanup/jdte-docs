// Optional accessibility checks. Use the same JDTE_CHECK_MODULES as worker-smoke.mjs.
import {createRequire} from 'node:module';
import path from 'node:path';
import {once} from 'node:events';
import assert from 'node:assert/strict';
import {server} from '../serve.mjs';
import {registry} from '../lib/locales.mjs';
const require=createRequire(path.resolve(process.env.JDTE_CHECK_MODULES,'runner.cjs'));
const {chromium}=require('playwright'),axe=require('axe-core');
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH});
const app=server(true).listen(0,'127.0.0.1');
await once(app,'listening');
const errors=[];
try{
  const p=await browser.newPage({locale:'en-US',reducedMotion:'reduce'});
  const base='http://127.0.0.1:'+app.address().port+'/';
  async function scan(label){
    await p.evaluate(()=>document.fonts.ready);
    const found=await p.evaluate(async()=>{
      const results=await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
      return results.violations.map(x=>[x.id,x.nodes.length,x.nodes[0].target,x.nodes[0].failureSummary]);
    });
    if(found.length)errors.push([label,found]);
    console.log(label,JSON.stringify(found));
  }
  for(const id of Object.keys(registry.languages)){
    const prefix=id===registry.default?'':id+'/';
    await p.setViewportSize({width:1280,height:820});
    await p.goto(base+prefix+'docs');
    await p.addScriptTag({content:axe.source});
    await p.keyboard.press('Tab');
    assert(await p.locator('.skip').evaluate(e=>document.activeElement===e));
    await p.keyboard.press('Enter');
    await p.waitForSelector('main:focus');
    await scan(id+' docs');
    await p.setViewportSize({width:320,height:760});
    await p.click('header [data-search]');
    await p.waitForSelector('#hit-0');
    await p.fill('dialog input','jdte:player_clone_module');
    await p.waitForSelector('#hit-0[aria-selected=true]');
    await scan(id+' mobile search');
    await p.keyboard.press('Escape');
    await p.waitForSelector('dialog',{state:'hidden'});
    await p.click('.hamburger');
    await p.waitForSelector('.sidebar [data-close]:focus');
    await scan(id+' mobile nav');
    await p.keyboard.press('Escape');
  }
  assert.deepEqual(errors,[]);
}finally{await browser.close();app.close()}
