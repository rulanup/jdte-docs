// Verify download controls on the built site. Optional Playwright dependency only.
import {createRequire} from 'node:module';
import {once} from 'node:events';
import {strict as assert} from 'node:assert';
import {server} from './serve.mjs';
import {registry} from './lib/locales.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {repoRoot,readSiteConfig} from './lib/paths.mjs';
import {downloadLinks} from './lib/downloads.mjs';

const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright');
const production=process.argv.includes('--production');
const site=readSiteConfig(), links=downloadLinks(site);
const app=server(production).listen(0,'127.0.0.1');
await once(app,'listening');
const base='http://127.0.0.1:'+app.address().port+(production?'/':site.basePath);
const widths=[1440,1351,1151,1100,1024,1001,900,768,720,560,390,360,320];
const errors=[];
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH});
try {
  const page=await browser.newPage({locale:'en-US',reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(new URL(r.url()).origin!==new URL(base).origin)errors.push(new URL(r.url()).origin)});
  for(const lang of Object.keys(registry.languages)){
    for(const slug of ['index','changelog']){
      const url=base+(lang===registry.default?'':lang+'/')+slug+'.html';
      // Use the exact static document, independent of any locally injected browser scripts.
      const file=path.join(repoRoot(),production?'.i18n/production':'',url.slice(base.length));
      await page.route(url,route=>route.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync(file)}),{times:1});
      await page.goto(url);
      assert.equal(await page.getAttribute('html','lang'),lang);
      assert.equal(await page.getAttribute('header .cf-nav','href'),site.downloads.curseforge);
      assert.equal(await page.getAttribute('footer .cf-nav','href'),site.downloads.curseforge);
      if(slug==='index'){
        const cta=page.locator('.cf-download');
        assert.equal(await cta.getAttribute('href'),links.curseforge);
        assert.equal(await page.getAttribute('.backup-download a','href'),links.github);
        assert.match(await cta.innerText(),/CurseForge/);
        await cta.focus();
        assert(await cta.evaluate(el=>document.activeElement===el));
      }
      for(const theme of ['light','dark']){
        await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
        for(const width of widths){
          await page.setViewportSize({width,height:840});
          const issues=await page.evaluate(()=>{
            const issues=[],rect=e=>e.getBoundingClientRect();
            if(document.documentElement.scrollWidth>innerWidth+1)issues.push('page overflow');
            const header=[...document.querySelectorAll('.bar>*')].filter(e=>rect(e).width);
            for(const [i,el] of header.entries()){
              if(i&&rect(header[i-1]).right>rect(el).left+1)issues.push('header overlap');
              if(rect(el).right>innerWidth+1)issues.push(el.className+' outside');
            }
            for(const el of document.querySelectorAll('.cf-nav,.buttons a,.backup-download a,.release-links a')){
              const r=rect(el);
              if(!r.width||r.x<0||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+2)issues.push(el.textContent.trim()+' clipped');
              const icon=el.querySelector('.cf-mark');
              if(icon&&Math.abs((rect(icon).top+rect(icon).bottom-r.top-r.bottom)/2)>2)issues.push('icon offset');
              if(el.matches('.buttons a')&&r.height<43)issues.push('small action');
            }
            return [...new Set(issues)];
          });
          if(issues.length)errors.push({lang,slug,width,theme,issues});
        }
      }
    }
    console.log(lang,'checked, cumulative issues:',errors.length);
  }
  console.log(JSON.stringify(errors.slice(0,12)));
  assert.equal(errors.length,0);
}finally{await browser.close();app.close()}
