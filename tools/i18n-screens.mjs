import {createRequire} from 'node:module';
import {once} from 'node:events';
import assert from 'node:assert/strict';
import path from 'node:path';
import {registry} from './lib/locales.mjs';
import {readSiteConfig,repoRoot} from './lib/paths.mjs';
import {server} from './serve.mjs';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||repoRoot()+'/.i18n/pw/node_modules/playwright-core');
const app=server().listen(0,'127.0.0.1');
await once(app,'listening');
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH});
try{
  const page=await browser.newPage({colorScheme:'dark',viewport:{width:1440,height:900}});
  for(const id of Object.keys(registry.languages)){
    await page.goto('http://127.0.0.1:'+app.address().port+readSiteConfig().basePath+(id===registry.default?'':id+'/')+'docs.html');
    await page.screenshot({animations:'disabled',path:path.join(process.env.TEMP,'jdte-'+id+'.png')});
    for(const width of [1920,1440,1024,768,390,320]){
      await page.setViewportSize({width,height:900});
      if(await page.locator('.hamburger').isVisible())await page.click('.hamburger');
      const bad=await page.locator('.sidebar summary small').evaluateAll(nodes=>nodes.filter(n=>{
        const range=document.createRange();range.selectNodeContents(n);
        return range.getClientRects().length!==1||n.parentNode.scrollWidth>n.parentNode.clientWidth+1;
      }).map(n=>n.parentNode.textContent));
      assert.deepEqual(bad,[],id+' '+width+' '+bad);
      await page.keyboard.press('Escape');
    }
    await page.setViewportSize({width:1440,height:900});
    console.log(id,'sidebar pass');
  }
}finally{await browser.close();app.close();}
