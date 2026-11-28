import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import * as d from '../parts/004-r2.js';
import * as c from '../parts/006.js';
import * as old from '../parts/004.js';
import * as hood from '../parts/002.js';
import {normalAt} from '../parts/corner-revision.js';
const reg=JSON.parse(readFileSync(new URL('../parts/approvals.json',import.meta.url)));
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dist=(a,b)=>Math.hypot(...sub(a,b));
const hash=g=>createHash('sha256').update(Buffer.from(g.buffer)).digest('hex');
const us=[...Array.from({length:1001},(_,i)=>i/1000),.06/9,.06,.06+.94*.28,.06+.94*.32,.06+.94*.72];
let gap=0,hoodGap=0,angle=0;
for(const u of us){gap=Math.max(gap,dist(d.surface(u,1),c.surface(u,0)));hoodGap=Math.max(hoodGap,dist(hood.surface(u,1),d.surface(.06+.94*u,0)));const a=normalAt(d.surface,u,1),b=normalAt(c.surface,u,0);angle=Math.max(angle,Math.acos(Math.max(-1,Math.min(1,a.reduce((s,x,i)=>s+x*b[i],0))))*180/Math.PI);}
assert.ok(gap<=1e-9&&hoodGap<=1e-9);
const dg=d.geometry(),cg=c.geometry();
assert.equal(hash(dg),reg.current.relatedRevision.geometrySha256);
assert.equal(hash(cg),'8182ae3e6c65709dcba7010d4dd87f517563460d8ffc10acd9e55d788c2cf2d5');
for(const g of [dg,cg]){assert.ok(g instanceof Float32Array&&g.length%21===0&&g.every(Number.isFinite));const edges=new Map();for(let i=0;i<g.length;i+=7)assert.ok(Math.abs(Math.hypot(...g.subarray(i+3,i+6))-1)<1e-5);for(let i=0;i<g.length;i+=21){const k=[0,7,14].map(j=>Array.from(g.subarray(i+j,i+j+3)).map(x=>x.toFixed(7)).join(','));assert.equal(new Set(k).size,3);for(let j=0;j<3;j++){const e=[k[j],k[(j+1)%3]].sort().join('|');edges.set(e,(edges.get(e)||0)+1);}}assert.ok([...edges.values()].every(n=>n===2));}
// Both mesh generators use this exact u grid. Verify every rounded seam vertex is present in both meshes.
const grid=[0,.06/9,.06,...Array.from({length:96},(_,i)=>.06+.94*(i+1)/96)];
const keys=g=>new Set(Array.from({length:g.length/7},(_,i)=>Array.from(g.subarray(i*7,i*7+3)).join(',')));
const a=keys(dg),b=keys(cg);for(const u of grid){const k=Array.from(Float32Array.from(d.surface(u,1))).join(',');assert.ok(a.has(k)&&b.has(k),'missing mesh seam vertex');}
const oldGap=dist(old.surface(0,1),c.surface(0,0));assert.ok(oldGap>.04);
console.log(JSON.stringify({samples:us.length,maxGapM:gap,hoodGapM:hoodGap,meshSharedVertices:grid.length,oldTipGapM:oldGap,maxNormalAngleDeg:angle,hash004r2:hash(dg),hash006:hash(cg)},null,2));
