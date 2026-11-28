import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as hub from '../parts/096-r4.js';
const pins={
  "rim": {
    "ref": "3237d31e56ab947e9d306ea9d70cea62ad7a9955",
    "path": "05-wheels/parts/095.js",
    "blob": "92ef1883562fcfbb90cadf9f9dea20f81b271392"
  },
  "anim": {
    "ref": "0da653db7a63cc5ea460b3d0e40016699e2a56b6",
    "path": "08-animations/parts/139.mjs",
    "blob": "7c6447fe1fec885aae260977b2a3f449d59cf84c"
  },
  "nose": {
    "ref": "a8e92d031c35927de93f768430dc96f48f84b41a",
    "path": "01-front/parts/001.js",
    "blob": "b03c9c17b9ecf543419674459a5bdc4c05e3335b"
  },
  "hood": {
    "ref": "a8e92d031c35927de93f768430dc96f48f84b41a",
    "path": "01-front/parts/002.js",
    "blob": "9785e9adfc301ba801b337052e106eebf75518c5"
  },
  "shared": {
    "ref": "d660d33c5ebd12aa30cb00b154cd17fd50980d58",
    "path": "shared/INTERFACE_PROPOSALS_R2_1.json",
    "blob": "5865f99a3cbb832b40948597fcb61a46c6aa33e8"
  }
};
const root=resolve(process.argv[2]??'.'),mods={hub};
for(const [id,p] of Object.entries(pins)){const f=resolve(root,p.path),b=readFileSync(f),h=createHash('sha1').update(Buffer.from('blob '+b.length+'\0')).update(b).digest('hex');if(h!==p.blob)throw Error('pin mismatch '+id);mods[id]=id==='shared'?JSON.parse(b.toString('utf8')):await import(pathToFileURL(f).href);}
function runR4(mods,hash){
 const {rim,hub,anim,hood,shared}=mods;let checks=0;const ok=(v,m)=>{if(!v)throw Error(m);checks++},near=(a,b,e=1e-6)=>Math.abs(a-b)<=e,dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i])),bytes=g=>new Uint8Array(g.buffer,g.byteOffset,g.byteLength);
 const report={hub:{},hoodProxy:[],packaging:{},checks:0};
 ok(hash(Uint8Array.from([97,98,99]))==="ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad","sha256 known vector");
 const l=rim.geometry(),r=rim.geometry({side:"right"});report.approved095={left:hash(bytes(l)),right:hash(bytes(r))};ok(report.approved095.left==="9ca2958047b69c4613409b1930f90f8b9012bae7f3e5e695de491d1024ff5bec"&&report.approved095.right==="f75d461258151ea70da615c581236d4eb737c09dc4766cd19282df8e8d7ff068","approved geometry hashes");
 const q=hub.profile(),orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);let crossing=0,area=0;
 for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];area+=a[0]*b[1]-b[0]*a[1];for(let j=i+2;j<q.length;j++){if(i===0&&j===q.length-1)continue;const c=q[j],d=q[(j+1)%q.length];if(orient(a,b,c)*orient(a,b,d)<0&&orient(c,d,a)*orient(c,d,b)<0)crossing++;}}
 ok(area>0&&crossing===0,"simple positive profile");const gl=hub.geometry({side:"left"}),gr=hub.geometry({side:"right"});let mirror=0;
 for(const [side,g] of [["left",gl],["right",gr]]){const s=side==="left"?-1:1,edges=new Map();let rmin=Infinity,rmax=0,xmin=Infinity,xmax=-Infinity,nerr=0,mindot=1,minArea=Infinity,volume=0;const key=i=>[g[i],g[i+1],g[i+2]].map(x=>Math.round(x*1e8)).join(",");
 ok(g instanceof Float32Array&&g.length===q.length*hub.defaults.segments*42&&g.every(Number.isFinite),"buffer shape");
 for(let i=0;i<g.length;i+=7){const rr=Math.hypot(g[i+1],g[i+2]),x=s*g[i];rmin=Math.min(rmin,rr);rmax=Math.max(rmax,rr);xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);nerr=Math.max(nerr,Math.abs(Math.hypot(g[i+3],g[i+4],g[i+5])-1));}
 for(let i=0;i<g.length;i+=21){const a=[g[i],g[i+1],g[i+2]],b=[g[i+7],g[i+8],g[i+9]],c=[g[i+14],g[i+15],g[i+16]],u=b.map((x,j)=>x-a[j]),v=c.map((x,j)=>x-a[j]),cross=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],mag=Math.hypot(...cross);minArea=Math.min(minArea,mag/2);for(const o of [0,7,14])mindot=Math.min(mindot,cross.reduce((sum,x,j)=>sum+x*g[i+o+3+j],0)/mag);volume+=a.reduce((sum,x,j)=>sum+x*cross[j],0)/6;const ks=[key(i),key(i+7),key(i+14)];for(let j=0;j<3;j++){const e=[ks[j],ks[(j+1)%3]].sort().join("|");edges.set(e,(edges.get(e)||0)+1);}}
 ok(near(rmin,hub.defaults.boreRadius)&&near(rmax,hub.defaults.outerRadius)&&near(xmin,-.04)&&near(xmax,.025),"profile bounds");
 ok(nerr<1e-6&&mindot>.999&&minArea>1e-10&&volume>0,"normals winding area volume");ok([...edges.values()].every(n=>n===2),"closed manifold edges");
 ok(rmax<rim.defaults.outerDiameter/2-rim.defaults.radialDepth&&Math.max(Math.abs(xmin),Math.abs(xmax))<shared.wheels.front.w/2,"static package containment");
 report.hub[side]={triangles:g.length/21,vertices:g.length/7,sha256:hash(bytes(g)),rmin,rmax,xmin,xmax,nerr,mindot,minArea,volume,edges:edges.size};
 }
 for(let i=0;i<gl.length;i+=21)for(const [a,b] of [[0,0],[7,14],[14,7]]){const x=i+a,y=i+b;mirror=Math.max(mirror,Math.abs(gl[x]+gr[y]),Math.abs(gl[x+1]-gr[y+1]),Math.abs(gl[x+2]-gr[y+2]),Math.abs(gl[x+3]+gr[y+3]),Math.abs(gl[x+4]-gr[y+4]),Math.abs(gl[x+5]-gr[y+5]),Math.abs(gl[x+6]-gr[y+6]));}ok(mirror===0,"mirror and winding");
 ok(hub.geometry({segments:64}).length===q.length*64*42,"segment parameter");const custom=hub.geometry({outerRadius:.08,boreRadius:.02,inboardX:-.03,outboardX:.02});let maxCustom=0;for(let i=0;i<custom.length;i+=7)maxCustom=Math.max(maxCustom,Math.hypot(custom[i+1],custom[i+2]));ok(near(maxCustom,.08),"custom dimensions");
 for(const o of [{outerRadius:0},{boreRadius:.1},{inboardX:.1},{segments:12},{space:"vehicle"},{side:"other"},{boreRadius:NaN}]){let bad=false;try{hub.geometry(o)}catch(e){bad=e instanceof RangeError}ok(bad,"invalid input");}
 const st=anim.advance(anim.reset(),{leftDistanceM:1.2,rightDistanceM:-.7,leftRadiusM:rim.frame.tireRadius,rightRadiusM:rim.frame.tireRadius}),bind=anim.bindings(st,rim.part.pivots),yaw=(p,t)=>[Math.cos(t)*p[0]+Math.sin(t)*p[2],p[1],-Math.sin(t)*p[0]+Math.cos(t)*p[2]];
 ok(st.leftAngleRad<0&&st.rightAngleRad>0,"independent spin");
 for(const [side,g] of [["left",gl],["right",gr]]){const p=rim.part.pivots[side],ang=st[side+"AngleRad"];ok(dist(p,anim.mock[side])<1e-12&&bind[side].spin.groups.includes("rotatingHub")&&bind[side].caliper.spinAngleRad===0,"139 binding");let maxError=0,maxNormal=0,vertices=0;for(const theta of [0,ang,Math.PI/2,2*Math.PI])for(let i=0;i<g.length;i+=7){const a=Array.from(g.subarray(i,i+3)),n=Array.from(g.subarray(i+3,i+6)),v=anim.transformPoint(a,[0,0,0],theta,p),v0=anim.transformPoint(a.map((x,j)=>x+p[j]),p,theta);maxError=Math.max(maxError,dist(v,v0));maxNormal=Math.max(maxNormal,Math.abs(Math.hypot(...anim.transformNormal(n,theta))-1));vertices++;}ok(maxError<1e-12&&maxNormal<1e-6,"hub local spin equivalence");report.hub[side].animation={vertices,maxError,maxNormal};}
 const g=hood.geometry(),hoodHash=hash(bytes(g)),R=rim.frame.tireRadius,H=rim.frame.tireWidth/2,eps=2e-7;
 function probe(center,deg,r,lo,hi){let possible=0,inside=0,minLower=Infinity;const t=deg*Math.PI/180;for(let i=0;i<g.length;i+=21){const v=[0,7,14].map(o=>yaw([g[i+o]-center[0],g[i+o+1]-center[1],g[i+o+2]-center[2]],-t));const mn=[0,1,2].map(k=>Math.min(...v.map(p=>p[k]))),mx=[0,1,2].map(k=>Math.max(...v.map(p=>p[k]))),cl=k=>Math.max(0,mn[k],-mx[k]),gx=Math.max(mn[0]-hi,lo-mx[0],0),gr=Math.max(Math.hypot(cl(1),cl(2))-r,0);minLower=Math.min(minLower,Math.hypot(gx,gr));if(gx<=eps&&gr<=eps)possible++;for(const p of v)if(p[0]>lo+eps&&p[0]<hi-eps&&Math.hypot(p[1],p[2])<r-eps)inside++;}return {possibleTriangles:possible,insideVertexOccurrences:inside,lowerBoundM:minLower};}
 for(const side of ["left","right"]){const s=side==="left"?-1:1,p=rim.part.pivots[side];for(const deg of [-30,-15,0,15,30])for(const dy of [-.05,0,.05]){const c=p.map((x,i)=>x+(i===1?dy:0)),tire=probe(c,deg,R,-H,H),rimBox=probe(c,deg,.295,...(s<0?[-.115,-.075]:[.075,.115])),hubBox=probe(c,deg,.09,...(s<0?[-.025,.04]:[-.04,.025]));report.hoodProxy.push({side,deg,dy,tire,rimConservativeSolid:ringSafe(rimBox),hubConservativeSolid:ringSafe(hubBox)});}}
 function ringSafe(a){return a}
 const conflicts=report.hoodProxy.filter(x=>x.tire.insideVertexOccurrences>0);ok(conflicts.length===2,"reproduce two tire witnesses");ok(conflicts.some(x=>x.side==="left"&&x.deg===-30&&x.dy===.05&&x.tire.possibleTriangles===27&&x.tire.insideVertexOccurrences===42),"left witness exact");ok(conflicts.some(x=>x.side==="right"&&x.deg===30&&x.dy===.05&&x.tire.possibleTriangles===28&&x.tire.insideVertexOccurrences===42),"right witness exact");
 const rimMin=Math.min(...report.hoodProxy.map(x=>x.rimConservativeSolid.lowerBoundM)),hubMin=Math.min(...report.hoodProxy.map(x=>x.hubConservativeSolid.lowerBoundM));
 report.hoodSummary={hoodTriangles:g.length/21,hoodSha256:hoodHash,states:report.hoodProxy.length,tireWitnessStates:conflicts.length,rimMinConservativeLowerBoundM:rimMin,hubMinConservativeLowerBoundM:hubMin,rimUnresolved:report.hoodProxy.filter(x=>x.rimConservativeSolid.possibleTriangles>0).length,hubUnresolved:report.hoodProxy.filter(x=>x.hubConservativeSolid.possibleTriangles>0).length};
 ok(hash(bytes(g))===hoodHash&&hash(bytes(l))===report.approved095.left&&hash(bytes(gl))===report.hub.left.sha256,"read-only geometry");
 const rimInner=.276,hubOuter=.09;report.packaging={rimInnerRadius:rimInner,hubOuterRadius:hubOuter,radialGap:rimInner-hubOuter,discHypothesis:{radius:.17,outwardX:[-.055,-.025]},caliperHypothesis:{radius:.205,outwardX:[-.075,.005]},hubDiscAxialOverlap:.015,hubCaliperAxialOverlap:.045,hubBrakeStatus:"overlapping hypothetical bounding packages; no actual brake shape or bore, no clearance claim",spokeHubDatum:{radius:.09,outwardX:[-.01465,.012]},spokeRimDatum:{radius:.276,outwardX:[.081,.1078]},actualSpoke:null,actualVehicleMount:null,actualBrake:null,actualTire:null,actualArch:null,actualSteeringAxis:null,actualTravel:null,actualOffset:null,beadSeatDatum:.57};
 report.checks=checks;return report;
}
console.log(JSON.stringify(runR4(mods,b=>createHash('sha256').update(b).digest('hex')),null,2));
