import assert from 'node:assert/strict';
import {surface as original,geometry as old} from '../parts/003.js';
import {surface,geometry} from '../parts/003-variants.js';
assert.deepEqual(geometry(0),old());
for(let mm of [0,3,6]){
 for(let i=0;i<=48;i++)for(let v of [0,1])assert.deepEqual(surface(i/48,v,mm),original(i/48,v));
 for(let i=0;i<=16;i++)for(let u of [0,1])assert.deepEqual(surface(u,i/16,mm),original(u,i/16));
 assert.ok(Math.abs(surface(.5,.5,mm)[1]-original(.5,.5)[1]-mm/1000)<1e-12);
 let v=geometry(mm),edges=new Map();
 for(let i=0;i<v.length;i+=7){assert.ok(v.subarray(i,i+7).every(Number.isFinite));assert.ok(Math.abs(Math.hypot(...v.subarray(i+3,i+6))-1)<1e-6);}
 for(let i=0;i<v.length;i+=21){let keys=[0,7,14].map(k=>Array.from(v.subarray(i+k,i+k+3)).map(x=>x.toFixed(6)).join(','));for(let j=0;j<3;j++){let key=[keys[j],keys[(j+1)%3]].sort().join('|');edges.set(key,(edges.get(key)||0)+1);}}
 assert.ok([...edges.values()].every(x=>x===2));
}
console.log('A unchanged; B and C exact +3/+6 mm; all boundary samples identical; all meshes closed.');
