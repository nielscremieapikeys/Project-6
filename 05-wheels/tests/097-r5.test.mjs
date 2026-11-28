import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as spoke from '../parts/097-r5.js';
const pins={
  "rim": {
    "ref": "fe016753fdedd7a8a1da264e36050325280cf6bd",
    "path": "05-wheels/parts/095.js",
    "blob": "92ef1883562fcfbb90cadf9f9dea20f81b271392"
  },
  "hub": {
    "ref": "8ede406e4649a6d9e3aefe27e3cf7f7bf948dfd3",
    "path": "05-wheels/parts/096-r4.js",
    "blob": "ceb89fa5ea5ab6e00ccdbc0f4ec4fd47fa371cd4"
  },
  "spin": {
    "ref": "eb0c12dabbdf090028be87822c25fd74ad2c95f5",
    "path": "08-animations/parts/139.mjs",
    "blob": "7c6447fe1fec885aae260977b2a3f449d59cf84c"
  },
  "nose": {
    "ref": "b2437ceb609b26da07320d5aa2a6b4fa5fde718e",
    "path": "01-front/parts/001.js",
    "blob": "b03c9c17b9ecf543419674459a5bdc4c05e3335b"
  },
  "hood": {
    "ref": "b2437ceb609b26da07320d5aa2a6b4fa5fde718e",
    "path": "01-front/parts/002.js",
    "blob": "9785e9adfc301ba801b337052e106eebf75518c5"
  },
  "arch": {
    "ref": "46e0e1f5daf5e2ec07632f15e60e90468e2f36dd",
    "path": "01-front/parts/arch-envelope-r4.js",
    "blob": "e4515ff0236c6afcc147546fe411c2b8eade73d7"
  },
  "shared": {
    "ref": "ef9fda19f511c22f0bc04d527c4b1adb1f35dc0f",
    "path": "shared/INTERFACE_PROPOSALS_R4.json",
    "blob": "a867c7d54e205f9cecf5d2889d59d39caecf67d5"
  }
};
const root=resolve(process.argv[2]??'.'),mods={},sources={};let checks=0;
const hash=b=>createHash('sha256').update(b).digest('hex');
const raw=g=>hash(Buffer.from(g.buffer,g.byteOffset,g.byteLength));
function fingerprint(g){const b=Buffer.alloc(g.length*4);for(let i=0;i<g.length;i++)b.writeInt32LE(Math.round(g[i]*1e6),i*4);return hash(b);}
const ok=(v,m)=>{assert.ok(v,m);checks++;};
for(const [id,p] of Object.entries(pins)){const file=resolve(root,p.path),b=readFileSync(file),blob=createHash('sha1').update(Buffer.from('blob '+b.length+'\0')).update(b).digest('hex');ok(blob===p.blob,id+' pinned blob');sources[id]={...p,sha256:hash(b)};mods[id]=id==='shared'?JSON.parse(b.toString('utf8')):await import(pathToFileURL(file).href);}
const {rim,hub,spin,hood,arch}=mods;
const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i])),sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],eps=2e-7;
const point=(g,i)=>Array.from(g.subarray(i,i+3));
function edgeDistance(p,a,b){const d=sub(b,a),t=Math.max(0,Math.min(1,dot(sub(p,a),d)/dot(d,d)));return dist(p,a.map((v,i)=>v+t*d[i]));}
function triangleDistance(p,a,b,c){const ab=sub(b,a),ac=sub(c,a),n=cross(ab,ac),nn=dot(n,n),ap=sub(p,a),h=dot(ap,n)/nn,q=p.map((v,i)=>v-h*n[i]),aq=sub(q,a),d00=dot(ab,ab),d01=dot(ab,ac),d11=dot(ac,ac),d20=dot(aq,ab),d21=dot(aq,ac),den=d00*d11-d01*d01,u=(d11*d20-d01*d21)/den,v=(d00*d21-d01*d20)/den;if(u>=-1e-9&&v>=-1e-9&&u+v<=1+1e-9)return Math.abs(h)*Math.sqrt(nn);return Math.min(edgeDistance(p,a,b),edgeDistance(p,b,c),edgeDistance(p,c,a));}
function contactFaces(g,r,xlo,xhi){const out=[];for(let i=0;i<g.length;i+=21){const ps=[point(g,i),point(g,i+7),point(g,i+14)];if(ps.every(p=>Math.abs(Math.hypot(p[1],p[2])-r)<eps&&p[0]>=xlo-eps&&p[0]<=xhi+eps))out.push(ps);}return out;}
const expected={rim:{left:'9ca2958047b69c4613409b1930f90f8b9012bae7f3e5e695de491d1024ff5bec',right:'f75d461258151ea70da615c581236d4eb737c09dc4766cd19282df8e8d7ff068'},hub:{left:'8118297f942c6ea204f752cb64e06a658ea57cfe6f9f786eaea40a824f78dc2b',right:'46b52e7713570dce2ad6c4fa808044ad96eac7ac3587827aeeb1b1ed187b2b73'}};
const result={runtime:{node:process.version,v8:process.versions.v8,platform:process.platform,arch:process.arch},sources,approved:{},spoke:{},hoodProxy:[],limits:{mount:null,spokeCount:null,barrel:null,brakeFit:null,actualTire:null,archFinal:null,kingpin:null,offset:null,travel:null}};
const L=spoke.geometry({side:'left'}),R=spoke.geometry({side:'right'}),N=spoke.defaults.radialSegments,M=spoke.defaults.acrossSegments;
ok(L.length===R.length&&L.length===21*(4*N*M+4*N+4*M),'triangle count');
for(const side of ['left','right']){
 const g=side==='left'?L:R,s=side==='left'?-1:1,rimVehicle=rim.geometry({side}),hubMesh=hub.geometry({side}),rimLocal=rim.geometry({side,space:'local'}),before=raw(g);
 result.approved[side]={rim:{raw:raw(rimVehicle),historical:expected.rim[side],canonical: fingerprint(rimVehicle)},hub:{raw:raw(hubMesh),historical:expected.hub[side],canonical:fingerprint(hubMesh)}};
 for(const p of ['rim','hub'])result.approved[side][p].exactMatch=result.approved[side][p].raw===result.approved[side][p].historical;
 ok(g instanceof Float32Array&&g.every(Number.isFinite),'finite spoke');
 const edges=new Map(),verts=new Set(),key=i=>point(g,i).map(v=>Math.round(v*1e9)).join(',');let vol=0,minArea=Infinity,minDot=1,maxNormal=0;
 for(let i=0;i<g.length;i+=7)maxNormal=Math.max(maxNormal,Math.abs(Math.hypot(...g.subarray(i+3,i+6))-1));
 for(let i=0;i<g.length;i+=21){const a=point(g,i),b=point(g,i+7),c=point(g,i+14),n=cross(sub(b,a),sub(c,a)),mag=Math.hypot(...n);vol+=dot(a,n)/6;minArea=Math.min(minArea,mag/2);for(const k of [0,7,14])minDot=Math.min(minDot,dot(n,Array.from(g.subarray(i+k+3,i+k+6)))/mag);const ks=[key(i),key(i+7),key(i+14)];ks.forEach(x=>verts.add(x));for(let j=0;j<3;j++){const a=ks[j],b=ks[(j+1)%3],id=[a,b].sort().join('|'),o=edges.get(id)??[0,0];o[0]++;o[1]+=a<b?1:-1;edges.set(id,o);}}
 ok(vol>0&&minArea>1e-10&&minDot>.8&&maxNormal<1e-6,'volume / normals / winding');ok([...edges.values()].every(([n,o])=>n===2&&o===0),'closed oriented manifold');ok(verts.size-edges.size+g.length/21===2,'Euler sphere topology');
 const h=contactFaces(hubMesh,.09,Math.min(s*-.01465,s*.012),Math.max(s*-.01465,s*.012)),r=contactFaces(rimLocal,.276,Math.min(s*.081,s*.1078),Math.max(s*.081,s*.1078));ok(h.length>0&&r.length>0,'actual host contact triangles');
 const endStart=(4*N*M+4*N)*21;let maxH=0,maxR=0,capSamples=0;for(let j=0;j<M;j++)for(const [end,host] of [[0,h],[1,r]]){const i=endStart+(j*4+end*2)*21;for(const offset of [0,21]){const ps=[point(g,i+offset),point(g,i+offset+7),point(g,i+offset+14)];ps.push(ps[0].map((_,k)=>(ps[0][k]+ps[1][k]+ps[2][k])/3));for(const p of ps){let d=Infinity;for(const [a,b,c] of host)d=Math.min(d,triangleDistance(p,a,b,c));if(end===0)maxH=Math.max(maxH,d);else maxR=Math.max(maxR,d);capSamples++;}}}
 ok(maxH<eps&&maxR<eps,'cap samples on actual host meshes');
 // Convex polygon support proof: all vertices inside rim inner polygon; every non-cap spoke triangle is outside hub outer polygon or has a separating facet plane.
 let rimViolation=0,hubUnseparated=0,minHubSupport=Infinity;const planes=(n,r)=>Array.from({length:n},(_,i)=>({y:Math.cos((i+.5)*2*Math.PI/n),z:Math.sin((i+.5)*2*Math.PI/n),d:r*Math.cos(Math.PI/n)})),hp=planes(384,.09),rp=planes(256,.276);
 for(let i=0;i<g.length;i+=21){const ps=[point(g,i),point(g,i+7),point(g,i+14)];for(const p of ps)for(const q of rp)rimViolation=Math.max(rimViolation,q.y*p[1]+q.z*p[2]-q.d);let best=-Infinity;for(const q of hp)best=Math.max(best,Math.min(...ps.map(p=>q.y*p[1]+q.z*p[2]-q.d)));if(best<-eps)hubUnseparated++;minHubSupport=Math.min(minHubSupport,best);}
 ok(rimViolation<eps&&hubUnseparated===0,'support-plane nonpenetration vs host radial polygons');
 const binding=spin.bindings(spin.advance(spin.reset(),{leftDistanceM:1.2,rightDistanceM:-.7,leftRadiusM:.359,rightRadiusM:.359}),rim.part.pivots)[side];ok(binding.spin.groups.includes('rim')&&binding.caliper.spinAngleRad===0,'actual spin binding');
 let maxSpace=0,maxNormalRotation=0,checksPose=0,maxArchViolation=0;const pivot=rim.part.pivots[side],yaw=(p,a)=>[Math.cos(a)*p[0]+Math.sin(a)*p[2],p[1],-Math.sin(a)*p[0]+Math.cos(a)*p[2]];
 for(const deg of arch.hypothesis.steerDeg)for(const dy of arch.hypothesis.heaveM){const q=arch.state(rim.frame,side,deg,dy,0);for(const theta of [0,binding.spin.angleRad])for(let i=0;i<g.length;i+=7){const p=point(g,i),n=point(g,i+3),a=spin.transformPoint(p,[0,0,0],theta,pivot),b=spin.transformPoint(p.map((x,j)=>x+pivot[j]),pivot,theta);maxSpace=Math.max(maxSpace,dist(a,b));const rotated=spin.transformPoint(p,[0,0,0],theta),world=yaw(rotated,q.a).map((x,j)=>x+q.center[j]),local=arch.toLocal(world,q);maxArchViolation=Math.max(maxArchViolation,Math.abs(local[0])-q.half,Math.hypot(local[1],local[2])-q.radius);maxNormalRotation=Math.max(maxNormalRotation,Math.abs(Math.hypot(...spin.transformNormal(n,theta))-1));checksPose++;}}
 ok(maxSpace<eps&&maxNormalRotation<1e-6&&maxArchViolation<eps,'local/vehicle and actual arch proxy containment');ok(raw(g)===before,'source mesh unchanged');
 result.spoke[side]={triangles:g.length/21,vertices:g.length/7,raw:raw(g),canonical:fingerprint(g),vol,minArea,minDot,maxNormal,capSamples,maxHubCapDistanceM:maxH,maxRimCapDistanceM:maxR,hostTriangles:{hub:h.length,rim:r.length},rimSupportViolationM:rimViolation,hubUnseparated,minHubSupportM:minHubSupport,checksPose,maxSpace,maxNormalRotation,maxArchViolation};
}
let mirror=0;for(let i=0;i<L.length;i+=21)for(const [a,b] of [[0,0],[7,14],[14,7]])for(let k=0;k<7;k++)mirror=Math.max(mirror,Math.abs(L[i+a+k]-(k===0||k===3?-R[i+b+k]:R[i+b+k])));ok(mirror===0,'exact side mirror');result.mirrorError=mirror;
for(const o of [{side:'x'},{space:'vehicle'},{radialSegments:0},{acrossSegments:25},{bowM:NaN},{hubRadius:.10},{rimAxial:[0,1]}]){let fail=false;try{spoke.geometry(o)}catch(e){fail=e instanceof RangeError}ok(fail,'reject invalid/fixed datum override');}
ok(spoke.geometry({radialSegments:24,acrossSegments:48}).length===21*(4*24*48+4*24+4*48),'parametric tessellation');
const hoodMesh=hood.geometry(),hoodBefore=raw(hoodMesh);for(const side of ['left','right'])for(const deg of arch.hypothesis.steerDeg)for(const dy of arch.hypothesis.heaveM){const q=arch.state(rim.frame,side,deg,dy,0),p=arch.probe(hoodMesh,q);result.hoodProxy.push({side,deg,dy,...p});}
const hits=result.hoodProxy.filter(x=>x.insideVertexOccurrences>0);ok(hits.length===4,'four exact solid proxy witness poses');for(const [s,sgn] of [['left',-1],['right',1]])for(const [d,n] of [[30,42],[35,78]])ok(hits.some(x=>x.side===s&&x.deg===sgn*d&&x.dy===.05&&x.insideVertexOccurrences===n),'reproduce hood witness');
ok(raw(hoodMesh)===hoodBefore,'hood unchanged');result.hoodSummary={triangles:hoodMesh.length/21,raw:hoodBefore,states:result.hoodProxy.length,witnesses:hits};
result.checks=checks;result.note='Support planes exclude radial host penetration for this tessellation within 0.2 micron tolerance; intended endcaps coincide with portions of actual host facets. Not solid union, welded joint, final fit, fatigue or dynamic real-tire clearance. Canonical int32 round(value*1e6), little-endian, supplementary only.';
if(process.env.EXPORT_MESH){for(const [id,g] of [['097',R],['095',rim.geometry({side:'right',space:'local'})],['096',hub.geometry({side:'right'})]])writeFileSync(resolve(root,id+'.f32'),Buffer.from(g.buffer));}
console.log(JSON.stringify(result,null,2));
