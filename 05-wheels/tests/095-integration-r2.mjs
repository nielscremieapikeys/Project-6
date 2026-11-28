import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {geometry,profile,part,frame} from '../parts/095.js';
const inputs=[['139','08-animations/parts/139.mjs','7c6447fe1fec885aae260977b2a3f449d59cf84c'],['027','02-side-and-doors/parts/027-candidate.js','6b6fd4b97521603c518066549df7a38ef6a81a18'],['057','04-rear-and-spoiler/parts/057-candidate.js','4557d7e0a564ec1745228cb2542ff7117b54e64c']];
const hash=(bytes,algo='sha256')=>createHash(algo).update(bytes).digest('hex');
const blob=bytes=>hash(Buffer.concat([Buffer.from(`blob ${bytes.length}\0`),bytes]),'sha1');
const root=resolve(process.argv[2]??'.');
const modules={},sources={};let assertions=0;
const ok=(condition,message)=>{assert.ok(condition,message);assertions++;};
for(const [id,path,expected] of inputs){const file=resolve(root,path),bytes=readFileSync(file);ok(blob(bytes)===expected,`${id} pinned Git blob`);sources[id]={path,blob:expected,sha256:hash(bytes)};modules[id]=await import(pathToFileURL(file).href);}
const anim=modules['139'],eps=2e-7,dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const bounds=g=>{const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(let i=0;i<g.length;i+=7)for(let j=0;j<3;j++){min[j]=Math.min(min[j],g[i+j]);max[j]=Math.max(max[j],g[i+j]);}return {min,max};};
const separation=(a,b)=>a.min.map((x,i)=>Math.max(0,x-b.max[i],b.min[i]-a.max[i]));
const result={sources,mesh:{},animation:{},body:{},interfaces:{}};
const q=profile();ok(dist(q[1],[.081,.276])<1e-12&&dist(q[2],[.1078,.276])<1e-12,'actual spoke landing edge');
ok(.285>.276&&.285<.295,'proposed bead datum inside radial lip interval (not a seat surface)');
for(const side of ['left','right']){
 const pivot=part.pivots[side],vehicle=geometry({side}),local=geometry({side,space:'local'}),original=hash(Buffer.from(vehicle.buffer));
 ok(dist(pivot,anim.mock[side])<1e-12&&dist(part.axis,anim.mock.axis)<1e-12,'actual 139 pivot and axis');
 const b=bounds(vehicle);let maxPosition=0,maxNormal=0,maxRadius=0,maxRoundtrip=0,checks=0;
 const forward=anim.advance(anim.reset(),{leftDistanceM:1,rightDistanceM:1,leftRadiusM:frame.tireRadius,rightRadiusM:frame.tireRadius});
 const reverse=anim.advance(forward,{leftDistanceM:-1,rightDistanceM:-1,leftRadiusM:frame.tireRadius,rightRadiusM:frame.tireRadius});
 ok(forward[side+'AngleRad']<0&&Math.abs(reverse[side+'AngleRad'])<1e-12,'forward/reverse spin');
 const binding=anim.bindings(forward,part.pivots)[side];ok(binding.spin.groups.includes('rim')&&binding.caliper.spinAngleRad===0,'caliper excluded from spin');
 for(const theta of [0,Math.PI/2,-Math.PI/2,forward[side+'AngleRad'],2*Math.PI])for(let i=0;i<vehicle.length;i+=7){const p=Array.from(vehicle.subarray(i,i+3)),l=Array.from(local.subarray(i,i+3)),n=Array.from(vehicle.subarray(i+3,i+6)),v=anim.transformPoint(p,pivot,theta),w=anim.transformPoint(l,[0,0,0],theta,pivot),nn=anim.transformNormal(n,theta);maxPosition=Math.max(maxPosition,dist(v,w));maxNormal=Math.max(maxNormal,Math.abs(Math.hypot(...nn)-1));maxRadius=Math.max(maxRadius,Math.abs(Math.hypot(v[1]-pivot[1],v[2]-pivot[2])-Math.hypot(p[1]-pivot[1],p[2]-pivot[2])));maxRoundtrip=Math.max(maxRoundtrip,dist(anim.transformPoint(v,pivot,-theta),p));checks++;}
 ok(maxPosition<eps,'local/vehicle equivalence');ok(maxNormal<eps,'rotated normals');ok(maxRadius<1e-12&&maxRoundtrip<1e-12,'rigid roundtrip');ok(hash(Buffer.from(vehicle.buffer))===original,'source mesh unchanged');
 const l0=Array.from(local.subarray(0,3)),p0=Array.from(vehicle.subarray(0,3));ok(dist(anim.transformPoint(l0,pivot,0),p0)>.5,'negative control: wrong pivot/omitted translation detected');
 result.mesh[side]={sha256:original,triangles:vehicle.length/21,bounds:b};result.animation[side]={checks,maxPosition,maxNormal,maxRadius,maxRoundtrip};
}
const tire={min:[-.9425,0,-1.770],max:[-.6875,.718,-1.052]};
for(const [label,g] of [['027A',modules['027'].geometry('A')],['027B',modules['027'].geometry('B')],['057',modules['057'].geometry()]]){const b=bounds(g),rimGap=separation(result.mesh.left.bounds,b),tireGap=separation(tire,b);ok(rimGap.some(x=>x>0)&&tireGap.some(x=>x>0),label+' disjoint static AABBs');result.body[label]={triangles:g.length/21,bounds:b,rimAxisGapsM:rimGap,nominalTireAxisGapsM:tireGap};}
result.interfaces={beadSeatDiameterM:.570,beadSeatStatus:'datum only; no seat surface',outwardLipFaceM:.115,spokeLanding:{radiusM:.276,outwardAxialIntervalM:[.081,.1078]},mountingFaceStudyM:.025,ETStudyM:.025,ETStatus:'hypothesis if full rim centerline equals tire center; no hub or full rim',finalOffset:null,finalRimWidth:null};
console.log(JSON.stringify({node:process.version,assertions,...result},null,2));
