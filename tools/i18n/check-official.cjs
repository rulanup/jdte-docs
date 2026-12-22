// Read-only JDTE 1.0.0.0 comparison. Run review.mjs first to refresh the Chinese material map.
const fs=require('fs'),path=require('path'),{unzipSync}=require(path.join(process.env.JDTE_CHECK_MODULES,'fflate'));
const cache=path.join(process.env.GRADLE_USER_HOME,'caches')+'/',modules=cache+'modules-2/files-2.1/',mc=cache+'neoformruntime/',json=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''));
const langs={en:'en_us','zh-CN':'zh_cn','zh-TW':'zh_tw',ja:'ja_jp',ko:'ko_kr',de:'de_de',es:'es_es',fr:'fr_fr','pt-BR':'pt_br',ru:'ru_ru'};
const assetId=json(mc+"artifacts/minecraft_1.21.1_version_manifest.json").assetIndex.id;
const index=json(mc+"assets/indexes/"+assetId+".json").objects, db={},mods={'just-dire-things-1002348':7463040,'just-dyna-things-1189855':7851999,'mystical-agriculture-246640':8344249,'mekanism-268560':7904058,'applied-flux-965012':7429565,'draconic-evolution-223565':7584459,'productivebees-377897':8022994,'apotheosis-313970':8182695};
let files=[mc+'artifacts/minecraft_1.21.1_client.jar'];
for(const [m,v] of Object.entries({...mods,ae2:'19.2.17'})){
 const root=modules+(m==='ae2'?'org.appliedenergistics/appliedenergistics2':'curse.maven/'+m)+'/'+v;
 if(!fs.existsSync(root))throw Error('Missing dependency '+root);
 files.push(...fs.readdirSync(root,{recursive:true}).filter(s=>s.endsWith('.jar')&&!s.includes('sources')).map(s=>path.join(root,s)));
}
for(const f of files){
 const zip=unzipSync(fs.readFileSync(f),{filter:e=>/^assets\/[^/]+\/lang\/[^/]+\.json$/.test(e.name)});
 for(const [k,data] of Object.entries(zip)){
 const [,mod,,file]=k.split('/'),lang=file.slice(0,-5);
 if(Object.values(langs).includes(lang))try{(db[mod]??={})[lang]=JSON.parse(Buffer.from(data).toString().replace(/^\uFEFF/,''))}catch{console.log('bad',k)}
 }
}
for(const lang of Object.values(langs)){
 const hash=index['minecraft/lang/'+lang+'.json']?.hash;if(hash)db.minecraft[lang]=json(mc+'assets/objects/'+hash.slice(0,2)+'/'+hash);
}
const report={};for(const [id,lang] of Object.entries(langs)){
 const pack=json((id==='zh-CN'?'.i18n/audit-current/source':'content/locales/'+id)+'/materials.json');
 const miss=[],diff=[];let checked=0;
 for(const [k,v] of Object.entries(pack)){
 const [mod,item]=k.split(':');const terms=db[mod]?.[lang];const key=['item','block','fluid'].map(s=>s+'.'+mod+'.'+item).find(key=>terms?.[key]);
 if(!key){miss.push(k);continue}checked++;if(v!==terms[key])diff.push([k,v,terms[key]]);
 }
 console.log(id,checked,diff.length);if(diff.length||!checked){console.error(diff);process.exitCode=1;}report[id]={checked,diff,miss}
}
for(const [mod,d] of Object.entries(db))console.log(mod,Object.keys(d).join(','));
fs.writeFileSync('.i18n/audit-current/material-coverage.json',JSON.stringify(report,null,2)+'\n');
