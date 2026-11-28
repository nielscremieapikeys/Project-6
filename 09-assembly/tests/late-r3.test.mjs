// node 09-assembly/tests/late-r3.test.mjs <snapshot-root>
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
const root=process.argv[2];if(!root)throw Error('snapshot root required');
const inv=JSON.parse(readFileSync(new URL('../LATEST_OBSERVED_R3.json',import.meta.url),'utf8'));
const digest=x=>createHash('sha256').update(x).digest('hex');
for(const e of [...inv.reviewedSources,inv.newCandidate,{...inv.sharedProposal,observedHead:inv.sharedProposal.head}]){if(digest(readFileSync(resolve(root,e.observedHead,e.path)))!==e.sha256)throw Error('hash mismatch '+e.path)}
const e=inv.reviewedSources.find(e=>e.id==='113'),n=inv.newCandidate;const orig=await import(pathToFileURL(resolve(root,e.observedHead,e.path)).href),floor=await import(pathToFileURL(resolve(root,n.observedHead,n.path)).href);
function inspectFloor(mod,orig,digest){const passed=[],measurements={},test=(n,b)=>{if(!b)throw Error("FAIL "+n);passed.push(n)};const bytes=b=>new Uint8Array(b.buffer,b.byteOffset,b.byteLength);const before=["A","B"].map(v=>digest(bytes(orig.geometry(v))));for(const v of ["A","B"])for(const h of ["retain","r2-top"]){const name=v+"-"+h,b=mod.geometry(v,h),c=mod.candidate(v,h);test(name+" finite mesh",b instanceof Float32Array&&b.length>0&&b.length%21===0&&b.every(Number.isFinite));let lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity],norm=0;for(let i=0;i<b.length;i+=7){for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],b[i+j]);hi[j]=Math.max(hi[j],b[i+j])}norm=Math.max(norm,Math.abs(Math.hypot(b[i+3],b[i+4],b[i+5])-1))}test(name+" footprint bounds",lo[2]>=-1-1e-7&&hi[2]<=.95+1e-7&&lo[0]>=-.7-1e-7&&hi[0]<=.7+1e-7);test(name+" normals and not selected",norm<1e-5&&c.selected===false);measurements[name]={triangles:b.length/21,min:lo,max:hi,sha256:digest(bytes(b))}}
test("R1 source geometry preserved",["A","B"].every((v,i)=>digest(bytes(orig.geometry(v)))===before[i]));test("R3 is not activated",mod.part.activatable===false&&mod.part.variantSelected===null);return {passed,measurements}}
const result=inspectFloor(floor,orig,digest);for(const p of result.passed)console.log('PASS '+p);console.log(JSON.stringify(result.measurements,null,2));
