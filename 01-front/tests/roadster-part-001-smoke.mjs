import assert from 'node:assert/strict';
import {part,geometry} from '../parts/001.js';
const v=geometry(),lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity],edges=new Map();
for(let i=0;i<v.length;i+=7){assert.ok(v.subarray(i,i+7).every(Number.isFinite));assert.ok(Math.abs(Math.hypot(...v.subarray(i+3,i+6))-1)<1e-6);for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],v[i+j]);hi[j]=Math.max(hi[j],v[i+j]);}}
for(let i=0;i<v.length;i+=21){const keys=[0,7,14].map(k=>Array.from(v.subarray(i+k,i+k+3)).map(x=>x.toFixed(6)).join(','));for(let j=0;j<3;j++){let key=[keys[j],keys[(j+1)%3]].sort().join('|');edges.set(key,(edges.get(key)||0)+1);}}
assert.ok([...edges.values()].every(x=>x===2),'closed manifold');
for(let [j,d] of [[0,part.dimensions.width],[1,part.dimensions.height],[2,part.dimensions.depth]])assert.ok(Math.abs(hi[j]-lo[j]-d)<1e-6);
assert.equal(part.status,'awaiting-review');
console.log('Part 001: closed mesh, correct bounds and normals; pending approval.',{triangles:v.length/21,lo,hi});
