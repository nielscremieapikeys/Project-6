import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
import {surface as hood} from '../parts/002.js';
import {surface,geometry,part} from '../parts/003.js';
const r=JSON.parse(readFileSync(new URL('../parts/approvals.json',import.meta.url)));
for(let a of r.approved)assert.equal(createHash('sha256').update(readFileSync(new URL('../parts/'+a.id+'.js',import.meta.url))).digest('hex'),a.sha256);
for(let i=0;i<=48;i++)assert.deepEqual(surface(i/48,0),hood(i/48,0));
for(let [u,p] of [[0,part.outerFront],[1,part.outerRear]])for(let j=0;j<3;j++)assert.ok(Math.abs(surface(u,1)[j]-p[j])<1e-9);
const v=geometry(),edges=new Map();
for(let i=0;i<v.length;i+=7){assert.ok(v.subarray(i,i+7).every(Number.isFinite));assert.ok(Math.abs(Math.hypot(...v.subarray(i+3,i+6))-1)<1e-6);}
for(let i=0;i<v.length;i+=21){let keys=[0,7,14].map(k=>Array.from(v.subarray(i+k,i+k+3)).map(x=>x.toFixed(6)).join(','));for(let j=0;j<3;j++){let key=[keys[j],keys[(j+1)%3]].sort().join('|');edges.set(key,(edges.get(key)||0)+1);}}
assert.ok([...edges.values()].every(x=>x===2));console.log('003: 49 exact seam points, closed mesh, 001 and 002 hashes unchanged; triangles',v.length/21);
