// Run with node source/models-check.js. Direct combinatorial tests independent of the UI.
const assert=require('node:assert/strict');
const {incidence,projective,cone,gray,tangram,weights,moments,threshold,scores,ringProfile}=require('../math/guide/experiments.js');
for(let d=3;d<=6;d++){
 const n=2**d,order=Array.from({length:n},(_,i)=>gray(i));
 assert.equal(new Set(order).size,n);
 for(let i=0;i<n;i++){
   const diff=order[i]^order[(i+1)%n];
   assert.ok(diff>0 && diff<n && (diff&(diff-1))===0);
 }
}
// Exact integer determinant of a full minor after dropping edges incident to 1.
function det(m){
 if(!m.length)return 1;
 return m[0].reduce((s,c,i)=>c?s+c*(i%2?-1:1)*det(m.slice(1).map(row=>row.filter((_,k)=>k!==i))):s,0);
}
for(const faces of [cone,projective]){
 const edges=incidence(faces);
 assert.equal(edges.size,15);
 const m=[...edges.keys()].filter(e=>e[0]!=='1').map(e=>faces.map(([a,b,c])=>Number(e===a+b)+Number(e===b+c)-Number(e===a+c)));
 assert.equal(Math.abs(det(m)),faces===cone?1:2);
 if(faces===projective)assert.ok([...edges.values()].every(s=>s.length===2));
}
const seen=new Set();
function allOrders(faces){
 let k=faces.join();if(seen.has(k)||!faces.length)return;
 seen.add(k);
 const moves=[...incidence(faces).values()].filter(a=>a.length===1);
 assert.ok(moves.length);
 for(const [tri] of moves)allOrders(faces.filter(s=>s!==tri));
}
allOrders(cone);assert.equal(seen.size,1023);
for(const q of [1,1.01,2]){
 const gap=moments(q).reduce((s,[x,y])=>s+(x-y)/4,0);
 if(q===1)assert.ok(Math.abs(gap)<1e-14);
 if(q===1.01)assert.ok(gap>1/4000000&&gap<1/1000000);
 if(q===2)assert.ok(gap<0);
}
for(let i=0;i<=50;i++)for(const closed of [true,false]){
 const m=i/10,r=weights(m,closed);
 let s=0,p=0,z=0;
 for(let a=0;a<8;a++){
  if((a&3)===3||(a&6)===6||(closed&&(a&5)===5))continue;
  const w=(a&2)?m:1,l=(a&1)+((a>>1)&1)+(a>>2);
  s+=w*l;p+=w*l*l;z+=w;
 }
 assert.ok(Math.abs(p/z-(s/z)**2-r.variance)<1e-12);
 assert.ok(r.bound<=r.variance+1e-12);
 assert.equal(Math.abs(r.bound-r.variance)<1e-12,closed||m===0);
}
for(let m=512;m<=2048;m++){
 const [c,s]=threshold(m);
 for(const [f,v] of [[2*m-7,c],[4*m-19,s]]){
  assert.ok(f*(1-2/m)**(v-1)<=1);
  assert.ok(f*(1-2/m)**(v-2)>1);
 }
}
// Independent tangram enumeration: start from partitions, compare all permutations.
function reference(w){
 if(w.length%2)return null;
 function arrange(parts,s){
  if(!parts.length)return s.slice(0,w.length/2)===s.slice(w.length/2);
  return parts.some((p,i)=>(s.length>=w.length/2||s.length+p.length<=w.length/2)&&arrange(parts.filter((_,j)=>i!==j),s+p));
 }
 let best=Infinity;
 for(let mask=1;mask<2**(w.length-1);mask++){
  const parts=[''];for(let i=0;i<w.length;i++){if(i&&mask&(1<<(i-1)))parts.push('');parts[parts.length-1]+=w[i]}
  if(parts.length-1<best&&arrange(parts,''))best=parts.length-1;
 }
 return isFinite(best)?best:null;
}
for(let n=1;n<=6;n++)for(let i=0;i<3**n;i++){
 const w=i.toString(3).padStart(n,'0'),r=tangram(w);
 assert.equal(r?.cuts??null,reference(w),w);
 if(r){
  assert.equal(r.pieces.join(''),w);assert.equal(r.order[0].join(''),r.order[1].join(''));
  assert.deepEqual(r.pieces.slice().sort(),r.order.flat().sort());
 }
}
// Appendix A.3, independently by colour. Each tested same-colour pair
// halves the 4⁴ bit assignments until all six links test the same colour.
const {links,linkCounts}=require('../math/guide/experiments.js');
assert.deepEqual(links,['AB','AC','AD','BC','BD','CD']);
const allEven=linkCounts(false),oddFirst=linkCounts(true);
assert.equal(allEven.length,64);
assert.equal(oddFirst.length,64);
for(let on=0;on<64;on++){
  let common=0,monochrome=0;
  for(let i=0;i<81;i++){
    const colours=i.toString(3).padStart(4,'0');
    let tested=0,bit=1;
    for(let a=0;a<4;a++)for(let b=a+1;b<4;b++,bit*=2){
      if((on&bit)&&colours[a]===colours[b])tested++;
    }
    if(tested===6)monochrome+=8;
    else common+=256/2**tested;
  }
  assert.equal(allEven[on],common+monochrome);
  assert.equal(oddFirst[on],common);
}
assert.deepEqual([allEven[63],oddFirst[63]],[6552,6528]);
console.log('Verified both parity blocks for all 64 sets of links.');
// Enumerate all partial choices with 0 = omitted, 1 = left, 2 = right.
for(let n=2;n<=12;n+=2){
  for(const pairs of [false,true]){
    const counts=Array(n+1).fill(0);
    for(let i=0;i<3**n;i++){
      const states=[];
      for(let j=0,v=i;j<n;j++,v=Math.floor(v/3))states.push(v%3);
      if(states.some((s,j)=>s===2&&states[pairs?(j^1):(j+1)%n]===1))continue;
      counts[states.filter(Boolean).length]++;
    }
    assert.deepEqual(ringProfile(n,pairs),counts);
  }
}
for(const [kind,v] of [['covered',6/5],['signed',26/25],['count',2/5]]){
  assert.ok(Math.abs(scores(1,false,kind).variance-v)<1e-12);
  for(const closed of [true,false])for(let i=0;i<=50;i++){
    const r=scores(i/10,closed,kind);
    assert.ok(r.variance>=r.bound-1e-12);
  }
}
console.log('Verified ring polynomials through 12 rows, three statistics, Gray cycles, two exact boundary ranks, every cone subcomplex, moments, weights, 1,537 thresholds and 1,092 words.');
