// node 09-assembly/tests/front-r3.test.mjs <snapshot-root>
// root/<commit>/01-front/parts/*.js; root/<commit>/01-front/tests/review-r2-results.json
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
const root=process.argv[2];if(!root)throw Error('snapshot root required');
const ev=JSON.parse(readFileSync(new URL('./front-r3-evidence.json',import.meta.url),'utf8'));
const digest=x=>createHash('sha256').update(x).digest('hex');
for(const [p,v] of Object.entries(ev.sourceHashes)){if(digest(readFileSync(resolve(root,ev.front,p)))!==v.sha256)throw Error('source hash '+p)}
const expected=JSON.parse(readFileSync(resolve(root,ev.front,'01-front/tests/review-r2-results.json'),'utf8')).hashes;
function checkFront(modules,expected,digest){
 const passed=[],report={},test=(n,b)=>{if(!b)throw Error("FAIL "+n);passed.push(n)};
 for(const [id,mod] of Object.entries(modules)){const b=mod.geometry();test(id+" finite stride",b instanceof Float32Array&&b.length>0&&b.length%21===0&&b.every(Number.isFinite));let maxNormalError=0,degenerate=0;const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(let i=0;i<b.length;i+=7){for(let j=0;j<3;j++){min[j]=Math.min(min[j],b[i+j]);max[j]=Math.max(max[j],b[i+j])}maxNormalError=Math.max(maxNormalError,Math.abs(Math.hypot(b[i+3],b[i+4],b[i+5])-1));}for(let i=0;i<b.length;i+=21){const u=[0,1,2].map(j=>b[i+7+j]-b[i+j]),v=[0,1,2].map(j=>b[i+14+j]-b[i+j]);if(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])<1e-12)degenerate++}const h=digest(new Uint8Array(b.buffer,b.byteOffset,b.byteLength));test(id+" geometry hash matches reviewed evidence",h===expected[id]);test(id+" normals",maxNormalError<1e-5);report[id]={triangles:b.length/21,sha256:h,maxNormalError,degenerate,min,max};}
 return {passed,report}
}
const mods={};for(const id of Object.keys(ev.meshes))mods[id]=await import(pathToFileURL(resolve(root,ev.front,'01-front/parts/'+id+'.js')).href);
const result=checkFront(mods,expected,digest);for(const t of result.passed)console.log('PASS '+t);console.log(JSON.stringify(result.report,null,2));
