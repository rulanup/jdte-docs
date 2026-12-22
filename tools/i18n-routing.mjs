import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {once} from 'node:events';
import {server} from './serve.mjs';
import {readSite,legacy} from './lib/site.mjs';
import {registry} from './lib/locales.mjs';
import {repoRoot} from './lib/paths.mjs';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||repoRoot()+'/.i18n/pw/node_modules/playwright-core');
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH});
const site=readSite();
try{
  for(const production of [false,true]){
    const app=server(production).listen(0,'127.0.0.1');
    await once(app,'listening');
    try{
      const base='http://127.0.0.1:'+app.address().port+(production?'/':site.base);
      if(!process.argv.includes('--legacy-only')){
      const ctx=await browser.newContext({locale:'zh-HK',permissions:['clipboard-read','clipboard-write']});
      const page=await ctx.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
      const lang=async id=>{await page.waitForSelector('html[lang="'+id+'"]');assert.deepEqual(errors,[])};
      const start=Date.now();
      await page.goto(base+'?ref=1#top');
      await lang('zh-TW');
      assert.equal(page.url(),base+'zh-TW/?ref=1#top');
      console.log(base,Date.now()-start,await page.evaluate(()=>({heap:performance.memory?.usedJSHeapSize,requests:performance.getEntriesByType('resource').length,history:history.length})));
      await page.selectOption('#locale',{label:'English'});
      await lang('en');
      await page.goto(base);
      await lang('en');
      await page.goto(base+'ja/config.html?q=1#common-content-showFumoDolls');
      await lang('ja');
      await page.selectOption('#locale','auto');
      await lang('zh-TW');
      assert(page.url().endsWith('zh-TW/config.html?q=1#common-content-showFumoDolls'));
      await page.reload();await lang('zh-TW');
      await page.goBack();await lang('ja');
      await page.goForward();await lang('zh-TW');
      await page.goto(base+'docs.html');
      await lang('en');
      assert.equal(await page.evaluate(()=>localStorage.getItem('jdte.locale')),null);
      await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('disabled')}}));
      await page.goto(base);
      await lang('zh-TW');
      await page.selectOption('#locale',{label:'English'});await lang('en');
      await ctx.close();
      const nojs=await browser.newContext({javaScriptEnabled:false,locale:'de'});
      const plain=await nojs.newPage();
      await plain.goto(base);
      assert.equal(await plain.locator('html').getAttribute('lang'),'en');
      assert.equal(await plain.locator('noscript a').count(),Object.keys(registry.languages).length);
      await plain.locator('noscript a[lang=ja]').click();
      await plain.waitForSelector('html[lang=ja]');
      await nojs.close();
      console.log('language negotiation passed',base);
      }
      if(production){

        const old=await browser.newPage();
        old.setDefaultTimeout(60000);
        await old.route('**/*',route=>route.request().isNavigationRequest()?route.continue():route.abort());
        for(const code of Object.keys(registry.languages)){
          const prefix=code===registry.default?'':code+'/';
          for(const [slug,id] of Object.entries(legacy)){
            const expected=new URL(base+prefix+site.items[id].url);
            expected.search='?legacy=1';
            await old.goto(base+prefix+'machines/'+slug+'.html?legacy=1',{waitUntil:'commit'});
            await old.waitForURL(expected.href,{waitUntil:'domcontentloaded'});
            assert.equal(await old.locator('html').getAttribute('lang'),code);
          }
          console.log(code,Object.keys(legacy).length,'legacy routes passed');
        }
        await old.close();
      }
    } finally {app.close();}
  }
}finally{await browser.close();}
