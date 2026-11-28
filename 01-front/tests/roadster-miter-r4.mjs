import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as a from '../parts/007-r1.js';
import * as m from '../parts/if01-miter-r4.js';
import {geometry as hood} from '../parts/002.js';
import {surface as diag} from '../parts/003-r3.js';
import {surface as cheek} from '../parts/005-r2.js';
const hash=g=>createHash('sha256').update(Buffer.from(g.buffer)).digest('hex'),key=p=>Array.from(p).join(','),dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
function mesh(g){const edges=new Map();let minArea=Infinity;for(let i=0;i<g.length;i+=21){let p=[0,7,14].map(j=>Array.from(g.subarray(i+j,i+j+3))),u=p[1].map((x,k)=>x-p[0][k]),v=p[2].map((x,k)=>x-p[0][k]),c=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];minArea=Math.min(minArea,Math.hypot(...c)/2);for(let j=0;j<3;j++){const k=[key(p[j]),key(p[(j+1)%3])].sort().join('|');edges.set(k,(edges.get(k)||0)+1);}for(const j of [0,7,14])assert.ok(Math.abs(Math.hypot(...g.subarray(i+j+3,i+j+6))-1)<1e-5);}assert.ok(g.every(Number.isFinite)&&minArea>0);return {triangles:g.length/21,minAreaM2:minArea,boundaryEdges:[...edges.values()].filter(n=>n===1).length,nonManifoldEdges:[...edges.values()].filter(n=>n>2).length};}
const results={aperture:{},miter:{},baselineHoodHash:hash(hood())};
for(const v of ['A','B']){const g=a.geometry(v),r=mesh(g);assert.equal(r.triangles,384);assert.equal(r.boundaryEdges,384);assert.equal(r.nonManifoldEdges,0);assert.equal(dist(a.contour(v,0),a.contour(v,1)),0);assert.throws(()=>a.geometry('bad'));let min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(let i=0;i<g.length;i+=7)for(let j=0;j<3;j++){min[j]=Math.min(min[j],g[i+j]);max[j]=Math.max(max[j],g[i+j]);}results.aperture[v]={...r,hash:hash(g),boundsM:{min,max}};}
assert.deepEqual(a.datums().noseLeft,[-.62,.472,-2.235]);assert.deepEqual(a.datums().hoodLeft,[-.62,.488,-2.19]);assert.equal(dist(a.datums().diagCheekTip,a.datums().cheekTip),0);
let min=Infinity,max=0,seam=0;for(const u of m.grid().us){const p=diag(u,1);seam=Math.max(seam,dist([p[0],p[1]-.004,p[2]],m.inner(u,0)));for(const v of m.grid().vs){const t=m.thickness(u,v);min=Math.min(min,t);max=Math.max(max,t);}}
assert.ok(min>0&&seam<1e-9);results.thickness={minProjectedM:min,maxProjectedM:max,innerSeamM:seam,gridSamples:m.grid().us.length*m.grid().vs.length};
for(const [id,n] of [['003-r3',24],['004-r2',24],['005-r2',36],['006',36]]){const old=(await import('../parts/'+id+'.js')).geometry(),g=m.geometry(id),r=mesh(g);assert.equal(r.boundaryEdges,0);assert.equal(r.nonManifoldEdges,0);let count=0;for(let i=0;i<4*98*n;i++)if(i%4<2){assert.deepEqual(g.subarray(i*21,i*21+21),old.subarray(i*21,i*21+21));count++;}results.miter[id]={...r,outerTrianglesExactlyPreserved:count,oldHash:hash(old),candidateHash:hash(g)};}
console.log(JSON.stringify(results,null,2));
