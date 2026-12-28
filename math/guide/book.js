(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const pl = document.documentElement.lang === 'pl';
  const t = (en,polish) => pl ? polish : en;
  const rail = get('rail'), toggle = get('toggle');
  const menu = open => {
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu',open);
  };
  toggle.onclick = () => menu(!document.body.classList.contains('menu'));
  get('shade').onclick = () => menu(false);
  rail.addEventListener('click',event=>{if(event.target.closest('a'))menu(false)});
  const nav = [...rail.querySelectorAll('nav a')].map(a=>[a,get(a.hash.slice(1))]);
  let active;
  function follow(){
    const anchor = nav.filter(([,node])=>node.getBoundingClientRect().top<=Math.min(190,innerHeight*.28)).at(-1)?.[0] || nav[0][0];
    if(anchor===active)return;
    active?.classList.remove('active');active?.removeAttribute('aria-current');
    active=anchor;active.classList.add('active');active.setAttribute('aria-current','location');
    if(innerWidth>880 && (active.offsetTop<rail.scrollTop || active.offsetTop+50>rail.scrollTop+rail.clientHeight))
      rail.scrollTop=active.offsetTop-rail.clientHeight/2;
  }
  window.addEventListener('scroll',follow,{passive:true});
  window.addEventListener('resize',()=>{if(innerWidth>880)menu(false);follow()});
  const q=get('query'),topic=get('topic'),kind=get('kind'),full=get('full'),matches=get('matches'),summary=get('summary'),library=get('library');
  const fold=s=>s.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replaceAll('ł','l').replaceAll('\u00ad','').replace(/\s+/g,' ');
  const rows=[...library.querySelectorAll('li')].map(row=>{
    const {topic,slug,kind,path}=row.dataset;
    const node=get(slug);
    return {row,topic,slug,kind,path,lean:!!row.querySelector('.lean'),title:row.querySelector('.entry span').firstChild.textContent,
      text:fold(row.innerText+' '+node.textContent+' '+slug+' '+[...node.querySelectorAll('a')].map(a=>a.href).join(' '))};
  });
  const docBase = new URL('../',document.currentScript.src);
  let pages,request,revision=0;
  async function loadPages(){
    if(!pages){
      if(!request)request=fetch(new URL('pages.json',docBase)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
      const data=await request;
      pages=Object.entries(data).flatMap(([path,d])=>d.pages.map((content,i)=>({path,i,content,text:fold(content)})));
    }
    return pages;
  }
  function showResults(list,limit=35){
    matches.replaceChildren();
    for(const entry of list.slice(0,limit)){
      const {path,i,content,text,title}=entry;
      const link=document.createElement('a');link.className='result';
      link.href=new URL(path+'#page='+(i+1),docBase);
      const name=document.createElement('strong');
      name.textContent=title+'  ·  '+t('p. ','s. ')+(i+1)+' ↗';
      const snippet=document.createElement('span');
      const term=fold(q.value.trim()).split(' ').sort((a,b)=>b.length-a.length)[0];
      const position=text.indexOf(term);
      const start=Math.max(0,position-75);
      const excerpt=content.slice(start,position+term.length+117);
      const highlight=excerpt.toLowerCase().indexOf(term);
      if(start)snippet.append('…');
      if(highlight>=0){
        const mark=document.createElement('mark');
        mark.textContent=excerpt.slice(highlight,highlight+term.length);
        snippet.append(excerpt.slice(0,highlight),mark,excerpt.slice(highlight+term.length));
      }else snippet.append(excerpt);
      if(content.length>position+term.length+117)snippet.append('…');
      link.append(name,snippet);matches.append(link);
    }
    if(list.length>limit){
      const more=document.createElement('button');more.textContent=t('Show more','Pokaż więcej');
      more.onclick=()=>{const y=matches.scrollTop;showResults(list,limit+35);matches.scrollTop=y;matches.children[limit]?.focus({preventScroll:true})};
      matches.append(more);
    }
  }
  async function filter(){
    const ticket=++revision;
    const terms=fold(q.value.trim()).split(' ').filter(Boolean);
    const allTerms=s=>terms.every(word=>s.includes(word));
    const valid=rows.filter(r=>(!topic.value||topic.value===r.topic)&&
      (!kind.value||kind.value===r.kind||kind.value===r.row.dataset.principal||(kind.value==='complete'&&r.row.dataset.coverage==='complete')||(kind.value==='lean'&&r.lean)));
    const deep=full.checked && terms.length>0;
    matches.hidden=true;matches.replaceChildren();library.hidden=deep;
    q.placeholder=full.checked?t('Search inside the PDFs, e.g. torsion','Szukaj w PDF, np. torsion'):q.getAttribute('aria-label');
    if(deep){
      summary.textContent=t('Searching the papers…','Przeszukuję prace…');
      let corpus;
      try{corpus=await loadPages()}catch{
        request=null;if(ticket!==revision)return;
        full.checked=false;filter();summary.textContent=t('The PDF index is unavailable. Showing catalogue matches.','Indeks PDF jest niedostępny. Pokazuję wyniki z katalogu.');return;
      }
      if(ticket!==revision)return;
      const titles=new Map(valid.map(r=>[r.path,r.title]));
      if(valid.some(r=>r.slug==='two-inequalities') && !['lean','complete'].includes(kind.value))titles.set('preprints/deletions/deletions.pdf',get('deletions').querySelector('a').textContent);
      const results=corpus.filter(p=>titles.has(p.path)&&allTerms(p.text)).map(p=>({...p,title:titles.get(p.path)}));
      matches.hidden=!results.length;showResults(results);matches.scrollTop=0;
      summary.textContent=t('Matching pages: ','Pasujące strony: ')+results.length+t(' · Search excerpts simplify formulas. Open the PDF for the original.',' · W podglądzie wzory są uproszczone. Oryginał jest w pliku PDF.');
      return;
    }
    const selected=valid.filter(r=>allTerms(r.text));
    for(const r of rows)r.row.hidden=!selected.includes(r);
    get('working').hidden=!selected.some(r=>r.kind==='draft');
    library.scrollTop=0;library.hidden=!selected.length;
    summary.textContent=selected.length?t('Showing ','Liczba prac: ')+selected.length+t(' of ',' z ')+rows.length:t('No matches. Try a shorter query or clear the filters.','Brak wyników. Skróć zapytanie lub wyczyść filtry.');
  }
  for(const field of [q,topic,kind,full])field.addEventListener('input',filter);
  function reset(){
    q.value=topic.value=kind.value='';full.checked=false;filter();
  }
  get('clear').onclick=()=>{reset();q.focus()};
  function find(){
    menu(false);get('all').scrollIntoView();q.focus({preventScroll:true});q.select();
  }
  document.querySelector('.find').onclick=event=>{event.preventDefault();find()};
  window.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      if(document.body.classList.contains('menu')){menu(false);toggle.focus()}
      else if(document.activeElement===q){reset();q.blur()}
    }
    if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.target.matches('input,textarea,select,[contenteditable]')){e.preventDefault();find()}
  });
  function reveal(hash){
    const target=get(hash.slice(1));
    document.querySelector('.switch a').hash=hash;
    if(!target)return;
    if(hash==='#experiments')target.querySelector('details').open=true;
    if(hash==='#working'){reset();library.scrollTop=get('working').offsetTop-library.offsetTop}
    let needed=false;
    for(let n=target;n;n=n.parentElement)if(n.tagName==='DETAILS'&&!n.open){n.open=true;needed=true}
    if(needed||hash==='#working')requestAnimationFrame(()=>target.scrollIntoView());
  }
  document.addEventListener('click',event=>{
    const href=event.target.closest('a')?.getAttribute('href');
    if(href?.startsWith('#'))reveal(href);
  });
  window.addEventListener('hashchange',()=>reveal(location.hash));
  filter();reveal(location.hash);follow();
})();
