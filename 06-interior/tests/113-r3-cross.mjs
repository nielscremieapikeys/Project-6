// Node 22+; run in full git clone with pinned commits fetched.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import * as model from '../parts/113-r3.js';
const pins={
  "floor": {
    "ref": "658e106f4b84807b29424eb18e6b2936d8a29dd5",
    "path": "06-interior/parts/113-r1.js",
    "sha": "defc7cc11501482c4b7f556866cfe7163d644e4a",
    "exports": [
      "variants",
      "geometry"
    ]
  },
  "side": {
    "ref": "830f3043eba0837571bb98a3441d3dbe08eb7f1d",
    "path": "02-side-and-doors/parts/027-r21.js",
    "sha": "d4ba3c80f693295a901a0432cbdd88b1327fb725",
    "exports": [
      "surface",
      "geometry",
      "glassBoundary"
    ]
  },
  "roof": {
    "ref": "a6340d856e7b30f5823a80852fa952b7a5b90c82",
    "path": "03-roof-and-glass/parts/043-study-r2.mjs",
    "sha": "fc583a035254fa119f18e1f7b203d2903d312fd8",
    "exports": [
      "lower",
      "upper",
      "pillar",
      "geometry"
    ]
  },
  "shared": {
    "ref": "d660d33c5ebd12aa30cb00b154cd17fd50980d58",
    "path": "shared/prototypes/interface-r2.1.mjs",
    "sha": "eaffe3b61e5b85e42f7c4f56e5052f093afbaebe",
    "exports": [
      "floorEdge",
      "sidePoint",
      "lower",
      "upper"
    ]
  },
  "r2": {
    "ref": "d660d33c5ebd12aa30cb00b154cd17fd50980d58",
    "path": "shared/INTERFACE_PROPOSALS_R2.json",
    "sha": "b112b891a708fb1715402a13741c32e1a56c3feb"
  },
  "r21": {
    "ref": "d660d33c5ebd12aa30cb00b154cd17fd50980d58",
    "path": "shared/INTERFACE_PROPOSALS_R2_1.json",
    "sha": "5865f99a3cbb832b40948597fcb61a46c6aa33e8"
  }
};
const entries=await Promise.all(Object.entries(pins).map(async ([k,p])=>{const bytes=execFileSync('git',['show',p.ref+':'+p.path],{maxBuffer:10*1024*1024});const sha=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');if(sha!==p.sha)throw Error('blob mismatch '+k);if(k==='floor'&&!bytes.equals(readFileSync(new URL('../parts/113-r1.js',import.meta.url))))throw Error('approved floor mutated');return [k,p.exports?await import('data:text/javascript;base64,'+bytes.toString('base64')):JSON.parse(bytes.toString('utf8'))];}));
function runAudit(input,model){
 let assertions=0;const ok=(v,m)=>{assertions++;if(!v)throw Error(m);};
 const eps=1e-6, mm=x=>+((x*1000).toFixed(5)), dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
 function bounds(g){const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(let i=0;i<g.length;i+=7)for(let j=0;j<3;j++){min[j]=Math.min(min[j],g[i+j]);max[j]=Math.max(max[j],g[i+j]);}return {min,max};}
 function validate(g){ok(g instanceof Float32Array&&g.length%21===0&&g.every(Number.isFinite),"buffer");const e=new Map();let vol=0;const key=p=>p.map(x=>x.toFixed(7)).join(",");for(let i=0;i<g.length;i+=21){const a=Array.from(g.slice(i,i+3)),b=Array.from(g.slice(i+7,i+10)),c=Array.from(g.slice(i+14,i+17)),u=b.map((x,j)=>x-a[j]),v=c.map((x,j)=>x-a[j]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];ok(Math.hypot(...n)>1e-9,"area");for(let k=0;k<3;k++){const q=Array.from(g.slice(i+k*7+3,i+k*7+6));ok(Math.abs(Math.hypot(...q)-1)<eps&&n.reduce((s,x,j)=>s+x*q[j],0)>0,"normal");}vol+=(a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]))/6;for(const [p,q] of [[a,b],[b,c],[c,a]]){const x=key(p),y=key(q),k=[x,y].sort().join("|"),v=e.get(k)||[0,0];v[0]++;v[1]+=x<y?1:-1;e.set(k,v);}}ok([...e.values()].every(([n,d])=>n===2&&d===0)&&vol>0,"closed outward");return {triangles:g.length/21,volumeM3:+vol.toFixed(6),...bounds(g)};}
 const r2=input.r2.cabin,r21=input.r21.cabin,actual={};
 const ownerMeshes=[];
 for(const v of ["A","B"]){for(const k of ["side","roof"]){const g=input[k].geometry(v),b=bounds(g);ok(g instanceof Float32Array&&g.length%21===0&&g.every(Number.isFinite),"actual owner mesh");ownerMeshes.push({name:k+v,triangles:g.length/21,...b});}
 let sideMax=0,roofLowerMax=0,roofUpperMax=0;for(let i=0;i<=1000;i++){const t=i/1000;for(const q of [0,.25,.5,.75,1])sideMax=Math.max(sideMax,dist(input.side.surface(t,q,v),input.shared.sidePoint(input.r21,t,q,v)));roofLowerMax=Math.max(roofLowerMax,dist(input.roof.lower(v,t),input.shared.lower(input.r21,v,t)));roofUpperMax=Math.max(roofUpperMax,dist(input.roof.upper(t),input.shared.upper(input.r21,t)));}
 actual[v]={sideVsSharedR21MaxMm:mm(sideMax),roofLowerVsSharedR21MaxMm:mm(roofLowerMax),roofUpperVsSharedR21MaxMm:mm(roofUpperMax)};
 }
 const original={},candidates={};
 for(const which of ["A","B"]){const g=input.floor.geometry(which),b=validate(g),src=input.floor.variants[which];ok(JSON.stringify(src)===JSON.stringify(r21.variants[which]),"R1 stations agree with Shared R2.1");let max=0;for(let i=0;i<g.length;i+=7){const z=Math.max(src.stations[0][0],Math.min(src.stations.at(-1)[0],g[i+2])),top=input.shared.floorEdge(input.r21,which,z,1,"top"),bottom=input.shared.floorEdge(input.r21,which,z,1,"bottom");max=Math.max(max,Math.abs(Math.abs(g[i])-Math.abs(top[0])),Math.min(Math.abs(g[i+1]-top[1]),Math.abs(g[i+1]-bottom[1])));}ok(max<eps,"actual floor vs Shared edge");
 original[which]={...b,frontExcessMm:mm(r2.z[0]-src.stations[0][0]),rearExcessMm:mm(src.stations.at(-1)[0]-r2.z[1]),halfWidthExcessMm:mm(Math.max(...src.stations.map(p=>p[1]))-r2.maxAbsX),canonicalVertexResidualMm:mm(max)};
 for(const height of ["retain","r2-top"]){const c=model.candidate(which,height),g=model.geometry(which,height),b=validate(g),minTop=Math.min(...c.stations.map(p=>p[2])),maxTop=Math.max(...c.stations.map(p=>p[2]));
 ok(b.min[2]>=r2.z[0]-eps&&b.max[2]<=r2.z[1]+eps&&b.min[0]>=-r2.maxAbsX-eps&&b.max[0]<=r2.maxAbsX+eps,"R2 footprint");
 let maxError=0;for(let i=0;i<g.length;i+=7){const z=Math.min(c.stations.at(-1)[0],Math.max(c.stations[0][0],g[i+2])),p=model.interpolate(c.stations,z);maxError=Math.max(maxError,Math.abs(Math.abs(g[i])-p[1]),Math.min(Math.abs(g[i+1]-p[2]),Math.abs(g[i+1]-(p[2]-c.thickness))));}ok(maxError<eps,"candidate profile and thickness");
 for(let i=0;i<=1000;i++){const z=r2.z[0]+(r2.z[1]-r2.z[0])*i/1000,expected=model.interpolate(src.stations,z),p=model.interpolate(c.stations,z);ok(Math.abs(p[1]-Math.min(expected[1],r2.maxAbsX))<eps,"clip exact");}
 const r2Top=minTop>=r2.floorY[0]-eps&&maxTop<=r2.floorY[1]+eps,insideR21=b.min.every((x,i)=>x>=r21.designEnvelope.min[i]-eps)&&b.max.every((x,i)=>x<=r21.designEnvelope.max[i]+eps);ok(r2Top===(height==="r2-top"),"height interpretation");ok(insideR21===(height==="retain"),"mock incompatibility visible");
 const actualYGap=Object.fromEntries(ownerMeshes.map(o=>[o.name,mm(o.min[1]-b.max[1])]));ok(Object.values(actualYGap).every(x=>x>0),"vertical separation from actual high shoulder/ribbons");
 const frontGap=b.min[2]-(-1.052),rearGap=1.092-b.max[2];ok(frontGap>0&&rearGap>0,"static tire AABB Z gap");
 candidates[which+"-"+height]={...b,stations:c.stations,thicknessMm:mm(c.thickness),topY:[minTop,maxTop],r2TopPass:r2Top,insideR21Mock:insideR21,r21BaseIntrusionMm:mm(Math.max(0,r21.designEnvelope.min[1]-b.min[1])),staticTireZGapMm:[mm(frontGap),mm(rearGap)],actualOwnerMeshVerticalGapMm:actualYGap};
 }}
 for(const f of [()=>model.candidate("X"),()=>model.candidate("A","X"),()=>model.interpolate(model.candidate("A").stations,2)]){let failed=false;try{f()}catch(e){failed=true;}ok(failed,"invalid input");}
 return {status:"PASS_DIAGNOSTICS_ONLY",assertions,original,candidates,ownerMeshes,actualSharedDifferences:actual,limitations:"Actual owner meshes are high shoulder and contour ribbons only. No full shell, door sweep, floor base or dynamic clearance. R2 and R2.1 remain proposals; no variant selection."};
}
console.log(JSON.stringify(runAudit(Object.fromEntries(entries),model),null,2));
