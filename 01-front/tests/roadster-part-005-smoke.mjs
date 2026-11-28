import assert from 'node:assert/strict';
import {surface as left} from '../parts/003-approved.js';
import {surface,geometry} from '../parts/005.js';
import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
const reg=JSON.parse(readFileSync(new URL('../parts/approvals.json',import.meta.url))),hash=b=>createHash('sha256').update(b).digest('hex');
for(let a of reg.approved){assert.equal(hash(readFileSync(new URL('../parts/'+a.id+'.js',import.meta.url))),a.sha256);for(let [f,h] of Object.entries(a.lockedSources||{}))assert.equal(hash(readFileSync(new URL('../parts/'+f,import.meta.url))),h);}
for(let i=0;i<=48;i++)assert.deepEqual(surface(i/48,0),left(i/48,1));
const v=geometry(),edges=new Map();for(let i=0;i<v.length;i+=7){assert.ok(v.subarray(i,i+7).every(Number.isFinite));assert.ok(Math.abs(Math.hypot(...v.subarray(i+3,i+6))-1)<1e-6);assert.ok(v[i]>=-1.000001);}
for(let i=0;i<v.length;i+=21){let keys=[0,7,14].map(k=>Array.from(v.subarray(i+k,i+k+3)).map(x=>x.toFixed(6)).join(','));for(let j=0;j<3;j++){let key=[keys[j],keys[(j+1)%3]].sort().join('|');edges.set(key,(edges.get(key)||0)+1);}}
assert.ok([...edges.values()].every(x=>x===2));console.log('005: 49 matched boundary points, closed mesh, 4 approvals unchanged, triangles',v.length/21);
