// Real-browser checks for translated locales: language switching (path+query+hash),
// localized search, and layout overflow across desktop/mobile widths.
// Usage: PLAYWRIGHT_PATH=<playwright-core dir> PLAYWRIGHT_EXECUTABLE_PATH=<chromium exe> node tools/i18n-browser-check.mjs [locales...]
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { once } from 'node:events';
import { strict as assert } from 'node:assert';
import { server } from './serve.mjs';
import { readSite } from './lib/site.mjs';
import { registry } from './lib/locales.mjs';
import { repoRoot, readJson } from './lib/paths.mjs';

const root = repoRoot();
const pwPath = process.env.PLAYWRIGHT_PATH || path.join(root, '.i18n/pw/node_modules/playwright-core');
const { chromium } = createRequire(import.meta.url)(pwPath);
const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const locales = args.length ? args : Object.keys(registry.languages);
const site = readSite();
const generatedNames = readJson(path.join(root, 'content/generated/names.json')).entries;
const app = server().listen(0, '127.0.0.1');
await once(app, 'listening');
const origin = 'http://127.0.0.1:' + app.address().port;
const base = origin + site.base;
const prefixOf = code => code === registry.default ? '' : code + '/';
const errors = [];
const report = { generatedAt: new Date().toISOString(), origin, locales: {} };
let browser;

async function interactions(page, code) {
  const prefix = prefixOf(code);
  const names = code === 'zh-CN' ? generatedNames : readJson(path.join(root, 'content/locales', code, 'names.json'));
  // 1. Switching from English to the target locale keeps path, query string and hash.
  for (const p of ['docs.html?localecheck=1#安装与检查', 'machines/bio-crusher.html#extended_bio_crusher', 'config.html#common-content-showFumoDolls']) {
    await page.goto(base + p);
    assert.equal(await page.getAttribute('html', 'lang'), 'en');
    const file = p.split(/[?#]/)[0];
    await page.selectOption('#locale', site.base + prefix + file);
    await page.waitForURL(new URL(base + prefix + p).href);
    assert.equal(await page.getAttribute('html', 'lang'), code);
    assert(await page.evaluate(() => !!document.getElementById(decodeURIComponent(location.hash.slice(1)))), code + ' hash target missing after switching on ' + p);
    assert.equal(await page.getAttribute('html', 'data-pages'), site.base + prefix);
    // Switch back to English: same page/query/hash must survive the reverse direction too.
    await page.selectOption('#locale', site.base + file);
    await page.waitForURL(new URL(base + p).href);
    assert.equal(await page.getAttribute('html', 'lang'), 'en');
  }
  // 2. Independent localized search index: localized item name resolves to that item.
  await page.goto(base + prefix + 'docs.html');
  await page.locator('header [data-search]').click();
  await page.waitForSelector('dialog[open]');
  const unique = ['player_clone_module', 'eclipsealloy_wrench', 'life_fluid_source'].map(id => names[id]);
  for (const q of unique) {
    await page.fill('dialog input', q);
    await page.waitForSelector('#hit-0');
    const hits = await page.locator('#results a').evaluateAll(as => as.map(a => a.getAttribute('href')));
    assert(hits[0].includes('#player_clone_module') || hits[0].includes('#eclipsealloy_wrench') || hits[0].includes('#life_fluid_source'), code + ' localized search failed for ' + q + ': ' + hits[0]);
  }
  await page.fill('dialog input', names.player_clone_module);
  await page.waitForSelector('#hit-0[href$="#player_clone_module"]');
  await page.fill('dialog input', 'jdte:player_clone_module');
  await page.waitForSelector('#hit-0[href$="#player_clone_module"]');
  await page.fill('dialog input', 'life_fluid_flowing');
  await page.waitForSelector('#hit-0[href$="#life_fluid_source"]');
  await page.keyboard.press('Escape');
  // 3. Fetch this locale's own index in the page and verify localized names are served.
  const idx = await page.evaluate(async pages => (await (await fetch(pages + 'assets/search-index.json')).json()).filter(e => e.id).map(e => [e.id, e.name]), site.base + prefix);
  assert.equal(idx.length, Object.keys(site.items).length);
  const map = new Map(idx);
  for (const id of ['player_clone_module', 'eclipsealloy_wrench', 'greenhouse']) assert.equal(map.get(id), names[id], code + ' search index name not localized: ' + id);
  // 4. Theme labels and localized UI messages come from this locale.
  const words = JSON.parse(await page.getAttribute('html', 'data-messages'));
  assert.equal(words.length, 10);
  assert(words[0] !== '切换至浅色主题' || code === 'zh-CN');
  return { namesChecked: unique, indexItems: idx.length };
}

async function auditFile(page, rel) {
  const local = [];
  await page.goto(base + rel + '.html');
  for (const width of [1920, 1440, 1024, 900, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 880 });
    const issue = await page.evaluate(async () => {
      await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
      const initiallyBad = [...document.images].filter(img => !img.naturalWidth);
      const bad = [];
      for (const img of initiallyBad) {
        const src = img.getAttribute('src');
        const ok = await new Promise(resolve => { const probe = new Image(); probe.onload = () => resolve(probe.naturalWidth > 0); probe.onerror = () => resolve(false); probe.src = src + (src.includes('?') ? '&' : '?') + 'audit-retry=' + Date.now(); });
        if (!ok) bad.push(src);
      }
      const overflow = document.documentElement.scrollWidth - innerWidth;
      const raw = document.querySelector('main').innerText.match(/\*\*|<RecipeFor|<ItemImage|::: (?:tip|warning|danger)|\{\{[\w.]+\}\}|\bundefined\b/);
      const clipped = [];
      const main = document.querySelector('main');
      for (const el of main.querySelectorAll('*')) {
        if (!(el instanceof HTMLElement)) continue;
        if (el.closest('.scroll')) continue;
        let scroller = el.parentElement, insideScroller = false;
        while (scroller && scroller !== document.body) { const ox = getComputedStyle(scroller).overflowX; if (ox === 'auto' || ox === 'scroll') { insideScroller = true; break; } scroller = scroller.parentElement; }
        if (insideScroller) continue;
        const style = getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden') continue;
        if (!el.getClientRects().length) continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        const tag = el.tagName.toLowerCase();
        if (['script', 'style', 'svg', 'path', 'img', 'button'].includes(tag)) continue;
        // Only report leaf-ish text carriers to avoid duplicate ancestor boxes.
        if (r.right > innerWidth + 1 || r.left < -1) {
          if (el.children.length === 0 || tag === 'a' || tag === 'code') clipped.push({ tag, cls: String(el.className || '').slice(0, 36), left: Math.round(r.left), right: Math.round(r.right), text: (el.textContent || '').trim().slice(0, 60) });
        }
      }
      if (bad.length || overflow > 1 || raw) return { bad, overflow, raw: raw ? raw[0] : undefined, clipped: clipped.slice(0, 6) };
      if (clipped.length) return { bad: [], overflow, raw: undefined, clipped: clipped.slice(0, 6) };
      return null;
    });
    if (issue) local.push({ file: rel, width, ...issue });
  }
  return local;
}

try {
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH || undefined, headless: true });
  const ctx = await browser.newContext({ colorScheme: 'light', viewport: { width: 1440, height: 900 } });
  ctx.on('page', page => { page.setDefaultTimeout(Number(process.env.BROWSER_TIMEOUT || 15000)); page.on('pageerror', err => errors.push(String(err))); });
  const slugs = [...Object.keys(site.titles), ...site.details.map(p => p.slug)];
  for (const code of locales) {
    assert(registry.languages[code], 'unregistered locale ' + code);
    const prefix = prefixOf(code);
    const page = await ctx.newPage();
    const inter = await interactions(page, code);
    await page.goto(base+prefix+'docs.html');
    await page.keyboard.press('Control+k');
    for(const name of [generatedNames.player_clone_module,readJson(path.join(root,'content/locales/en/names.json')).player_clone_module.toUpperCase().replaceAll(' ','  ')]){
      await page.fill('dialog input',name);
      await page.waitForSelector('#hit-0[href$="#player_clone_module"]');
      assert((await page.getAttribute('#hit-0','href')).startsWith(site.base+prefix));
    }
    await page.keyboard.press('Escape');
    await page.click('.theme');
    await page.screenshot({animations:'disabled',path:path.join(process.env.TEMP,'jdte-'+code+'.png')});
    await page.click('.theme');
    await page.setViewportSize({width:320,height:800});
    await page.click('header [data-search]');
    await page.fill('dialog input','zzzzzzzzzzzzzz');
    await page.waitForFunction(()=>document.querySelector('#search-status').innerText.includes(JSON.parse(document.documentElement.dataset.messages)[3]));
    await page.keyboard.press('Escape');
    await page.click('.hamburger');
    await page.waitForSelector('.sidebar');
    const missing=await page.goto(base+prefix+'nonexistent.html');
    assert.equal(missing.status(),404);
    assert.equal(await page.getAttribute('html','lang'),code);
    await page.close();
    console.log(code+' interaction pass');
    const files = slugs.map(slug => prefix + slug);
    const found = [];
    await Promise.all(Array.from({ length: 2 }, async (_, i) => {
      const p = await ctx.newPage();
      for (const f of files.filter((_, n) => n % 2 === i)) found.push(...await auditFile(p, f));
      await p.close();
    }));
    report.locales[code] = { interactions: inter, pages: files.length, widths: [1920, 1440, 1024, 900, 768, 390, 320], layoutIssues: found };
    fs.writeFileSync(path.join(process.env.TEMP,'layout-'+code+'.json'),JSON.stringify(report.locales[code],null,2));
    if (found.length) errors.push(code + ': ' + found.length + ' layout issues');
    console.log(code + ': interactions/search OK; ' + files.length + ' pages x 7 widths, layout issues ' + found.length);
    for (const f of found.slice(0, 8)) console.log('   ', JSON.stringify(f).slice(0, 300));
  }
  fs.mkdirSync(path.join(root, '.i18n/layout'), { recursive: true });
  fs.writeFileSync(path.join(root, '.i18n/layout/report-' + locales.join('_') + '.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');
  assert.deepEqual(errors, []);
  console.log('locale browser checks passed for ' + locales.join(', '));
} finally {
  await browser?.close();
  app.close();
}