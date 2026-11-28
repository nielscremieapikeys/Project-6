// Optional read-only integration using the R4 reviewed wheels source pins.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {state,probe,hypothesis} from '../parts/arch-envelope-r4.js';
import * as hood from '../parts/002.js';
const blob=b=>createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex');
const files=[resolve(process.argv[2]),resolve(process.argv[3])],pins=['92ef1883562fcfbb90cadf9f9dea20f81b271392','ceb89fa5ea5ab6e00ccdbc0f4ec4fd47fa371cd4'];for(let i=0;i<2;i++)assert.equal(blob(readFileSync(files[i])),pins[i]);
const [rim,hub]=await Promise.all(files.map(p=>import(pathToFileURL(p))));const hg=hood.geometry(),raw=g=>createHash('sha256').update(Buffer.from(g.buffer)).digest('hex'),out={pin:'8ede406e4649a6d9e3aefe27e3cf7f7bf948dfd3',pins,node:process.version,hoodRaw:raw(hg),states:0,meshes:{},proxyWitnesses:[],note:'local 096 placement at hypothetical nominal rim pivot, no mounting claim; exact AABB lower-bound separation only, not real tire'};
const hlo=[Infinity,Infinity,Infinity],hhi=[-Infinity,-Infinity,-Infinity];for(let i=0;i<hg.length;i+=7)for(let k=0;k<3;k++){hlo[k]=Math.min(hlo[k],hg[i+k]);hhi[k]=Math.max(hhi[k],hg[i+k]);}
for(const side of ['left','right'])for(const [id,mod] of [['095',rim],['096',hub]]){const g=mod.geometry({side,space:'local'});assert.ok(g.every(Number.isFinite));let min=Infinity,checked=0;for(const deg of hypothesis.steerDeg)for(const h of hypothesis.heaveM){const q=state(rim.frame,side,deg,h),lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];for(let i=0;i<g.length;i+=7){const x=g[i],y=g[i+1],z=g[i+2];assert.ok(Math.abs(x)<=q.half+1e-7&&Math.hypot(y,z)<=q.radius+1e-7);const p=[q.center[0]+q.c*x+q.s*z,q.center[1]+y,q.center[2]-q.s*x+q.c*z];for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],p[k]);hi[k]=Math.max(hi[k],p[k]);}checked++;}const sep=Math.hypot(...lo.map((x,k)=>Math.max(x-hhi[k],hlo[k]-hi[k],0)));min=Math.min(min,sep);if(id==='095'){out.states++;const a=probe(hg,q);if(a.insideVertexOccurrences||a.possibleTriangles)out.proxyWitnesses.push({side,deg,heave:h,...a});}}out.meshes[id+'/'+side]={triangles:g.length/21,raw:raw(g),checkedVertexOccurrences:checked,minAabbSeparationM:min};}
assert.equal(out.states,42);for(const side of ['left','right']){const p=out.proxyWitnesses.find(x=>x.side===side&&Math.abs(x.deg)===30&&x.heave===.05);assert.equal(p.insideVertexOccurrences,42);}
assert.equal(raw(hood.geometry()),out.hoodRaw);console.log(JSON.stringify(out,null,2));
