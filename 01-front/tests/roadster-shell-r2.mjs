import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const EPS=1e-7,CELL=.04;
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>a.map(x=>x/Math.hypot(...a));
function tri(p){const e=p.map((a,i)=>sub(p[(i+1)%3],a));return {p,e,n:unit(cross(e[0],e[1])),lo:[0,1,2].map(i=>Math.min(...p.map(a=>a[i]))),hi:[0,1,2].map(i=>Math.max(...p.map(a=>a[i])))};}
function overlap(a,b){return a.lo.every((x,i)=>x<=b.hi[i]+EPS&&b.lo[i]<=a.hi[i]+EPS)}
function separated(a,b,axis){const n=Math.hypot(...axis);if(n<1e-12)return false;const x=a.p.map(p=>dot(p,axis)),y=b.p.map(p=>dot(p,axis));return Math.max(...x)<Math.min(...y)-EPS*n||Math.max(...y)<Math.min(...x)-EPS*n;}
// SAT includes in-plane axes for coplanar triangles. Contact is not volumetric penetration.
function contact(a,b){if(!overlap(a,b))return false;const axes=[a.n,b.n,...a.e.flatMap(x=>b.e.map(y=>cross(x,y))),...a.e.map(x=>cross(a.n,x)),...b.e.map(x=>cross(b.n,x))];return !axes.some(x=>separated(a,b,x));}
// Strict segment/triangle crossing: excludes endpoints, edges and coplanar contacts.
function strict(a,b){for(let i=0;i<3;i++){const p=a.p[i],q=a.p[(i+1)%3],d=sub(q,p),e1=sub(b.p[1],b.p[0]),e2=sub(b.p[2],b.p[0]),h=cross(d,e2),det=dot(e1,h);if(Math.abs(det)<1e-14)continue;const s=sub(p,b.p[0]),u=dot(s,h)/det,r=cross(s,e1),v=dot(d,r)/det,t=dot(e2,r)/det;if(u>1e-6&&v>1e-6&&u+v<1-1e-6&&t>1e-6&&t<1-1e-6)return true;}return false;}
function* cells(t){const a=t.lo.map(x=>Math.floor((x-EPS)/CELL)),b=t.hi.map(x=>Math.floor((x+EPS)/CELL));for(let i=a[0];i<=b[0];i++)for(let j=a[1];j<=b[1];j++)for(let k=a[2];k<=b[2];k++)yield `${i},${j},${k}`;}
function mesh(g){return Array.from({length:g.length/21},(_,i)=>tri([0,7,14].map(j=>Array.from(g.subarray(i*21+j,i*21+j+3)))));}
function index(ts){const m=new Map();ts.forEach((t,i)=>{for(const k of cells(t)){if(!m.has(k))m.set(k,[]);m.get(k).push(i)}});return m;}
function check(a,b,idx){let candidates=0,contacts=0,crossings=0;const examples=[];for(let i=0;i<a.length;i++){const t=a[i],ids=new Set();for(const k of cells(t))for(const j of idx.get(k)||[])ids.add(j);for(const j of ids){const u=b[j];if(!overlap(t,u))continue;candidates++;if(!contact(t,u))continue;contacts++;if(strict(t,u)||strict(u,t)){crossings++;if(examples.length<3)examples.push({triangleA:i,triangleB:j,centroidA:[0,1,2].map(k=>t.p.reduce((s,p)=>s+p[k],0)/3)});}}}return {candidates,contacts,crossings,examples};}
const flat=tri([[0,0,0],[1,0,0],[0,1,0]]),crossing=tri([[.2,.2,-1],[.2,.2,1],[.7,.2,1]]),touch=tri([[0,0,0],[1,0,0],[0,-1,0]]),apart=tri([[2,0,0],[3,0,0],[2,1,0]]);
assert.ok(contact(flat,crossing)&&strict(crossing,flat));assert.ok(contact(flat,touch)&&!strict(flat,touch)&&!strict(touch,flat));assert.ok(!contact(flat,apart));
const names=['001','002','003-r3','004','004-r2','005-r2','006'];const data={};for(const n of names){const g=(await import(`../parts/${n}.js`)).geometry();const t=mesh(g);data[n]={t,idx:index(t),hash:createHash('sha256').update(Buffer.from(g.buffer)).digest('hex')};}
const pairs={};for(const group of [['001','002','003-r3','004','005-r2','006'],['001','002','003-r3','004-r2','005-r2','006']])for(let i=0;i<group.length;i++)for(let j=i+1;j<group.length;j++){const a=group[i],b=group[j],key=a+'/'+b;if(!pairs[key])pairs[key]=check(data[a].t,data[b].t,data[b].idx);}
console.log(JSON.stringify({method:'triangle SAT + strict edge crossings; no containment/self test',epsilonM:EPS,cellM:CELL,hashes:Object.fromEntries(names.map(n=>[n,data[n].hash])),pairs},null,2));
