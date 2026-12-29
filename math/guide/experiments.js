'use strict';
const mathModels=(()=>{
  const gray=i=>i^(i>>1);
  function incidence(faces){
    const map=new Map();
    for(const face of faces){
      for(const edge of [face.slice(0,2),face.slice(1),face[0]+face[2]]){
        if(!map.has(edge))map.set(edge,[]);
        map.get(edge).push(face);
      }
    }
    return map;
  }
  const cone='123 124 125 126 134 135 136 145 146 156'.split(' ');
  const projective='123 124 135 146 156 236 245 256 345 346'.split(' ');
  function moments(q){
    return [621,379,379,221].map((n,i)=>[(n/400)**q,([25,15,15,9][i]/16)**q]);
  }
  function weights(m,closed){
    const z=3+m+(closed?0:1);
    return {z,mean:(2+m+(closed?0:2))/z,
      variance:(2+m+(closed?0:4))/z-((2+m+(closed?0:2))/z)**2,
      bound:2/((closed?3:2)+m)**2+m/(3+m)**2};
  }
  // Coefficients of tr(T^n), T = [[1+t,t],[1,t]]. A disjoint union gives a product.
  function ringProfile(n,pairs){
    if(pairs){
      let p=[1];
      for(let j=0;j<n;j+=2){
        const q=Array(p.length+2).fill(0);
        p.forEach((v,k)=>{q[k]+=v;q[k+1]+=4*v;q[k+2]+=2*v});
        p=q;
      }
      return p;
    }
    let prev=[2],current=[1,2];
    for(let i=2;i<=n;i++){
      const next=Array.from({length:i+1},(_,k)=>(current[k]||0)+2*(current[k-1]||0)-(prev[k-2]||0));
      prev=current;current=next;
    }
    return current;
  }
  // Appendix A.3. Each bit points to one of the other rows in alphabetical order.
  const links=['AB','AC','AD','BC','BD','CD'];
  function linkCounts(oddA){
    const even=['000','011','101','110'],odd=['001','010','100','111'];
    const labels=row=>{
      const others=[...'ABCD'].filter(r=>r!==row);
      const patterns=row==='A' && oddA?odd:even;
      return [0,1,2].flatMap(colour=>patterns.map(bits=>({
        colour,bit:Object.fromEntries(others.map((r,i)=>[r,bits[i]]))
      })));
    };
    const [as,bs,cs,ds]=[...'ABCD'].map(labels);
    // Enumerate 12⁴ choices once per system, then count the survivors for each switch setting.
    const histogram=Array(1<<links.length).fill(0);
    for(const A of as)for(const B of bs)for(const C of cs)for(const D of ds){
      const choice={A,B,C,D};
      let clash=0;
      for(const [i,[u,v]] of links.entries()){
        const x=choice[u],y=choice[v];
        if(x.colour===y.colour && x.bit[v]===y.bit[u])clash|=1<<i;
      }
      histogram[clash]++;
    }
    return histogram.map((_,on)=>histogram.reduce((sum,n,clash)=>sum+((clash&on)?0:n),0));
  }
  function scores(m,closed,kind){
    const base=weights(m,closed);
    const ys=kind==='covered'?[0,closed?3:2,3,closed?3:2,3]:kind==='signed'?[0,1,-1,1,2]:[0,1,1,1,2];
    const p=[1,1,m,1,closed?0:1].map(x=>x/base.z);
    const avg=ys.reduce((s,y,i)=>s+y*p[i],0);
    return {...base,mean:avg,variance:ys.reduce((s,y,i)=>s+(y-avg)**2*p[i],0)};
  }
  function threshold(m){
    const a=-Math.log1p(-2/m);
    return [1+Math.ceil(Math.log(2*m-7)/a),1+Math.ceil(Math.log(4*m-19)/a)];
  }
  // For a fixed cut set consider both orders of the two piles, keeping
  // piece orientations fixed. Memoize residual string and unused pieces.
  function tangram(w){
    if(!w.length||[...new Set(w)].some(c=>w.split(c).length%2===0))return null;
    const n=w.length,half=n/2;
    for(let cuts=1;cuts<n;cuts++){
      for(let bits=1;bits<1<<(n-1);bits++){
        let count=0;for(let b=bits;b;b&=b-1)count++;
        if(count!==cuts)continue;
        let pieces=[],start=0;
        for(let i=1;i<=n;i++)if(i===n||(bits&(1<<(i-1)))){pieces.push(w.slice(start,i));start=i}
        if(pieces.some(p=>p.length>half))continue;
        const seen=new Set();
        function arrange(mask,a,b){
          if(!mask)return a.join('')===b.join('')?[a,b]:null;
          const key=mask+'|'+a.join('')+'|'+b.join('');
          if(seen.has(key))return null;seen.add(key);
          const first=a.join('').length<=b.join('').length;
          for(let j=0;j<pieces.length;j++)if(mask&(1<<j)){
            const x=first?[...a,pieces[j]]:a,y=first?b:[...b,pieces[j]];
            const s=x.join(''),t=y.join('');
            if(Math.max(s.length,t.length)>half||!(s.startsWith(t)||t.startsWith(s)))continue;
            const r=arrange(mask^(1<<j),x,y);if(r)return r;
          }
          return null;
        }
        const order=arrange((1<<pieces.length)-1,[],[]);
        if(order)return {cuts,pieces,order};
      }
    }
    return null;
  }
  return {gray,incidence,cone,projective,moments,weights,threshold,tangram,ringProfile,scores,links,linkCounts};
})();
if(typeof module!=='undefined')module.exports=mathModels;
if(typeof document!=='undefined')(()=>{
  const pl=document.documentElement.lang==='pl', t=(en,polish)=>pl?polish:en;
  const {gray,incidence,cone,projective,moments,weights,threshold,tangram,ringProfile,scores}=mathModels;
  const get=id=>document.getElementById(id);
  const mount=k=>document.querySelector('[data-viz="'+k+'"]');
  const fmt=(n,d=4)=>n.toLocaleString(pl?'pl-PL':'en-US',{maximumFractionDigits:d});
  const paths=(a,b)=>'M'+a.join(',')+'L'+b.join(',');
  const btn=(s,tag)=>'<button type="button" data-id="'+tag+'">'+s+'</button>';
  const svg=(vb,title,shapes)=>'<svg viewBox="'+vb+'" role="img" aria-label="'+title+'">'+shapes+'</svg>';
  const bar=(label,n,scale,alt=false,name=fmt(n))=>'<div class="bar'+(alt?' alt':'')+'"><b>'+name+'</b>'+label+'<i style="width:'+100*n/scale+'%"></i></div>';
  const pointed=(container,id)=>container.querySelector('[data-id="'+id+'"]');
  const disp=(v,d)=>v.toString(2).padStart(d,'0');
  const stage=get('cube'),walk=mount('walk');
  let dim=5,step=5,rot=0,skew=0,playing=false,interval,drag=null;
  walk.innerHTML='<p>'+t('Each pair shows one edge. The orange bit changes.','Każda para opisuje jedną krawędź. Zmienia się pomarańczowy bit.')+'</p><div class="mini"></div><div class="binary"></div><label for="phase">'+t('Step','Krok')+'<span></span></label><input id="phase" type="range" min="0"><div class="keys">'+btn('←','back')+btn(t('Next edge','Kolejna krawędź')+' →','next')+btn('3D',3)+btn('4D',4)+btn('5D',5)+btn('6D',6)+'</div><output></output><p class="minor"><a href="#projection">'+t('Drag the large projection','Obróć duży rzut')+' ↑</a></p>';
  const color=['#006459','#2c8882','#407a98','#317363','#40827c','#566a97'];
  function draw(){
    const n=1<<dim,active=gray(step),next=gray((step+1)%n);
    const points=[];
    for(let i=0;i<n;i++){
      let x=0,y=0;
      for(let j=0;j<dim;j++){
        const a=j*Math.PI/dim+rot+.19+skew*Math.sin(j*2.7),v=(i>>j&1?1:-1);
        x+=v*Math.cos(a)*(1+.075*Math.cos(j*2.2));
        y+=v*Math.sin(a)*(1+.06*Math.sin(j*1.6));
      }
      points.push([x,y]);
    }
    const scale=162/Math.max(...points.map(([x,y])=>Math.hypot(x,y)));
    const p=points.map(([x,y])=>[+(232+x*scale*1.12).toFixed(2),+(181+y*scale).toFixed(2)]);
    let network='',cycle='',dots='';
    for(let j=0;j<dim;j++){
      const bit=1<<j;let lines='';
      for(let i=0;i<n;i++)if(!(i&bit))lines+=paths(p[i],p[i^bit]);
      network+='<path d="'+lines+'" fill="none" stroke="'+color[j]+'" stroke-width="1.55" opacity=".53"/>';
    }
    for(let i=0;i<n;i++){
      const [x,y]=p[i],u=gray(i),v=gray((i+1)%n);
      cycle+='<path d="'+paths(p[u],p[v])+'" fill="none" stroke="'+(i===step?'#dc5c24':'#09675e')+'" stroke-width="'+(i===step?5.8:2.9)+'"/>';
      dots+='<circle cx="'+x+'" cy="'+y+'" r="'+(dim===6?4.1:5.25)+'" stroke="#fbfaf7" stroke-width="1.5" fill="#10434a"><title>'+disp(i,dim)+'</title></circle>';
    }
    const [x,y]=p[active];
    const focus='<path d="'+paths(p[active],p[next])+'" stroke-width="5.8" stroke="#da5e26" stroke-linecap="round"/>'+[active,next].map(i=>'<circle cx="'+p[i][0]+'" cy="'+p[i][1]+'" r="7" stroke="white" stroke-width="2" fill="#e36b30"/>').join('')+'<circle cx="'+x+'" cy="'+y+'" r="11" stroke="#df6630" fill="none" stroke-width="1.4"/>';
    const guide='<g stroke="#c7d7ce" fill="none" stroke-width=".85"><circle cx="232" cy="181" r="172" stroke-dasharray="2 5"/><path d="M232 0v362M9 181H455" stroke-dasharray="2 5"/></g>';
    const label=dim+'D · '+disp(active,dim)+' → '+disp(next,dim);
    const legends='<g fill="#4a726d" font-size="12" font-family="monospace"><text x="12" y="21">Q'+String.fromCharCode(8320+dim)+'</text><text x="451" y="355" text-anchor="end">'+disp(active,dim)+' → '+disp(next,dim)+'</text></g>';
    const art=network+cycle+dots+focus;
    stage.innerHTML=svg('0 0 464 368',label,guide+art+legends);
    walk.querySelector('.mini').innerHTML=svg('0 0 464 368',label,art);
    const words=[active,next].map(k=>[...disp(k,dim)].map((s,j)=>'<b class="'+((active^next)&(1<<(dim-j-1))?'flip':'')+'">'+s+'</b>').join(''));
    walk.querySelector('.binary').innerHTML=words.join('<span>→</span>');
    get('phase').max=n-1;get('phase').value=step;
    walk.querySelector('label span').textContent=(step+1)+' / '+n;
    walk.querySelector('output').textContent=n+t(' vertices · ',' wierzchołków · ')+dim*n/2+t(' edges · ',' krawędzi · ')+n+t(' steps in the cycle',' kroków w cyklu');
    for(const b of document.querySelectorAll('#dimensions button'))b.setAttribute('aria-pressed',+b.dataset.d===dim);
    for(let j=3;j<=6;j++)pointed(walk,j).setAttribute('aria-pressed',j===dim);
  }
  function play(on){
    clearInterval(interval);playing=on;
    get('play').textContent=on?'Ⅱ':'▶';
    get('play').setAttribute('aria-label',on?t('Pause','Pauza'):t('Play the cycle','Odtwórz cykl'));
    if(on)interval=setInterval(()=>{step=(step+1)%(1<<dim);draw()},720);
  }
  function choose(d){dim=d;step%=1<<d;rot=skew=0;draw()}
  get('play').onclick=()=>play(!playing);
  for(const b of get('dimensions').children)b.onclick=()=>choose(+b.dataset.d);
  for(let j=3;j<=6;j++)pointed(walk,j).onclick=()=>choose(j);
  const move=s=>{play(false);step=(s+(1<<dim))%(1<<dim);draw()};
  pointed(walk,'back').onclick=()=>move(step-1);pointed(walk,'next').onclick=()=>move(step+1);
  get('phase').oninput=e=>move(+e.target.value);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)play(false)});
  stage.onpointerdown=e=>{drag=[e.clientX,e.clientY,rot,skew];stage.setPointerCapture(e.pointerId);stage.classList.add('drag')};
  stage.onpointermove=e=>{if(!drag)return;rot=drag[2]+(e.clientX-drag[0])*.009;skew=drag[3]+(e.clientY-drag[1])*.006;draw()};
  stage.onlostpointercapture=()=>{drag=null;stage.classList.remove('drag')};
  stage.title=t('Drag to rotate. Press play to trace the cycle.','Przeciągnij, aby obrócić. Uruchom odtwarzanie cyklu.');
  play(false);draw();
  const peel=mount('peel');
  peel.innerHTML='<div class="keys">'+btn(t('Cone','Stożek'),'cone')+btn(t('Projective plane','Płaszczyzna rzutowa'),'rp')+'</div><div class="drawing"></div><p class="minor"></p><div class="free keys"></div><div class="keys">'+btn(t('Peel one','Usuń parę'),'go')+btn(t('Undo','Cofnij'),'undo')+btn(t('Reset','Od nowa'),'reset')+'</div><output></output>';
  let rp=false,history=[],faces=cone,chosen;
  function refreshPeel(){
    const edges=incidence(faces);
    const free=[...edges].filter(([,owners])=>owners.length===1).map(([e])=>e);
    const button=k=>pointed(peel,k);
    button('rp').setAttribute('aria-pressed',rp);button('cone').setAttribute('aria-pressed',!rp);
    button('undo').disabled=!history.length;button('go').disabled=!free.length;
    const pts=Array.from({length:6},(_,i)=>[135+100*Math.sin(i*Math.PI/3),123-100*Math.cos(i*Math.PI/3)]);
    const point=v=>pts[+v-1];
    function highlight(edge){
      chosen=edge;
      const tri=edges.get(edge)?.[0]||faces[0];
      let image=tri?'<polygon points="'+[...tri].map(c=>point(c).join(',')).join(' ')+'" fill="#ffdb9c"/>':'';
      for(const edge of incidence(cone).keys()){
        if(!edges.has(edge)&&!history.some(h=>h.edge===edge))
          image+='<path d="'+paths(point(edge[0]),point(edge[1]))+'" stroke="#bfcac6" stroke-dasharray="4 3" stroke-width="1.5"/>';
      }
      for(const [e,v] of edges){
        image+='<path d="'+paths(point(e[0]),point(e[1]))+'" stroke="'+(e===edge?'#ce5127':v.length===1?'#057269':'#9ab2ab')+'" stroke-width="'+(e===edge?5:v.length===1?2.5:1.35)+'"/>';
      }
      image+=pts.map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="#103d42"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="white" font-size="14">'+(j+1)+'</text>').join('');
      peel.querySelector('.drawing').innerHTML=svg('0 0 270 246',t('Incidence diagram','Diagram incydencji'),image);
      peel.querySelector('.minor').textContent=free.length?t('Free edges. Choose one to remove triangle ','Wolne krawędzie. Wybierz jedną, by usunąć trójkąt ')+tri+'.':faces.length?t('Every edge has two owners. No first move.','Każda krawędź należy do dwóch trójkątów. Brak ruchu.'):t('All triangles are gone.','Usunięto wszystkie trójkąty.');
      for(const b of peel.querySelectorAll('.free button'))b.setAttribute('aria-pressed',b.dataset.id===edge);
    }
    function remove(e){
      if(!free.includes(e))return;
      history.push({faces,edge:e});faces=faces.filter(f=>f!==edges.get(e)[0]);refreshPeel();
    }
    const tray=peel.querySelector('.free');
    tray.innerHTML=free.map(e=>btn(e.split('').join('–'),e)).join('');
    for(const b of tray.children){
      b.onmouseenter=b.onfocus=()=>highlight(b.dataset.id);
      b.onclick=()=>{remove(b.dataset.id);(tray.firstChild||button('undo')).focus({preventScroll:true})};
    }
    button('go').onclick=()=>remove(chosen);
    peel.querySelector('output').textContent=t('Triangles left: ','Pozostałe trójkąty: ')+faces.length+t(' · Free edges: ',' · Wolne krawędzie: ')+free.length+t(' · Edges left: ',' · Pozostałe krawędzie: ')+(15-history.length);
    highlight(free[0]);
  }
  function reset(x){rp=x;history=[];faces=rp?projective:cone;refreshPeel()}
  pointed(peel,'cone').onclick=()=>reset(false);pointed(peel,'rp').onclick=()=>reset(true);
  pointed(peel,'reset').onclick=()=>reset(rp);pointed(peel,'undo').onclick=()=>{faces=history.pop().faces;refreshPeel()};reset(false);
  const cut=mount('tangent');
  cut.innerHTML='<p>'+t('Enter up to ten letters. Cut only between letters and keep every piece facing forwards.','Wpisz do dziesięciu liter. Tnij tylko między literami i nie odwracaj fragmentów.')+'</p><input type="text" maxlength="10" aria-label="'+t('Word','Słowo')+'" value="ABCACB"><div class="keys">'+['ABCACB','ABAB','ABBA','BANANA'].map(w=>btn(w,w)).join('')+'</div><div class="pieces"></div><output></output>';
  const word=cut.querySelector('input');
  function showCut(){
    const w=word.value.toUpperCase(),view=cut.querySelector('.pieces'),out=cut.querySelector('output');
    view.replaceChildren();
    if(!/^[A-ZĄĆĘŁŃÓŚŹŻ]{1,10}$/.test(w)){out.textContent=t('Use 1–10 letters.','Wpisz od 1 do 10 liter.');return}
    const result=tangram(w);
    if(!result){out.textContent=t('A letter occurs an odd number of times. The whole word cannot be a tangram.','Któraś litera występuje nieparzyście. Całe słowo nie jest tangramem.');return}
    const row=pieces=>'<div class="tokens">'+pieces.map(p=>'<span>'+p+'</span>').join('')+'</div>';
    view.innerHTML=row(result.pieces)+t('Rearrange into two copies','Ułóż dwie kopie')+result.order.map(row).join('');
    out.textContent=t('Minimum cuts: ','Minimum cięć: ')+result.cuts+' · '+result.order[0].join('')+' = '+result.order[1].join('');
  }
  for(const b of cut.querySelectorAll('button'))b.onclick=()=>{word.value=b.dataset.id;showCut()};
  word.oninput=showCut;showCut();
  const moment=mount('moments');
  moment.innerHTML='<label for="q">q <span></span></label><input type="range" id="q" min="1" max="2" step=".001" value="1.01"><div class="keys">'+[1,1.01,1.1,2].map(n=>btn(fmt(n),n)).join('')+'</div><div class="plot"></div><output></output>';
  function showMoment(){
    const q=+get('q').value;
    moment.querySelector('label span').textContent=fmt(q);
    const pairs=moments(q);
    const gap=pairs.reduce((s,[x,y])=>s+(x-y)/4,0);
    const delta=x=>moments(x).reduce((s,[j,p])=>s+(j-p)/4,0);
    const X=x=>24+304*(x-1),Y=y=>72-57*Math.asinh(y*1e6)/Math.asinh(Math.abs(delta(2))*1e6);
    const coords=Array.from({length:401},(_,i)=>[X(1+i/400),Y(delta(1+i/400))].join(',')).join(' ');
    const art='<path d="M24 13v120M24 72H328" stroke="#a9bdb9" fill="none"/><polyline fill="none" stroke="#137165" stroke-width="2.4" points="'+coords+'"/><circle cx="'+X(q)+'" cy="'+Y(gap)+'" r="5.5" fill="#d55c24"/><g fill="#3c5959" font-size="13"><text x="5" y="76">0</text><text x="22" y="151">1</text><text x="321" y="151">2</text><text x="164" y="151">q</text><text x="34" y="17">Δ(q)</text></g>';
    moment.querySelector('.plot').innerHTML=svg('0 0 350 158',t('Sign of the difference','Znak różnicy'),art)+'<p class="minor">'+t('Vertical axis uses asinh(10⁶ Δ) to make the tiny positive values visible.','Oś pionowa przedstawia asinh(10⁶ Δ), aby uwidocznić małe dodatnie wartości.')+'</p>';
    moment.querySelector('output').textContent='Δ ≈ '+(q===1?'0':(gap>0?'+':'')+fmt(gap,10))+' · '+(q===1?t('Equal','Równe'):gap>0?t('Joint wins','Wygrywa wspólny wyznacznik'):t('Product wins','Wygrywa iloczyn'));
  }
  for(const b of moment.querySelectorAll('button'))b.onclick=()=>{get('q').value=b.dataset.id;showMoment()};
  get('q').oninput=showMoment;showMoment();
  const partial=mount('partition');
  const activities={one:1,two:2,high:6300/1369};
  const activityText=x=>x===activities.high?'6300/1369':fmt(x,5);
  const presets=Object.entries(activities).map(([id,x])=>btn('t = '+activityText(x),id)).join('');
  partial.innerHTML='<div class="keys">'+[4,6,8,10,12].map(n=>btn('n = '+n,n)).join('')+'</div><div class="plot"></div><label for="activity-t">'+t('Activity','Aktywność')+' t <span></span></label><input id="activity-t" type="range" min="0" max="6" step="any" value="1"><div class="keys">'+presets+'</div><div class="bars"></div><output></output>';
  const activitySlider=get('activity-t');
  let nr=6, activity=activities.one;
  function showPartition(){
    const x=activity;
    for(const b of partial.querySelectorAll('button')){
      const id=b.dataset.id;
      b.setAttribute('aria-pressed',id in activities ? activities[id]===x : +id===nr);
    }
    partial.querySelector('label span').textContent=activityText(x);
    activitySlider.setAttribute('aria-valuetext',activityText(x));
    const lists=[false,true].map(pairs=>ringProfile(nr,pairs).map((v,k)=>v*x**k));
    const total=lists.map(list=>list.reduce((a,b)=>a+b,0));
    const peak=Math.max(...lists.flat()),step=320/(nr+1);
    let drawing='<path d="M10 140H330" stroke="#90aaa5"/>';
    for(let k=0;k<=nr;k++){
      const cx=10+step*(k+.5);
      for(let j=0;j<2;j++){
        const h=130*lists[j][k]/peak;
        drawing+='<rect fill="'+(j?'#e49250':'#16746b')+'" x="'+(cx+(j ? .02 : -.38)*step)+'" y="'+(140-h)+'" height="'+h+'" width="'+.36*step+'"><title>k = '+k+' · '+fmt(lists[j][k])+'</title></rect>';
      }
      drawing+='<text x="'+cx+'" y="158" text-anchor="middle" fill="#334e4c" font-size="12">'+k+'</text>';
    }
    partial.querySelector('.plot').innerHTML=svg('0 0 340 164',t('Weight by number of rows used','Waga według liczby zajętych wierszy'),drawing);
    const show=y=>y<10000?fmt(y,3):y.toExponential(3).replace('.',pl?',':'.');
    partial.querySelector('.bars').innerHTML=bar(t('Ring','Pierścień'),total[0],total[1],false,show(total[0]))+bar(t('Pairs','Pary'),total[1],total[1],true,show(total[1]));
    partial.querySelector('output').textContent=t('Ratio of totals','Iloraz sum')+' = '+fmt(total[1]/total[0],6)+' · '+t('Full choices','Pełne wybory')+' '+2+' / '+(2**(nr/2));
  }
  for(const b of partial.querySelectorAll('button'))b.onclick=()=>{
    if(+b.dataset.id)nr=+b.dataset.id;
    else {
      // A range input can round the fraction when it serializes its value.
      activity=activities[b.dataset.id];
      activitySlider.value=activity;
    }
    showPartition();
  };
  activitySlider.oninput=()=>{activity=+activitySlider.value;showPartition()};
  showPartition();
  function showParityBlock(block){
    const {links,linkCounts}=mathModels;
    const totals=[linkCounts(false),linkCounts(true)];
    const nodes={A:[30,26],B:[270,26],C:[270,184],D:[30,184]};
    const diagram=links.map(([u,v])=>'<path d="'+paths(nodes[u],nodes[v])+'"/>').join('')+
      Object.entries(nodes).map(([row,[x,y]])=>'<g transform="translate('+x+' '+y+')"><circle r="16"/><text y="6">'+row+'</text></g>').join('');
    const switches=links.map(link=>btn(link,link)).join('');
    block.innerHTML='<div class="link-board" role="group" aria-label="'+t('Active links','Aktywne połączenia')+'">'+
      '<svg viewBox="0 0 300 210" aria-hidden="true">'+diagram+'</svg>'+switches+'</div>'+
      '<div class="keys">'+btn(t('All six','Wszystkie'),'all')+btn(t('None','Żadne'),'none')+'</div>'+
      '<output aria-live="polite"><span>'+t('Even throughout','Wszędzie parzyste')+'<b></b></span>'+
      '<span>'+t('Odd in A','Nieparzyste w A')+'<b></b></span><strong></strong></output>';
    const edges=block.querySelectorAll('path'),counts=block.querySelectorAll('output b');
    const allLinks=(1<<links.length)-1;
    let active=allLinks^(1<<links.indexOf('BD'));
    function showLinks(){
      links.forEach((link,i)=>{
        const on=!!(active&(1<<i));
        pointed(block,link).setAttribute('aria-pressed',on);
        edges[i].classList.toggle('off',!on);
      });
      const [a,b]=totals.map(row=>row[active]);
      counts[0].textContent=fmt(a);
      counts[1].textContent=fmt(b);
      block.querySelector('output strong').textContent=a===b?t('Same count','Wyniki są równe'):
        t('Difference','Różnica')+' = '+fmt(a-b);
    }
    links.forEach((link,i)=>{
      const [u,v]=link, [x,y]=nodes[u], [xx,yy]=nodes[v];
      const button=pointed(block,link);
      // Separate the two diagonal switches above the crossing.
      const f=x!==xx && y!==yy ? .25 : .5;
      button.style.left=100*(x+f*(xx-x))/300+'%';
      button.style.top=100*(y+f*(yy-y))/210+'%';
      button.setAttribute('aria-label',t('Link ','Połączenie ')+link);
      button.onclick=()=>{active^=1<<i;showLinks()};
    });
    pointed(block,'all').onclick=()=>{active=allLinks;showLinks()};
    pointed(block,'none').onclick=()=>{active=0;showLinks()};
    showLinks();
  }
  showParityBlock(mount('parity-links'));
  const wt=mount('weighted');
  wt.innerHTML='<div class="keys">'+btn(t('Path','Ścieżka'),'path')+btn(t('Triangle','Trójkąt'),'triangle')+'</div><div class="plot"></div><label for="middle">'+t('Centre weight','Waga środka')+'<span></span></label><input type="range" id="middle" min="0" max="5" value="1" step=".1"><div class="keys measure">'+btn(t('Size','Rozmiar'),'count')+btn(t('Covered','Pokrycie'),'covered')+btn('(+1, −1, +1)','signed')+'</div><div class="bars"></div><output></output>';
  let complete=false,measure='count';
  function showWeights(){
    const m=+get('middle').value,r=scores(m,complete,measure);
    for(const b of wt.querySelectorAll('.measure button'))b.setAttribute('aria-pressed',measure===b.dataset.id);
    pointed(wt,'path').setAttribute('aria-pressed',!complete);pointed(wt,'triangle').setAttribute('aria-pressed',complete);
    wt.querySelector('label span').textContent=fmt(m);
    let s='<path d="M48 107L170 37L292 107'+(complete?'Z':'')+'" stroke="#436762" stroke-width="3" fill="none"/>';
    for(const [x,y,w] of [[48,107,1],[170,37,m],[292,107,1]])s+='<circle cx="'+x+'" cy="'+y+'" r="'+(19+3*w)+'" fill="'+(w?'#09685f':'#9cada8')+'"/><text x="'+x+'" y="'+(y+6)+'" fill="white" text-anchor="middle" font-size="16">'+fmt(w)+'</text>';
    wt.querySelector('.plot').innerHTML=svg('0 0 340 145',t('Weighted graph','Graf ważony'),s);
    const scale=measure==='count' ? .55:measure==='covered'?2.3:2.25;
    wt.querySelector('.bars').innerHTML=bar(t('Lower bound','Dolne ograniczenie'),r.bound,scale)+bar(t('Variance','Wariancja'),r.variance,scale,true);
    wt.querySelector('output').textContent='Z = '+fmt(r.z)+' · '+t('Gap','Różnica')+' = '+fmt(Math.max(0,r.variance-r.bound),6);
  }
  for(const b of wt.querySelectorAll('button'))b.onclick=()=>{if(b.closest('.measure'))measure=b.dataset.id;else complete=b.dataset.id==='triangle';showWeights()};
  get('middle').oninput=showWeights;showWeights();
  const th=mount('threshold');
  th.innerHTML='<label for="size">m <span></span></label><input type="range" id="size" min="512" max="2048" step="1" value="512"><div class="bars"></div><output></output>';
  function showCover(){
    const m=+get('size').value,[c,s]=threshold(m);
    th.querySelector('label span').textContent=m;
    th.querySelector('.bars').innerHTML=bar(t('Digons allowed','Z cyklami długości dwa'),c,s)+bar(t('Simple cycles','Cykle proste'),s,s,true);
    th.querySelector('output').textContent=t('Additional factors: ','Dodatkowe czynniki: ')+(s-c);
  }
  get('size').oninput=showCover;showCover();
  // Direct enumeration supplies examples independently of the asymptotic proof.
  const ext=mount('extend'),counts=new Map();
  function profile(n,cycles){
    const edges=Array.from({length:n},(_,i)=>(1<<i)|(1<<(cycles?(i+1)%n:(i%3===2?i-2:i+1))));
    const res=new Array(n+1).fill(0);
    for(let s=0;s<1<<n;s++){
      if(edges.some(e=>(s&e)===e))continue;
      let c=0;for(let m=s;m;m&=m-1)c++;res[c]++;
    }
    return res;
  }
  ext.innerHTML='<div class="keys">'+[6,9,12,15,18].map(n=>btn('n = '+n,n)).join('')+'</div><div class="plot"></div><label for="rank">k <span></span></label><input id="rank" type="range" min="0" max="2" step="1" value="2"><div class="bars"></div><output></output>';
  function showExt(n){
    for(const b of ext.querySelectorAll('button'))b.setAttribute('aria-pressed',+b.dataset.id===n);
    get('rank').max=n/3;
    const k=+get('rank').value;
    if(!counts.has(n))counts.set(n,[profile(n,true),profile(n,false)]);
    const [a,b]=counts.get(n),value=c=>(k+1)*c[k+1]/c[k];
    const cycle=t('Cycle','Cykl'),triangles=t('Triangles','Trójkąty');
    function poly(cx,cy,r,num,off,tri=false){
      const xy=Array.from({length:num},(_,i)=>[cx+r*Math.sin(2*Math.PI*i/num),cy-r*Math.cos(2*Math.PI*i/num)]);
      return '<polygon fill="none" stroke="#528985" stroke-width="1.8" points="'+xy.map(p=>p.join(',')).join(' ')+'"/>'+xy.map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="'+((tri?off<k&&j===0:j%2===0&&j/2<k)?'#dc652c':'#164b49')+'"/>').join('');
    }
    let g=poly(83,77,65,n,0);
    for(let i=0;i<n/3;i++)g+=poly(205+i%3*53,n<=9?78:45+Math.floor(i/3)*68,22,3,i,true);
    ext.querySelector('.plot').innerHTML=svg('0 0 350 164',cycle+' / '+triangles,g)+'<p class="minor">'+t('Orange marks one example of size k. Bars average over every such set.','Kolor pomarańczowy wyróżnia jeden zbiór rozmiaru k. Słupki pokazują średnią po wszystkich takich zbiorach.')+'</p>';
    ext.querySelector('label span').textContent=k;
    const scale=Math.max(1,value(a),value(b));
    ext.querySelector('.bars').innerHTML=bar(cycle,value(a),scale)+bar(triangles,value(b),scale,true);
    ext.querySelector('output').textContent='aₖ = '+a[k]+' · aₖ₊₁ = '+a[k+1]+' · bₖ = '+b[k]+' · bₖ₊₁ = '+b[k+1];
  }
  let order=6;
  for(const b of ext.querySelectorAll('button'))b.onclick=()=>showExt(order=+b.dataset.id);
  get('rank').oninput=()=>showExt(order);showExt(order);
  const gain=mount('gain');
  gain.innerHTML='<label for="nrows">n <span></span></label><input id="nrows" type="range" min="8" max="150" value="28"><label for="deg">d <span></span></label><input type="range" id="deg" min="10" max="1000" value="100"><div class="bars"></div><output></output>';
  function showGain(){
    const n=+get('nrows').value,d=+get('deg').value,scale=Math.log10(2)+n*Math.log10(d);
    gain.querySelector('[for="nrows"] span').textContent=n;gain.querySelector('[for="deg"] span').textContent=d;
    gain.querySelector('.bars').innerHTML=bar('(d/'+fmt(6.5)+')ⁿ · Lean',n*Math.log10(d/6.5),scale)+bar('(d/'+fmt(6.455)+')ⁿ',n*Math.log10(d/6.455),scale)+bar('(d/'+fmt(4.71)+')ⁿ · Lean',n*Math.log10(d/4.71),scale,true)+bar('2dⁿ · '+t('conjecture','hipoteza'),scale,scale);
    const power=n*Math.log10(6.455/4.71);
    gain.querySelector('output').innerHTML=t('Three helpers ÷ agreement method ≈ ','Trzej pomocnicy ÷ metoda zgodności ≈ ')+(power<6?fmt(10**power,1):'10<sup>'+fmt(power,1)+'</sup>')+' ×';
  }
  get('nrows').oninput=get('deg').oninput=showGain;showGain();
})();
