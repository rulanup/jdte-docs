import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { strict as assert } from 'node:assert';
import { repoRoot } from './lib/paths.mjs';
import { readPngSize } from './lib/png.mjs';
import { readSite } from './lib/site.mjs';
import { renderSite } from './lib/layout.mjs';

export function validate(site,output) {
  const root = repoRoot(), anchors = new Map(), links = new Map(), files = new Set();
  function check(href,from) {
    if (href.startsWith('https://')) return;
    assert(href.startsWith('#')||href.startsWith(site.base),from+' 路径缺少站点前缀 '+href);
    const [name,fragment] = href.split('#');
    const dest = name?name.slice(site.base.length):from;
    if (dest==='') return;
    assert(!dest.includes('..')&&!dest.includes('\\\\'), '非法路径 '+dest);
    if (fragment) assert(anchors.get(dest)?.has(decodeURIComponent(fragment)),from+' 锚点不存在 '+href);
    if (files.has(dest)) return;
    if (dest.endsWith('.html')) assert(anchors.has(dest),from+' 未生成 '+dest);
    else if (!output.has(dest)) {
      const file = path.join(root,dest);
      assert(fs.existsSync(file)&&fs.statSync(file).size,from+' 缺少资源 '+dest);
      if (dest.startsWith('assets/icons/') || dest.startsWith('assets/materials/')) {
        const {width,height} = readPngSize(fs.readFileSync(file));
        assert(width===height && width>0,'图标尺寸无效 '+dest);
      }
    }
    files.add(dest);
  }
  for (const [file,html] of output) {
    if (!file.endsWith('.html')) continue;
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(ids).size,ids.length,'锚点重复 '+file+' '+ids.filter((x,i)=>ids.indexOf(x)!==i));
    anchors.set(file,new Set(ids));
    if (!html.includes('http-equiv="refresh"')) {
      assert(html.includes('v'+site.site.version) && html.includes('id="main"'),file+' 缺少版本或正文');
      assert(!/undefined|<RecipeFor|<ItemImage|<BlockImage|fonts\.googleapis|\{\{[\w.]+\}\}/.test(html),file+' 模板未完整渲染');
      if (file!=='index.html') assert.equal((html.match(/ data-entry="/g)||[]).length,Object.keys(site.items).length,file+' 侧栏不完整');
    }
    for (const [,url] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) links.set(url.startsWith('#')?file+url:url,[url,file]);
  }
  assert(output.get('404.html').includes('<base href="'+site.base+'">'));
  for (const [url,file] of links.values()) check(url,file);
  const search = JSON.parse(output.get('assets/search-index.json'));
  const indexed = search.filter(e=>e.id).map(e=>e.id);
  assert.deepEqual(indexed.sort(), Object.keys(site.items).sort(),'搜索遗漏或重复');
  for (const hit of search) check(site.base+hit.page,'搜索索引');
  for (const e of Object.values(site.items)) {
    assert(anchors.get(e.category+'.html').has(e.id),'分类缺少 '+e.id);
    check(site.base+e.icon,e.id);
  }
  for (const s of site.config.sections) {
    const html = output.get('config.html');
    const id = s.id.replace('/','-');
    const table = html.split('id="'+id+'"')[1]?.split('</details>')[0];
    assert(table,'配置节缺失 '+id);
    for (const o of s.options) {
      assert(o.name && o.default!=null && table.includes('data-option="'+o.key+'"'),'配置项缺少 '+o.key);
    }
    for (const p of site.details.filter(p=>p.config?.includes(s.id))) assert(anchors.get(p.slug+'.html').has(id),p.slug+' 缺少 '+id);
  }
  for (const key of site.config.staleLangKeys) assert(!output.get('config.html').includes('data-option="'+key.split('.')[1]+'"'));
  for (const [id,rs] of Object.entries(site.recipes.byResult)) {
    const p=site.items[id].page;
    assert(output.get(p+'.html')?.includes('class="workbench"') && rs.length,'配方遗漏 '+id);
  }
  for (const dir of Object.keys(site.groups)) {
    const folder = path.join(root,dir);
    if (fs.existsSync(folder)) for (const f of fs.readdirSync(folder).filter(f=>f.endsWith('.html')))
      assert(output.has(dir+'/'+f),'未登记旧页面 '+dir+'/'+f);
  }
  console.log(anchors.size+' 个 HTML，'+links.size+' 条不同链接，'+files.size+' 个目标通过检查');
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const site=readSite();
  const expected=renderSite(site);
  for (const [file,source] of expected) {
    const actual=fs.readFileSync(path.join(repoRoot(),file),'utf8').replaceAll('\r\n','\n');
    assert(actual===source,'请重新构建 '+file);
  }
  validate(site,expected);
}
