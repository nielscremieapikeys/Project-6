import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
import {loadCandidate,loadGroup} from '../parts/group.js';
import {part as nose} from '../parts/001.js';
import {surface as diag,geometry as dmesh} from '../parts/003-r3.js';
import {surface as cheek,geometry as cmesh} from '../parts/005-r2.js';
import {surface as oldDiag} from '../parts/003-approved.js';
import {surface as oldCheek} from '../parts/005.js';
const reg=JSON.parse(readFileSync(new URL('../parts/approvals.json',import.meta.url))),hash=b=>createHash('sha256').update(b).digest('hex');
assert.deepEqual(diag(0,0),nose.frontEdge.left);
assert.equal(diag(0,1)[2],nose.frontEdge.left[2]);
for(let i=0;i<=100;i++)assert.deepEqual(diag(i/100,1),cheek(i/100,0));
for(let i=35;i<=100;i++){let t=i/100,u=.06+.94*t;for(let v of [0,.25,.38,.75,1]){assert.ok(Math.hypot(...diag(u,v).map((x,j)=>x-oldDiag(t,v)[j]))<1e-10);assert.ok(Math.hypot(...cheek(u,v).map((x,j)=>x-oldCheek(t,v)[j]))<1e-10);}}
for(const v of [dmesh(),cmesh()]){
 assert.ok(v.every(Number.isFinite));
 const edges=new Map();
 for(let i=0;i<v.length;i+=7)assert.ok(Math.abs(Math.hypot(...v.subarray(i+3,i+6))-1)<1e-5);
 for(let i=0;i<v.length;i+=21){let keys=[0,7,14].map(k=>Array.from(v.subarray(i+k,i+k+3)).map(x=>x.toFixed(7)).join(','));for(let j=0;j<3;j++){let k=[keys[j],keys[(j+1)%3]].sort().join('|');edges.set(k,(edges.get(k)||0)+1);}}
 assert.ok([...edges.values()].every(x=>x===2),'closed mesh');
}
assert.equal(hash(Buffer.from((await loadGroup({...reg,approved:reg.approved.map(({activeEntry,...a})=>a)},1)).buffer)),reg.groupReview.geometrySha256);
assert.equal(hash(Buffer.from((await loadCandidate(reg,1)).buffer)),reg.groupReview.candidate.geometrySha256);
console.log('Front tips aligned, 101 matching shared-edge points, original surfaces preserved outside local region, closed revised meshes and old/new group hashes verified.');
