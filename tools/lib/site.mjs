import { downloadLinks } from './downloads.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { repoRoot, readJson, readSiteConfig, generatedDir } from './paths.mjs';
import { markdown } from './markdown.mjs';

const content = file => fs.readFileSync(path.join(repoRoot(),'content',file),'utf8').replaceAll('\r\n','\n');
const snapshot = key => readJson(path.join(generatedDir(),key+'.json'));
export const categories = {
  goo: ['rockmarrow_goo','培育矿物、铺设物流网络，改造地形与建筑。'],
  fluids: ['life_fluid_source','查找生命流体、凝胶流体和燃液的制法与用途。'],
  upgrades: ['capacity_upgrade','扩充储量、提高速度，或把产物送入 ME 网络。'],
  time: ['advanced_time_accelerator','加速方块和生物，调控昼夜与天气。'],
  machines: ['large_greenhouse','生产作物、矿石、流体和战利品。'],
  extended: ['extended_bio_crusher','对比机型与升级方式，解锁更多槽位。'],
  logistics: ['advanced_energy_transmitter','传输资源、分配能量，搬迁整座工厂。'],
  items: ['eclipsealloy_wrench','查找随身工具、分身模块和特殊材料。'],
};

export const legacy = {
  'advanced-potion-brewer':'advanced_potion_brewer', 'advanced-time-accelerator':'advanced_time_accelerator',
  'basic-time-accelerator':'basic_time_accelerator', 'extended-time-accelerator':'extended_time_accelerator',
  'boss-essences':'wither_essence', 'eclipsealloy-wrench':'eclipsealloy_wrench',
  'extended-block-breaker':'extended_block_breaker', 'extended-clicker':'extended_clicker', 'extended-machines':'extended_clicker',
  'item-sender':'basic_item_sender', 'item-receiver':'basic_item_receiver', 'fluid-sender':'basic_fluid_sender', 'fluid-receiver':'basic_fluid_receiver',
  ...Object.fromEntries(['capacity','creative','filter','fluid-storage','fluid','generator','looting','overclock','range','sharpness','underclock']
    .map(key => [key+'-upgrade',key.replaceAll('-','_')+'_upgrade'])),
};

export function readSite(site = readSiteConfig()) {
  const {basePath:base, categories:groups} = site;
  if (!/^\/(?:[\w-]+\/)*$/.test(base)) throw Error('无效 basePath');
  const meta = snapshot('meta'), names = snapshot('names'), recipes = snapshot('recipes'), config = snapshot('config'), icons = snapshot('icons');
  if (site.version !== meta.modVersion) throw Error('版本不一致');
  const items = parse(content('entries.yaml'));
  const materials = parse(content('materials.yaml'));
  const facts = snapshot('facts');
  const expand = str=>str.replace(/\{\{([\w.]+)\}\}/g,(_,key)=>{
    if (!Object.hasOwn(facts,key)) throw Error('未知机器参数 '+key);
    return facts[key].toLocaleString('en-US');
  });
  const keys = Object.keys(items);
  if (keys.length !== Object.keys(names.entries).length) throw Error('条目数与快照不符');
  const pages = new Map();
  for (const id of keys) {
    const entry = items[id];
    if (!names.entries[id] || !groups[entry.category] || !entry.summary || !icons[id]?.shape
        || (entry.name && entry.name !== names.entries[id])) throw Error('条目信息不符 '+id);
    Object.assign(entry, {id,name:names.entries[id],kind:names.kinds[id],icon:'assets/icons/'+id+'.png'});
    entry.url = entry.page+'.html#'+id;
    if (entry.kind==='fluid') {
      const baseId = id.replace(/_source$/, '');
      const bucket = baseId+'_bucket';
      if (entry.category!=='fluids' || !items[bucket]) throw Error('流体缺少分类或对应的桶 '+id);
      entry.bucket = bucket;
      items[bucket].fluid = id;
      entry.keywords = baseId+'_flowing '+baseId+'_block';
    }
    if (!entry.page.includes('/')) {
      if (entry.page !== entry.category) throw Error('未知分类页 '+id);
      continue;
    }
    if (!pages.has(entry.page)) {
      const raw = content('pages/'+entry.page+'.md');
      const match = /^---\n([\s\S]*?)\n---\n([\s\S]+)$/.exec(raw);
      if (!match) throw Error('页面缺少元数据 '+entry.page);
      const head = parse(match[1]);
      if (head.stats) head.stats = head.stats.map(expand);
      const category = entry.page.split('/')[0];
      const body = markdown(expand(match[2]),base);
      if (!groups[category] || !head.title || !head.summary || !body.html.trim()) throw Error('页面内容不完整 '+entry.page);
      pages.set(entry.page,{...head,...body,slug:entry.page,category});
    }
    if (!pages.get(entry.page).entries.includes(id)) throw Error('页面缺少条目 '+id);
  }
  const details = [...pages.values()];
  const contentFiles = fs.readdirSync(path.join(repoRoot(),'content/pages'),{recursive:true})
    .map(f=>f.replaceAll('\\','/')).filter(f=>f.includes('/')&&f.endsWith('.md'));
  for (const file of contentFiles) if (!pages.has(file.slice(0,-3))) throw Error('未登记详情页 '+file);
  for (const p of details) {
    for (const id of p.entries) if (items[id]?.page !== p.slug) throw Error(p.slug+' 归属错误 '+id);
    for (const key of p.config||[]) if (!config.sections.some(s=>s.id===key)) throw Error('未找到配置 '+key);
  }
  for (const s of config.sections) if (!details.some(p=>p.config?.includes(s.id))) throw Error('未关联配置 '+s.id);
  const releases = parse(content('releases.yaml'));
  if (releases[0][0] !== site.version) throw Error('缺少最新版本说明');
  const intro = {};
  for (const key of ['docs','config','ruins','kubejs',...Object.keys(groups)]) intro[key] = markdown(content('pages/'+key+'.md'),base,[],downloadLinks(site));
  const list = Object.values(items);
  const byCategory = Object.groupBy(list,e=>e.category);
  const titles = {index:'首页',docs:'入门指南',ruins:'凝胶工程遗城',kubejs:'KubeJS 配方',...groups,config:'配置参考',changelog:'更新日志','404':'未找到页面'};
  const search = [
    ...list.map(e=>({id:e.id,name:e.name,category:groups[e.category],summary:e.summary,page:e.url,icon:e.icon,keywords:e.keywords})),
    ...Object.entries(titles).filter(([key])=>key!=='404').map(([key,name])=>({name,page:key+'.html',category:'文档'})),
    ...details.filter(p=>!p.entries.some(id=>items[id].name===p.title)).map(p=>({name:p.title,page:p.slug+'.html',category:groups[p.category],icon:items[p.entries[0]].icon})),
    ...config.sections.flatMap(s=>{
      const category='配置 · '+config.files[s.scope].scope;
      const page='config.html#'+s.id.replace('/','-');
      return [{name:s.title,category,page,keywords:'jdte.'+s.key},...s.options.map(o=>({
        name:o.name,category,key:o.key,page:page+'-'+o.key,keywords:'jdte.'+s.key+'.'+o.key,
      }))];
    }),
  ];
  const versionLabel = 'v'+site.version+(site.preview?' · 未发布':'');
  return {site,versionLabel,base,groups,meta,items,recipes,config,materials,details,byCategory,releases,intro,titles,search};
}
