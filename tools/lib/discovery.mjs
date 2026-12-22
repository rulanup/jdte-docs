export function matchLanguage(ids, preferences) {
  for (const tag of preferences) {
    let locale;
    try { locale=new Intl.Locale(tag); } catch { continue; }
    const candidates=ids.filter(id=>id.split('-')[0]===locale.language);
    if (!candidates.length) continue;
    const script=locale.maximize().script;
    return candidates.find(id=>id===locale.baseName)
      || candidates.find(id=>new Intl.Locale(id).maximize().script===script)
      || candidates[0];
  }
  return ids[0];
}

export const domain='https://jdte.xingyea.xyz/';
export const url=file=>domain+file.replace(/index\.html$/,'').replace(/\.html$/,'');
export function discover(html,file,code,root,languages,primary){
  const ids=[primary,...Object.keys(languages).filter(id=>id!==primary)];
  const prefix=id=>id===primary?'':id+'/';
  const legacy=html.match(/<link rel="canonical" href="([^"]+)">/);
  const dest=legacy?legacy[1].slice((root+prefix(code)).length).split('#')[0]:file;
  const link=id=>url(prefix(id)+dest);
  const canonical=link(code);
  let head='<meta charset="utf-8">';
  if(file==='index.html' && code===primary){
    head+='<script>(()=>{const ids='+JSON.stringify(ids)+';if(typeof location.search==="string"&&location.search.includes("jdte-lang=")&&new URLSearchParams(location.search).get("jdte-lang")===ids[0])return;let saved;try{saved=localStorage.getItem("jdte.locale")}catch{}const id=ids.includes(saved)?saved:('+matchLanguage+') (ids,[...(navigator.languages||[]),navigator.language]);if(id!==ids[0] && location.pathname.endsWith("/"))location.replace('+JSON.stringify(root)+'+id+"/"+location.search+location.hash)})()</script>';
  }
  if(!legacy)head+='<script>window.jdteMatch='+matchLanguage+'</script>';
  if(legacy){
    html=html.replace(legacy[0],'');
    head+='<script>{const target=new URL('+JSON.stringify(legacy[1])+',location.href);target.search=location.search;if(location.hash)target.hash=location.hash;location.replace(target.href)}</script>';
  }
  if(legacy||file==='404.html') head+='<meta name="robots" content="noindex">';
  const title=html.match(/<title>(.*?)<\/title>/)[1].replaceAll('"','&quot;');
  const description=html.match(/name="description" content="([^"]*)"/)?.[1]||title;
  head+='<link rel="canonical" href="'+canonical+'">';
  for(const id of [...ids,'x-default']) head+='<link rel="alternate" hreflang="'+id+'" href="'+link(id==='x-default'?primary:id)+'">';
  for(const [key,value] of Object.entries({title,description,url:canonical,type:'website',locale:new Intl.Locale(code).maximize().region?code.split('-')[0]+'_'+new Intl.Locale(code).maximize().region:code}))
    head+='<meta property="og:'+key+'" content="'+value+'">';
  return html.replace('<meta charset="utf-8">','').replace('<head>',()=>'<head>'+head);
}
