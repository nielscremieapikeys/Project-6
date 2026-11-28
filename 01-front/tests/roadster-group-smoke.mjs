import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {groupEntries,loadGroup,combine} from '../parts/group.js';
import {part as nose} from '../parts/001.js';
import {surface as hood} from '../parts/002.js';
import {surface as left} from '../parts/003-approved.js';
import {surface as right} from '../parts/004.js';
import {surface as cheek} from '../parts/005.js';
const reg=JSON.parse(readFileSync(new URL('../parts/approvals.json',import.meta.url)));
const hash=b=>createHash('sha256').update(b).digest('hex');
const entries=groupEntries(reg,1);assert.equal(entries.length,5);
const incomplete={...reg,approved:reg.approved.filter(a=>a.id!=='005')};
assert.equal(groupEntries(incomplete,1),null);
let calls=0;await assert.rejects(loadGroup(incomplete,1,async()=>{calls++;throw Error('must not load');}),/nog niet volledig/);assert.equal(calls,0);
assert.equal(groupEntries(reg,6),null);assert.equal(groupEntries(reg,2),null);
const inputs=Array.from({length:5},(_,i)=>new Float32Array(21).fill(i+1));const joined=combine(inputs);for(let i=0;i<5;i++)assert.deepEqual(joined.subarray(i*21,(i+1)*21),inputs[i]);
const fake=await loadGroup(reg,1,async()=>({geometry:()=>inputs[calls++]}));assert.deepEqual(fake,joined);
const originalReg={...reg,approved:reg.approved.map(({activeEntry,...a})=>a)};
const actual=await loadGroup(originalReg,1);let offset=0;
for(const a of entries){
 assert.equal(hash(readFileSync(new URL('../parts/'+a.id+'.js',import.meta.url))),a.sha256);
 for(const [f,h] of Object.entries(a.lockedSources||{}))assert.equal(hash(readFileSync(new URL('../parts/'+f,import.meta.url))),h);
 const m=(await import('../parts/'+(a.entry||a.id+'.js'))).geometry();
 if(a.geometrySha256)assert.equal(hash(Buffer.from(m.buffer)),a.geometrySha256);
 assert.deepEqual(actual.subarray(offset,offset+m.length),m);offset+=m.length;
}
assert.equal(offset,actual.length);assert.equal(hash(Buffer.from(actual.buffer)),reg.groupReview.geometrySha256);
let maxError=0;
const compare=(a,b)=>{maxError=Math.max(maxError,Math.hypot(...a.map((x,i)=>x-b[i])));};
for(let i=0;i<=48;i++){let t=i/48;compare(hood(0,t),nose.hoodConnection.left.map((v,j)=>v+(nose.hoodConnection.right[j]-v)*t));compare(hood(t,0),left(t,0));compare(hood(t,1),right(t,0));compare(left(t,1),cheek(t,0));}
assert.ok(maxError<1e-9);
console.log('Group 1–5: actual mesh slices unchanged, 196 matching seam samples, all approval hashes verified. Triangles:',actual.length/21,'max seam deviation (m):',maxError);
