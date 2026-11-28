import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {part as nose} from '../parts/001.js';
import {part,geometry,surface} from '../parts/002.js';
const reg=JSON.parse(readFileSync(new URL('../parts/approvals.json',import.meta.url)));
assert.equal(createHash('sha256').update(readFileSync(new URL('../parts/001.js',import.meta.url))).digest('hex'),reg.approved[0].sha256);
for(let i=0;i<=40;i++){let t=i/40,p=surface(0,t),a=nose.hoodConnection.left,b=nose.hoodConnection.right;for(let j=0;j<3;j++)assert.ok(Math.abs(p[j]-(a[j]+(b[j]-a[j])*t))<1e-9);}
const v=geometry(),edges=new Map();
for(let i=0;i<v.length;i+=7){assert.ok(v.subarray(i,i+7).every(Number.isFinite));assert.ok(Math.abs(Math.hypot(...v.subarray(i+3,i+6))-1)<1e-6);}
for(let i=0;i<v.length;i+=21){let keys=[0,7,14].map(k=>Array.from(v.subarray(i+k,i+k+3)).map(x=>x.toFixed(6)).join(','));for(let j=0;j<3;j++){let key=[keys[j],keys[(j+1)%3]].sort().join('|');edges.set(key,(edges.get(key)||0)+1);}}
assert.ok([...edges.values()].every(x=>x===2),'closed manifold');
assert.equal(part.status,'awaiting-review');
console.log('002: closed mesh, 41 matching seam points, 001 unchanged:',v.length/21,'triangles');
