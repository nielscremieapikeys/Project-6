import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
import {surface as left,geometry as lmesh} from '../parts/003-approved.js';
import {surface as right,geometry as rmesh} from '../parts/004.js';
import {surface as hood} from '../parts/002.js';
const hash=b=>createHash('sha256').update(b).digest('hex'),r=JSON.parse(readFileSync(new URL('../parts/approvals.json',import.meta.url)));
for(let a of r.approved){assert.equal(hash(readFileSync(new URL('../parts/'+a.id+'.js',import.meta.url))),a.sha256);for(let [f,h] of Object.entries(a.lockedSources||{}))assert.equal(hash(readFileSync(new URL('../parts/'+f,import.meta.url))),h);}
assert.equal(hash(Buffer.from(lmesh().buffer)),r.approved[2].geometrySha256);
for(let i=0;i<=48;i++){let u=i/48;for(let j=0;j<=16;j++){let a=left(u,j/16),b=right(u,j/16);assert.deepEqual(b,[-a[0],a[1],a[2]]);}assert.deepEqual(right(u,0),hood(u,1));}
const a=lmesh(),b=rmesh();assert.equal(a.length,b.length);
for(let i=0;i<b.length;i+=21){for(let j=0;j<3;j++){let k=i+[0,14,7][j];for(let m=0;m<7;m++)assert.equal(b[i+7*j+m],a[k+m]*(m===0||m===3?-1:1));}}
console.log('004: exact mirror of B; 49 seam points; winding and all approved hashes verified.');
