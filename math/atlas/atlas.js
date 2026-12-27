'use strict';
const {papers,tiles}=catalogue;
const chapters=[
  ['tilings','Tilings','How odd can a <em>square</em> be?',
   'Cut a square into smaller squares, each a different size. Here the outer side is 139. Count the odd sides inside. Could you get away with fewer?',
   'When the outer side is odd and the integer sides share no common factor above one, nine odd tiles are unavoidable. This cut hits the minimum.',
   ['odd-tiles','one-square','connected','consecutive','triangles'],['All tiles','Odd sides','Even sides'],dissect],
  ['words','Words','Can a word <em>echo?</em>',
   'Write four letters. Strike out every word with two identical blocks side by side. AA fails immediately. ABAB waits until the very last letter.',
   'Each dot is one possible word in alphabetical order. Dark dots contain an echo. Among lists of the same size, repeating the very same menu of letters leaves the fewest survivors.',
   ['words-three','words-large','words-power'],['3 letters','4 letters','2 letters'],words],
  ['choices','Choices','Which way will you <em>turn?</em>',
   'Six people sit around a table. Each looks one seat left or right. Two people who face each other clash. Can you change direction anywhere and keep the peace?',
   'Only two patterns survive around a closed ring. Give each direction two versions per seat and those patterns become 2 × 2⁶ = 128 choices. For n groups with 2d items each and at most d conflicts per item, is 2dⁿ always a lower bound? That remains open.',
   ['degree-two','transversals','classes','two-inequalities','union','free-rows','soft','one-half'],['All clockwise','Flip one','Alternate'],ring],
  ['families','Families','What breaks when a set <em>leaves?</em>',
   'Take the sets A, B and AB, plus the empty set. For each member, count the members that contain it, itself included. Can you make every count odd?',
   'Remove AB. Both singletons now count only themselves, and the empty set counts three. The paper asks how fast the number of families passing this test grows.',
   ['odd-counts'],['All four','Remove AB','Remove A'],family],
  ['hypertrees','Hypertrees','Can you <em>peel</em> it?',
   'Find an edge that belongs to just one triangle. Remove both together. The red edge marks a possible next move. Which edges become free next?',
   'This little fan peels all the way down. Among large labelled rational hypertrees of fixed dimension at least two, the fraction that can do this is exponentially small in the number of top faces.',
   ['collapse'],['Start','Peel 1','Peel 2','Peel 3'],peel],
  ['entropy','Entropy','Can a shortcut <em>fail?</em>',
   'Four sign pairs give four joint determinants and four products of single-site values. Raise both columns to the same power, then compare their averages.',
   'At order 1.01 the joint average wins by a hair. That reverses a proposed inequality. The entropy rate still exists for every positive order, by a different argument.',
   ['rates'],['Order 1.01','Order 1','Order 2'],rates]
].map(([id,name,title,intro,lesson,ids,options,draw])=>({id,name,title,intro,lesson,ids,options,draw}));
const ink='#1d211f', red='#f2512b', gold='#ffc839', blue='#6897ed', paper='#f8f6ec', teal='#59bba5';
const pad=n=>String(n).padStart(2,'0');
const label=(x,y,t,size=16,color=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" fill="${color}" font-family="Atlas,sans-serif" font-weight="bold" font-size="${size}">${t}</text>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const line=(a,b,c=ink,w=3)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}"/>`;
const svg=body=>`<svg viewBox="0 0 400 400" aria-hidden="true">${body}</svg>`;
function dissect(mode){
  let count=0;
  let art=tiles.map(([x,y,s],i)=>{
    const on=mode===0||s%2===mode%2;
    if(on) count++;
    const color=on?(mode?red:[red,gold,blue,teal,ink,paper,gold,blue,teal,red][i%10]):'#d8d8ca';
    return `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${color}" stroke="${ink}" stroke-width=".75"/>`+
      (s>=7?label(x+s/2,y+s/2,s,Math.min(18,s*.4),color===ink?paper:ink):'');
  }).join('');
  return [`<g transform="translate(26 26) scale(2.5)">${art}</g>`,
    mode?`${count} of 23 tiles have ${mode===1?'odd':'even'} sides, shown in orange.`:'23 distinct tiles · Side lengths run from 1 to 80.'];
}
function words(mode){
  const n=[3,4,2][mode],cols=n*n,step=344/cols;
  let art='',count=0;
  for(let i=0;i<n**4;i++){
    const word=i.toString(n).padStart(4,'0');
    const echo=/(.)(?:\1)|(..)\2/.test(word);
    if(!echo)count++;
    art+=dot(28+(i%cols+.5)*step,28+(Math.floor(i/cols)+.5)*step,step*.425,echo?ink:red);
  }
  return [art,`${count} of ${n**4} words survive, shown in orange.`];
}
function ring(mode){
  const dirs=['111111','011111','010101'][mode];
  const point=i=>[200+136*Math.sin(i*Math.PI/3),200-136*Math.cos(i*Math.PI/3)];
  let art='',nodes='',clashes=0;
  for(let i=0;i<6;i++){
    const [x,y]=point(i), hit=dirs[i]==='1'&&dirs[(i+1)%6]==='0';
    if(hit)clashes++;
    art+=line([x,y],point(i+1),hit?red:ink,hit?16:3);
    nodes+=dot(x,y,39,dirs[i]==='1'?gold:blue)+`<path d="M-19 0H19M5 -14L19 0 5 14" stroke="${ink}" stroke-width="5" fill="none" transform="translate(${x} ${y}) rotate(${60*i+(dirs[i]==='1'?0:180)})"/>`;
  }
  return [art+nodes+label(200,190,clashes,60)+label(200,234,clashes===1?'clash':'clashes'),`${clashes} facing pair${clashes===1?'':'s'} · Orange lines mark conflicts.`];
}
function family(mode){
  const points=[[200,330],[75,200],[325,200],[200,70]];
  const members=[0,1,2,3].filter(i=>i!==[-1,3,1][mode]);
  let art='',nodes='',even=[];
  for(const i of members){
    const upper=members.filter(j=>(j&i)===i);
    for(const j of upper)if(i!==j)art+=line(points[i],points[j]);
    const [x,y]=points[i],name=['∅','A','B','AB'][i];
    if(upper.length%2===0)even.push(name);
    nodes+=dot(x,y,51,upper.length%2?teal:red)+label(x,y-17,name,17)+label(x,y+12,upper.length,32);
  }
  return [art+nodes,even.length?'Even counts in orange → '+even.join(', '):'Every count is odd. This family passes.'];
}
function peel(n){
  const p=[[200,32],[25,330],[375,330],[200,218]];
  // A cone on a 3-cycle. Remove the base, then the two exposed spokes.
  const faces=[[1,2,3],[1,3,0],[2,3,0]];
  const edges=[[1,2],[1,3],[2,3],[0,1],[0,2],[0,3]];
  let art=faces.map((f,i)=>i<n?'':`<polygon points="${f.map(v=>p[v]).join(' ')}" fill="${[gold,blue,teal][i]}"/>`).join('');
  edges.forEach(([a,b],i)=>{if(i>=n)art+=line(p[a],p[b],i===n&&n<3?red:ink,i===n&&n<3?11:3)});
  return [art+p.map(([x,y])=>dot(x,y,9,ink)).join(''),`${3-n} triangles left · ${6-n} edges remain.`];
}
function rates(mode){
  const q=[1.01,1,2][mode];
  let art='',delta=0;
  [621,379,379,221].forEach((v,i)=>{
    const pair=[(v/400)**q,([25,15,15,9][i]/16)**q];
    delta+=(pair[0]-pair[1])/4;
    art+=label(65+90*i,360,['++','+−','−+','−−'][i],24);
    pair.forEach((value,k)=>{
      const h=120*value;
      art+=`<rect x="${32+i*90+k*34}" y="${330-h}" width="32" height="${h}" fill="${k?ink:red}"/>`;
    });
  });
  return [art,`Joint (orange) − product (black), averaged ≈ ${delta.toFixed(9)}`];
}

const main=document.querySelector('main');
const order=chapters.flatMap(c=>c.ids).map(id=>papers.find(p=>p.slug===id));
const context={
 'odd-tiles':'The side lengths have a greatest common divisor of one in the 139-square example. An odd outer side then forces at least nine odd tiles. Eight suffice for some even outer sides.',
 'one-square':'Every size is used exactly once, with no gaps or overlaps. The construction extends the whole-plane tiling of Frederick and James Henle.',
 'triangles':'Using every side once is impossible. Even a finite supply of extra triangles cannot repair that plan.',
 connected:'The threshold concerns all the prefixes together. It does not say that the first 19 squares must themselves be disconnected.',
 consecutive:'The argument establishes eventual success. The first point after which it always works remains unknown.',
 'words-three':'The list can change after every choice, even in response to what was written. With ABC on offer every time, just 18 words of length four survive.',
 'words-large':'With four fixed letters, only 96 of the 256 four-letter words survive. Both AA and ABAB are forbidden patterns.',
 'words-power':'For two letters the result covers four or more repetitions. The three-repeat case with two letters is open.',
 transversals:'The bound becomes informative beyond d = 10. For d up to 10 the existence theorem of Penny Haxell already gives at least as much.',
 'degree-two':'In the six-seat example each direction comes in two versions. The ring reaches the lower bound with exactly 128 choices.',
 classes:'Fix a target group. In each other group find the largest number of target items that any one item blocks. If the sum of those maxima is at most 1.47d for every target, the bound holds.',
 'two-inequalities':'Both weighted inequalities are open in general. Proving them for particular classes leaves the full conjecture unresolved.',
 union:'A sharp example uses a five-by-five grid. Pick one item in each row and forbid repeated columns. Exactly 5 × 4 × 3 × 2 × 1 = 120 permutations survive.',
 'free-rows':'A picked group has to avoid clashes with all groups, even those outside the sample.',
 soft:'Each group has 2d items and each item clashes with at most d others. Setting u to one would forbid clashes completely. The result stops well before that point.',
 'one-half':'Allow even a little more than one half in the hypothesis and a conflict can become certain.',
 'odd-counts':'Start with every subset of a two-element set. Four members contain the empty set. Remove the largest set and all three remaining counts become odd.',
 collapse:'A triangle can be peeled along an edge used by no other triangle. In higher dimensions the same move uses a free face of codimension one.',
 rates:'At order 101/100, the joint power average exceeds the product power average by more than 1/4,000,000. The linked exhibit follows the exact calculation.'
};
const exhibit='<a href="../entropy/index.html">Two sites, one correction ↗</a>';
const entry=p=>`<a class="entry" href="#${p.slug}"><small>${pad(order.indexOf(p)+1)}</small>${p.title}<span>↗</span></a>`;
function subjects(current){
  return `<nav class="subjects" aria-label="Stories">${chapters.map(c=>
    `<a href="#${c.id}" ${c===current?'class="active" aria-current="page"':''}>${svg(c.draw(0)[0])}<b>${c.name}</b><small>${c.ids.length} paper${c.ids.length===1?'':'s'}</small></a>`).join('')}</nav>`;
}
function story(c){
  const i=chapters.indexOf(c);
  main.innerHTML=`<div class="hero"><div>
    <div class="row meta"><span><strong>${pad(i+1)} / 06</strong> &nbsp; ${c.name}</span>
    <a aria-label="Previous story" href="#${chapters.at(i-1).id}">←</a>
    <a aria-label="Next story" href="#${chapters[(i+1)%chapters.length].id}">→</a></div>
    <h1>${c.title}</h1><p class="lead">${c.intro}</p>
    <a class="cta" href="#${c.ids[0]}">Read the result <span>→</span></a></div>
    <figure><div class="art"></div><figcaption>
    <div class="option" role="group" aria-label="Change the figure">${c.options.map(t=>`<button>${t}</button>`).join('')}</div>
    <output aria-live="polite"></output></figcaption></figure></div>
    ${subjects(c)}
    <section><h2>Behind the figure</h2><p class="lead">${c.lesson}</p>
    ${c.id==='entropy'?`<p class="links">${exhibit}</p>`:''}
    ${c.ids.map(id=>entry(papers.find(p=>p.slug===id))).join('')}</section>`;
  const buttons=main.querySelectorAll('button');
  function update(n){
    const [art,caption]=c.draw(n);
    main.querySelector('.art').innerHTML=svg(art);
    main.querySelector('output').textContent=caption;
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===n));
  }
  buttons.forEach((b,n)=>b.onclick=()=>update(n));
  update(0);
}
function reader(p){
  const c=chapters.find(c=>c.ids.includes(p.slug)),i=order.indexOf(p);
  main.innerHTML=`<article class="reader">
    <a href="#${c.id}" class="meta">← ${c.name} · Explore the figure</a>
    <h1>${p.title}</h1>
    <p>${p.claim}</p><p>${context[p.slug]}</p>
    <div class="links">
    ${p.record?`<a class="cta" href="${p.record}">Paper on Hexagon ↗</a>`:''}
    <a class="${p.record?'':'cta'}" href="${p.source}">${p.record?'Lean snapshot':'Paper source'} ↗</a>
    ${p.slug==='rates'?exhibit:''}</div>
    <div class="notes"><small>Reported proof coverage</small><p>${p.status}</p></div>
    <nav><a href="#${order.at(i-1).slug}">← Previous</a><a href="#index" class="meta">${pad(i+1)} / 19</a><a href="#${order[(i+1)%order.length].slug}">Next →</a></nav>
    </article>${subjects(c)}`;
}
function library(){
  main.innerHTML=`<section id="library"><h1>Paper <em>index</em></h1>
    <input type="search" aria-label="Search papers" placeholder="Search by subject or title">
    <div role="status" class="meta"></div><div id="results"></div></section>`;
  const input=main.querySelector('input');
  input.oninput=()=>{
    const query=input.value.toLowerCase().trim();
    const matches=order.filter(p=>(chapters.find(c=>c.ids.includes(p.slug)).name+' '+p.title).toLowerCase().includes(query));
    main.querySelector('[role=status]').textContent=matches.length?matches.length+' of 19 papers':'No matches. Try “square” or “entropy”.';
    main.querySelector('#results').innerHTML=chapters.map(c=>{
      const group=matches.filter(p=>c.ids.includes(p.slug));
      return group.length?`<h3 class="group"><a href="#${c.id}">${c.name} →</a></h3>${group.map(entry).join('')}`:'';
    }).join('');
  };
  input.oninput();
}
function route(){
  const id=location.hash.slice(1);
  const p=papers.find(p=>p.slug===id);
  if(id==='index')library();
  else if(p)reader(p);
  else story(chapters.find(c=>c.id===id)||chapters[0]);
  document.title=main.querySelector('h1').textContent+' · Finite Marks';
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
}
history.scrollRestoration='manual';
window.addEventListener('hashchange',route);
route();
