(() => {
  'use strict';
  const $ = (q,el=document)=>el.querySelector(q);
  const $$ = (q,el=document)=>[...el.querySelectorAll(q)];
  const root = document.documentElement, base=root.dataset.base;
  const pages=root.dataset.pages, words=JSON.parse(root.dataset.messages);
  const selector=$('#locale');
  selector.onchange=()=>{
    const options=[...selector.options].slice(0,-1);
    const ids=$$('link[hreflang]').map(link=>link.hreflang).filter(id=>id!=='x-default');
    const auto=selector.value==='auto';
    const id=auto?window.jdteMatch(ids,[...(navigator.languages||[]),navigator.language]):ids[selector.selectedIndex];
    let stored=true;
    try {
      if(auto)localStorage.removeItem('jdte.locale');
      else localStorage.setItem('jdte.locale',id);
    }catch{stored=false;}
    const target=options[ids.indexOf(id)].value;
    selector.value=options[ids.indexOf(root.lang)].value;
    const next=new URL(target,location.href);
    next.search=location.search;next.hash=location.hash;
    if(next.searchParams.has('jdte-lang'))next.searchParams.delete('jdte-lang');
    if(!auto&&!stored&&id===ids[0]&&target===base+'index.html')next.searchParams.set('jdte-lang',id);
    location.assign(next.href);
  };
  const theme=$('.theme'), menu=$('.hamburger'), sidebar=$('.sidebar');
  const dialog=$('dialog'), input=$('input',dialog), results=$('#results');
  const folded = text=>text.toLowerCase().replace(/[\s_-]/g,'');

  function themeLabel() {
    theme.title = theme.ariaLabel = root.dataset.theme==='dark'?words[0]:words[1];
  }
  themeLabel();
  theme.onclick=()=>{
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
    try { localStorage.setItem('jdte.theme',root.dataset.theme); } catch {}
    themeLabel();
  };
  function drawer(open) {
    if (!menu) return;
    document.body.classList.toggle('drawer',open);
    menu.setAttribute('aria-expanded',String(open));
    sidebar.inert=compact.matches&&!open;
    for(const el of document.querySelectorAll('header,main,.toc,.skip'))el.inert=open;
    if (open) {
      const close=$('[data-close]',sidebar);
      close.focus({preventScroll:true});
      // Firefox may still consider the drawer hidden on its first frame.
      if(document.activeElement!==close)requestAnimationFrame(()=>{
        if(document.body.classList.contains('drawer')&&!sidebar.contains(document.activeElement))
          close.focus({preventScroll:true});
      });
    }
  }
  menu?.addEventListener('click',()=>drawer(!document.body.classList.contains('drawer')));
  $$('[data-close]').forEach(btn=>btn.onclick=()=>{drawer(false);menu.focus();});
  sidebar?.addEventListener('click',evt=>{if (evt.target.closest('a')) drawer(false);});
  const compact=matchMedia('(max-width:899px)');
  compact.addEventListener('change',()=>{if(!compact.matches||!document.body.classList.contains('drawer'))drawer(false);});
  drawer(false);
  document.addEventListener('keydown',evt=>{
    if (evt.key==='Escape' && document.body.classList.contains('drawer')) {
      drawer(false);menu.focus();
    }
    if (evt.key==='Tab' && document.body.classList.contains('drawer')) {
      const nodes=$$('a,button,summary',sidebar).filter(el=>el.getClientRects().length);
      if (evt.shiftKey && document.activeElement===nodes[0]) { evt.preventDefault();nodes.at(-1).focus(); }
      else if (!evt.shiftKey && document.activeElement===nodes.at(-1)) { evt.preventDefault();nodes[0].focus(); }
    }
  });

  const route=path=>path.replace(/\/index\.html$/,'/').replace(/\.html$/,'');
  const samePage=link=>route(link.pathname)===route(location.pathname);
  function syncAnchor() {
    let id;
    try { id=decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target=document.getElementById(id);
    const setting=target?.closest('details.settings');
    if (setting) setting.open=true;
    const pick = key=>key && $$('[data-entry]').find(el=>el.dataset.entry===key && samePage(el));
    const active=pick(id)||pick(document.body.dataset.entryId);
    if (active) {
      $$('.sidebar [aria-current]').forEach(el=>el.removeAttribute('aria-current'));
      active.setAttribute('aria-current','page');
      active.closest('details').open=true;
      if (sidebar.clientHeight && active.offsetTop>sidebar.clientHeight-64) sidebar.scrollTop=active.offsetTop-sidebar.clientHeight/2;
    }
    if (target && !target.hidden) requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
  }
  window.addEventListener('hashchange',syncAnchor);
  syncAnchor();

  const toc=$$('.toc a').map(a=>[a,document.getElementById(decodeURIComponent(a.hash.slice(1)))]).filter(([,h])=>h);
  let queued=false;
  function updateTOC() {
    queued=false;
    const current=toc.filter(([,h])=>h.getClientRects().length && h.getBoundingClientRect().top<=120).at(-1) || toc[0];
    for (const pair of toc) pair[0].classList.toggle('current',pair===current);
  }
  updateTOC();
  window.addEventListener('scroll',()=>{if (!queued) {queued=true;requestAnimationFrame(updateTOC);}}, {passive:true});

  let index, selected=0, options=[];
  function select(n) {
    if (!options.length) return;
    selected=(n+options.length)%options.length;
    options.forEach((el,i)=>el.setAttribute('aria-selected',String(i===selected)));
    input.setAttribute('aria-activedescendant',options[selected].id);
    options[selected].scrollIntoView({block:'nearest'});
  }
  function search() {
    if (!index) return;
    const query=folded(input.value.replace(/^jdte:/i,''));
    const hits=index.filter(e=>!query ? ['player_clone_module','creative_energy_cell','basic_time_accelerator','greenhouse','factory_packer','loot_fabricator'].includes(e.id) : e.text.includes(query));
    const rank=e=>e.match.includes(query)?0:e.match.some(t=>t.startsWith(query))?1:e.match.some(t=>t.includes(query))?2:3;
    if (query) hits.sort((a,b)=>rank(a)-rank(b));
    results.replaceChildren();
    input.removeAttribute('aria-activedescendant');
    const info=$('#search-status');
    info.textContent=query ? (hits.length?words[2].replace('{n}',hits.length):words[3]):words[4];

    options=hits.map((e,n)=>{
      const a=document.createElement('a');
      a.id='hit-'+n; a.href=pages+e.page; a.tabIndex=-1; a.role='option';
      if (e.icon) {
        const img=new Image(32,32);
        img.src=base+e.icon;img.alt='';img.className='pixel';a.append(img);
      }
      const text=document.createElement('div'), name=document.createElement('strong'), sub=document.createElement('small');
      name.textContent=e.name; sub.textContent=e.category+(e.id?' · jdte:'+e.id:e.key?' · '+e.key:'');
      text.append(name,sub);a.append(text);
      a.addEventListener('click',()=>{
        dialog.close();
        if (samePage(a)) {
          a.pathname=location.pathname;
          for (const f of $$('[data-filter],[data-config]')) { f.value='';f.dispatchEvent(new Event('input')); }
          if (a.hash===location.hash) syncAnchor();
        }
      });
      results.append(a);return a;
    });
    select(0);
  }
  async function openSearch() {
    drawer(false);
    if (!dialog.open) dialog.showModal();
    input.value='';input.focus();
    if (!index) {
      $('#search-status').textContent=words[5];
      try {
        const res=await fetch(pages+'assets/search-index.json');
        if (!res.ok) throw Error(res.status);
        index=(await res.json()).map(e=>({...e,match:[folded(e.name),folded(e.alias||''),folded(e.id||''),folded(e.key||'')],
          text:[e.name,e.alias,e.id,e.summary,e.key,e.key?'':e.category,e.keywords].filter(Boolean).map(folded).join('|')}));
      } catch {$('#search-status').textContent=words[6];return;}
    }
    input.oninput();
  }
  $$('[data-search]').forEach(btn=>btn.onclick=openSearch);
  $('[data-dismiss]').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if (e.target===dialog) dialog.close();});
  let aliases;
  input.oninput=async()=>{
    search();
    if (!index || !/\p{Script=Han}/u.test(input.value) || root.lang==='zh-CN') return;
    const chinese=document.querySelector('link[hreflang="zh-CN"]');
    if (!chinese) return;
    try {
      aliases ??= fetch(base+'zh-CN/assets/search-index.json').then(r=>r.json())
        .then(rows=>new Map(rows.filter(e=>e.id).map(e=>[e.id,e.name])));
      const names=await aliases;
      for(const hit of index) if(names.has(hit.id)&&!hit.match.includes(folded(names.get(hit.id)))){
        const name=folded(names.get(hit.id));
        hit.match.push(name);
        hit.text+='|'+name;
      }
      search();
    } catch { aliases=undefined; }
  };
  document.addEventListener('keydown',e=>{
    if (e.isComposing) return;
    if(e.key==='Escape' && dialog.open){e.preventDefault();dialog.close();return;}
    if ((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k' ||
      (e.key==='/' && !e.ctrlKey && !e.metaKey && !e.target.matches('input,textarea,[contenteditable]'))) {
      e.preventDefault();openSearch();return;
    }
    if (!dialog.open || e.target!==input) return;
    if (e.key==='ArrowDown'||e.key==='ArrowUp') {e.preventDefault();select(selected+(e.key==='ArrowDown'?1:-1));}
    if (e.key==='Enter' && options.length) {e.preventDefault();options[selected].click();}
  });

  let noticeTimer;
  $$('[data-copy]').forEach(button=>button.onclick=async()=>{
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      $('#notice').textContent=words[7]+' '+button.dataset.copy;
      clearTimeout(noticeTimer);
      noticeTimer=setTimeout(()=>$('#notice').textContent='',1800);
    } catch { window.prompt(words[8],button.dataset.copy); }
  });
  const filter=$('[data-filter]'),config=$('[data-config]');
  const count=n=>{$('output').textContent=words[9].replace('{n}',n);$('.empty').hidden=!!n;};
  if (filter) filter.oninput=()=>{
    const q=folded(filter.value.replace(/^jdte:/i,''));
    const matches=new Set($$('tr[data-match]').filter(tr=>folded(tr.dataset.match).includes(q)).map(tr=>$('a',tr).hash.slice(1)));
    $$('[data-match]').forEach(el=>el.hidden=!folded(el.dataset.match).includes(q)&&!matches.has(el.id));
    count($$('.card:not([hidden])').length);
  };
  if (config) config.oninput=()=>{
    const q=folded(config.value);
    let n=0;
    for (const panel of $$('.settings')) {
      const title=$('summary',panel).textContent;
      let found=0;
      for (const row of $$('[data-option]',panel)) {
        const path=$('code',panel).textContent+'.'+row.dataset.option;
        row.hidden=!folded(title+' '+row.textContent+' '+path).includes(q);
        if (!row.hidden) found++;
      }
      panel.hidden=!found;panel.open=!!q&&!!found;
      n+=found;
    }
    $$('[data-file]').forEach(section=>section.hidden=!$('.settings:not([hidden])',section));
    count(n);updateTOC();
  };
  $$('[data-sort]').forEach(btn=>btn.onclick=()=>{
    const header=btn.parentNode, col=Number(btn.dataset.sort);
    const dir=header.getAttribute('aria-sort')==='ascending'?-1:1;
    $$('th[aria-sort]').forEach(el=>el.removeAttribute('aria-sort'));
    header.setAttribute('aria-sort',dir===1?'ascending':'descending');
    const tbody=$('tbody',btn.closest('table'));
    const rows=[...tbody.rows].sort((a,b)=>dir*a.cells[col].textContent.localeCompare(b.cells[col].textContent,root.lang,{numeric:true}));
    tbody.append(...rows);
  });
})();
