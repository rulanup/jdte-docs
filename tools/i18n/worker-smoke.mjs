// Optional local release check. Point JDTE_CHECK_MODULES at a separate test node_modules.
import {createRequire} from 'node:module';
import path from 'node:path';
import assert from 'node:assert/strict';
import {repoRoot} from '../lib/paths.mjs';
import {registry} from '../lib/locales.mjs';
const require=createRequire(path.resolve(process.env.JDTE_CHECK_MODULES,'runner.cjs'));
const {Miniflare}=require('mf4');
const engines=require('playwright');
const mf=new Miniflare({host:'127.0.0.1',port:0,cf:false,name:'jdte-smoke',
  compatibilityDate:'2026-01-01',modules:true,
  script:'export default {fetch(request,env){return env.ASSETS.fetch(request)}}',
  assets:{directory:path.join(repoRoot(),'.i18n/production'),binding:'ASSETS',
    assetConfig:{html_handling:'auto-trailing-slash',not_found_handling:'404-page'}}});
const errors=[];
try{
  const base=String(await mf.ready);
  console.log('Local workerd',base);
  const check=async(file,status,lang)=>{
    const res=await fetch(base+file);
    assert.equal(res.status,status,file);
    const html=await res.text();
    if(lang)assert(html.includes('<html lang="'+lang+'"'),file);
    return html;
  };
  for(const lang of Object.keys(registry.languages)){
    const prefix=lang===registry.default?'':lang+'/';
    await check(prefix,200,lang);
    await check(prefix+'docs.html?test=1',200,lang);
    await check(prefix+'missing/deep/path',404,lang);
    const rows=JSON.parse(await check(prefix+'assets/search-index.json',200));
    assert.equal(rows.filter(x=>x.id).length,238);
  }
  assert((await check('robots.txt',200)).includes('https://jdte.xingyea.xyz/sitemap.xml'));
  assert.equal((await check('sitemap.xml',200)).match(/<loc>/g).length,1170);
  for(const file of ['js/site.js','css/site.css','assets/icons/advanced_time_accelerator.png'])await check(file,200);
  for(const file of ['content/site.yaml','.git/config','tools/serve.mjs'])await check(file,404);
  console.log('HTTP routes, assets, localized 404, sitemap and index checks passed');
  for(const name of process.argv.length>2?process.argv.slice(2):['chromium','firefox','webkit']){
    let browser;
    try{
      browser=await engines[name].launch(name==='chromium'?{executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH}:{});
      console.log(name,browser.version());
      const p=await browser.newPage({locale:'zh-HK',viewport:{width:1280,height:820}});
      p.setDefaultTimeout(12000);
      p.on('pageerror',err=>errors.push(name+': '+err.message));
      const lang=id=>p.waitForSelector('html[lang="'+id+'"]');
      await p.goto(base+'?start=1#top');await lang('zh-TW');
      await p.selectOption('#locale',{label:'English'});await lang('en');
      await p.goto(base);await lang('en');
      await p.goto(base+'ja/config.html?x=1#common-content-showFumoDolls');
      await p.waitForSelector('details[open] tr:target');
      await p.selectOption('#locale',{label:'Deutsch'});await lang('de');
      assert(p.url().endsWith('/de/config?x=1#common-content-showFumoDolls'));
      await p.waitForSelector('details[open] tr:target');
      await p.goto(base+'fr/machines/bio-crusher.html#extended_bio_crusher');
      await p.waitForSelector('[data-entry="extended_bio_crusher"][aria-current]');
      await p.keyboard.press('Control+k');
      await p.fill('dialog input','jdte:extended_bio_crusher');
      await p.waitForSelector('#hit-0[href$="#extended_bio_crusher"]');
      await p.fill('dialog input','zzzzzzzzzzzz');
      await p.waitForFunction(()=>document.querySelector('#search-status').textContent===JSON.parse(document.documentElement.dataset.messages)[3]);
      await p.keyboard.press('Escape');
      await p.waitForSelector('dialog',{state:'hidden'});
      await p.setViewportSize({width:320,height:740});
      await p.click('.hamburger');
      await p.waitForSelector('.sidebar [data-close]:focus');
      await p.keyboard.press('Escape');
      assert(await p.locator('.hamburger').evaluate(el=>document.activeElement===el));
      assert(await p.locator('.sidebar').evaluate(el=>el.inert));
      await p.goto(base+'es/machines/advanced-potion-brewer.html?old=1');
      await p.waitForURL(/\/es\/machines\/potion-brewer\?old=1#advanced_potion_brewer/);
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('unavailable')}}));
      await p.goto(base+'ja/?x=2#top');
      await p.selectOption('#locale',{label:'English'});await lang('en');
      assert(p.url().includes('x=2&jdte-lang=en#top'));
      await p.selectOption('#locale','auto');await lang('zh-TW');
      assert(!p.url().includes('jdte-lang='));
      console.log(name,'interaction pass');
    }catch(e){errors.push(name+': '+e.message);console.log(errors.at(-1))}
    finally{await browser?.close()}
  }
  assert.deepEqual(errors,[]);
}finally{await mf.dispose()}
