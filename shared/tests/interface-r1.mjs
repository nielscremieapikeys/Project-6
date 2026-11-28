// Proposed checks; read-only imports of front modules. Run from repo: node shared/tests/interface-r1.mjs
import assert from 'node:assert/strict';
import {surface as hood} from '../../01-front/parts/002.js';
import {surface as diag} from '../../01-front/parts/003-r3.js';
import {surface as right} from '../../01-front/parts/004.js';
import {surface as rightCandidate} from '../../01-front/parts/004-r2.js';
import {surface as cheek} from '../../01-front/parts/005-r2.js';
import {surface as cheekCandidate} from '../../01-front/parts/006.js';
import {normalAt} from '../../01-front/parts/corner-revision.js';
const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const near=(a,b)=>assert.ok(dist(a,b)<=1e-9,JSON.stringify({a,b}));
let maxAngle=0;
for (const t of [...Array.from({length:1001},(_,i)=>i/1000),.06/9,.06,.38]) {
 near(hood(t,0),diag(.06+.94*t,0));
 near(hood(t,1),right(t,0));
 near(hood(t,1),rightCandidate(.06+.94*t,0));
 near(diag(t,1),cheek(t,0));
 near(rightCandidate(t,1),cheekCandidate(t,0));
 const a=normalAt(diag,t,1),b=normalAt(cheek,t,0);
 const angle=Math.acos(Math.max(-1,Math.min(1,a.reduce((s,x,i)=>s+x*b[i],0))))*180/Math.PI;
 maxAngle=Math.max(maxAngle,angle);
}
near(hood(0,0),[-.62,.488,-2.19]);near(hood(0,1),[.62,.488,-2.19]);
near(cheek(1,.38),[-.997,.724,-1.628]);near(cheek(1,1),[-.997,.19,-2]);
assert.ok(Math.abs(dist(right(0,1),cheekCandidate(0,0))-.08949301648732148)<1e-9);
assert.ok(Math.abs(1.478-(-1.411)-2.889)<1e-9);
assert.ok(maxAngle>25); // diagnostic of existing non-G1, not an acceptance threshold
console.log({maxAngleDegrees:maxAngle,status:'analytical edges checked; no physical clearance or render approval'});
