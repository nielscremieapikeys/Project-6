// Usage: node 09-assembly/tests/studies.test.mjs /absolute/read-only/snapshot-root
// Each source at snapshot-root/<commit>/<original repo path>. Verify hashes before import.
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {validateStudies} from '../parts/study-validator.js';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
const inv=JSON.parse(read('09-assembly/STUDIES_R2.json')),m=JSON.parse(read('09-assembly/MANIFEST.json'));
const root=process.argv[2];if(!root)throw Error('provide read-only snapshot root');
const get=s=>readFileSync(resolve(root,s.commit,s.path),'utf8');
const digest=x=>createHash('sha256').update(x).digest('hex');
function studyTests(inv,manifest,read,digest,validateStudies){
 const results=[],test=(n,b)=>{if(!b)throw Error("FAIL "+n);results.push(n)},clone=x=>JSON.parse(JSON.stringify(x));const base=validateStudies(inv,manifest,read,digest);test("seven pinned study sources verified; zero active",!base.errors.length&&!base.active.length&&!base.productionReady);
 for(const [n,mut] of [["duplicate study",x=>x.studies[1]=x.studies[0]],["missing study",x=>x.studies.pop()],["study activation",x=>x.studies[0].status="approved"],["study path traversal",x=>x.studies[0].path="../027.js"],["study hash mismatch",x=>x.studies[0].sha256="0".repeat(64)]]){const x=clone(inv);mut(x);test(n,validateStudies(x,manifest,read,digest).errors.length>0)}
 test("missing external source",validateStudies(inv,manifest,()=>{throw Error("missing")},digest).errors.length===7);return results
}
function inspectModules(mods,digest){
 const report={},passes=[],test=(name,ok)=>{if(!ok)throw Error("FAIL "+name);passes.push(name)};
 function mesh(id,b){test(id+" real mesh finite stride",b instanceof Float32Array&&b.length>0&&b.length%21===0&&b.every(Number.isFinite));const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];let maxNormalError=0;for(let i=0;i<b.length;i+=7){for(let j=0;j<3;j++){min[j]=Math.min(min[j],b[i+j]);max[j]=Math.max(max[j],b[i+j])}maxNormalError=Math.max(maxNormalError,Math.abs(Math.hypot(b[i+3],b[i+4],b[i+5])-1))}test(id+" real normals",maxNormalError<1e-5);report[id]={triangles:b.length/21,min,max,maxNormalError,geometrySha256:digest(new Uint8Array(b.buffer,b.byteOffset,b.byteLength))};return b}
 const a=mods["027"],b=mods["043"],c=mods["057"],w=mods["095"],f=mods["113"],p=mods["128"],n=mods["139"];
 for(const [id,mod] of [["027",a],["043",b],["057",c],["095",w],["113",f]])test(id+" actual module ID",mod.part.id===id);
 mesh("027-A",a.geometry("A"));mesh("027-B",a.geometry("B"));mesh("043-A",b.geometry("A"));mesh("043-B",b.geometry("B"));mesh("057",c.geometry());const rim=mesh("095-vehicle",w.geometry());const local=mesh("095-local",w.geometry({space:"local"}));mesh("113-A",f.geometry("A"));mesh("113-B",f.geometry("B"));
 const pivot=w.part.pivots.left;let delta=0;for(let i=0;i<rim.length;i+=7)for(let j=0;j<3;j++)delta=Math.max(delta,Math.abs(rim[i+j]-local[i+j]-pivot[j]));test("095 vehicle/local actual mesh offset once",delta<2e-7);test("139 actual pivot matches 095",pivot.every((v,i)=>v===n.mock.left[i]));test("139 real forward rotation sign",n.deltaAngle(1,w.frame.tireRadius)<0);const v=Array.from(rim.slice(0,3)),rot=n.transformPoint(v,pivot,.5),back=n.transformPoint(rot,pivot,-.5);test("095/139 real mesh vertex round trip",back.every((x,i)=>Math.abs(x-v[i])<1e-10));test("139 caliper separate",n.bindings(n.createState(1,1),w.part.pivots).left.caliper.spinAngleRad===0);
 test("128 actual rim stays legacy despite paint request",p.resolveDraw({vertices:rim},{enabled:true,materialId:p.material.materialId,zone:"silver-paint"}).path==="legacy");
 const gap=Math.hypot(...a.shoulder(1,"A").map((v,i)=>v-c.surface(0,0)[i]));report.cross={endpointDistanceM:gap,stationsDiffer:true,rimLocalOffsetMaxM:delta,forwardSpinRadPerM:n.deltaAngle(1,w.frame.tireRadius)};test("027/057 endpoints not falsely joined",gap>.1);test("043 A follows actual datum",b.lower("A",.5).every((x,i)=>x===b.datum(.5)[i]));return {passes,report}
}
for(const t of studyTests(inv,m,get,digest,validateStudies))console.log('PASS '+t);
const mods={};for(const s of inv.studies){const source=get(s);if(digest(source)!==s.sha256)throw Error('study hash changed');mods[s.id]=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));}
const result=inspectModules(mods,digest);for(const t of result.passes)console.log('PASS '+t);console.log(JSON.stringify(result.report,null,2));
