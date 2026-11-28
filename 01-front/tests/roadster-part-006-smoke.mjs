import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
import {surface as left,geometry as lg} from '../parts/005-r2.js';
import {surface as right,geometry as rg} from '../parts/006.js';
import {surface as adjacent} from '../parts/004-r2.js';
import {surface as oldAdjacent} from '../parts/004.js';
import {loadGroup} from '../parts/group.js';
const reg=JSON.parse(readFileSync(new URL('../parts/approvals.json',import.meta.url))),hash=b=>createHash('sha256').update(b).digest('hex');
assert.equal(reg.approved.length,5);assert.equal(reg.groupReview.status,'approved');
assert.equal(hash(Buffer.from((await loadGroup(reg,1)).buffer)),reg.groupReview.candidate.geometrySha256);
let oldGap=0;
for(let i=0;i<=100;i++){
 const u=i/100;
 assert.deepEqual(right(u,0),adjacent(u,1));
 for(let j=0;j<=20;j++){const a=left(u,j/20);assert.deepEqual(right(u,j/20),[-a[0],a[1],a[2]]);}
 if(i===0)oldGap=Math.hypot(...right(0,0).map((x,j)=>x-oldAdjacent(0,1)[j]));
}
assert.ok(oldGap>.04);
const a=lg(),b=rg();assert.equal(a.length,b.length);assert.ok(b.every(Number.isFinite));
for(let i=0;i<b.length;i+=21)for(let j=0;j<3;j++)for(let k=0;k<7;k++)assert.equal(b[i+j*7+k],a[i+[0,14,7][j]+k]*(k===0||k===3?-1:1));
console.log('Part 006: exact mirror, 101 matched points with proposed 004 revision; old mismatch mm',oldGap*1000,'triangles',b.length/21);
