import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const pins={
  "rim": {
    "ref": "fe016753fdedd7a8a1da264e36050325280cf6bd",
    "path": "05-wheels/parts/095.js",
    "blob": "92ef1883562fcfbb90cadf9f9dea20f81b271392"
  },
  "anim": {
    "ref": "1e24c403cae94239d6567f372b40d88e8f84d834",
    "path": "08-animations/parts/139.mjs",
    "blob": "7c6447fe1fec885aae260977b2a3f449d59cf84c"
  },
  "side": {
    "ref": "830f3043eba0837571bb98a3441d3dbe08eb7f1d",
    "path": "02-side-and-doors/parts/027-r21.js",
    "blob": "d4ba3c80f693295a901a0432cbdd88b1327fb725"
  },
  "rear": {
    "ref": "c919cfd524d2df418d5e53bc714fd0b1c1deb837",
    "path": "04-rear-and-spoiler/parts/057-r2.js",
    "blob": "328158654d4f4f4e529e3b5e5afc069dc277cf71"
  },
  "shared": {
    "ref": "d660d33c5ebd12aa30cb00b154cd17fd50980d58",
    "path": "shared/INTERFACE_PROPOSALS_R2_1.json",
    "blob": "5865f99a3cbb832b40948597fcb61a46c6aa33e8"
  }
};
const proposal={
  "part": "095",
  "revision": "R3 interface / clearance study only",
  "reviewedHead": "fe016753fdedd7a8a1da264e36050325280cf6bd",
  "userApproval": true,
  "technicalRelease": false,
  "productionActivation": false,
  "units": "m",
  "zone": "rim",
  "space": {
    "vehicle": "pivot = actual part.pivots[side]; no extra translation",
    "local": "pivot zero; one center translation; already mirrored",
    "axis": [
      1,
      0,
      0
    ],
    "rollingRadius": 0.359,
    "caliper": "steer and suspension only; no spin"
  },
  "rim": {
    "outerDiameter": 0.59,
    "beadSeatDatum": 0.57,
    "beadSeatActual": null,
    "spokeLanding": {
      "r": 0.276,
      "outwardX": [
        0.081,
        0.1078
      ]
    },
    "lipFace": 0.115,
    "fullWidth": null,
    "offset": null,
    "mountingFaceHypothesis": 0.025,
    "conditionalET": 0.025,
    "conditionalFullRimCenterline": 0
  },
  "packageHypotheses": {
    "hub": {
      "r": 0.09,
      "outwardX": [
        -0.04,
        0.025
      ]
    },
    "disc": {
      "r": 0.17,
      "outwardX": [
        -0.055,
        -0.025
      ]
    },
    "caliper": {
      "outerR": 0.205,
      "outwardX": [
        -0.075,
        0.005
      ],
      "angularCoverage": null
    }
  },
  "sweepHypotheses": {
    "frontSteerDeg": [
      -35,
      -30,
      -15,
      0,
      15,
      30,
      35
    ],
    "rearSteerDeg": [
      0
    ],
    "verticalTravelM": [
      -0.05,
      0,
      0.05
    ],
    "camberDeg": 0,
    "clearancePaddingM": 0.01,
    "steeringPivot": "nominal center (not actual kingpin)",
    "finalSteer": null,
    "finalTravel": null,
    "finalCamber": null,
    "finalClearance": null
  },
  "limitations": "Game packaging study only. Dimensions hypotheses, no physical brake, hub, tire, arch or dynamic collision geometry. No variant selected."
};
const root=resolve(process.argv[2]??'.');
const mods={};
for(const [name,p] of Object.entries(pins)){const file=resolve(root,p.path),bytes=readFileSync(file);const blob=createHash('sha1').update(Buffer.from('blob '+bytes.length+'\0')).update(bytes).digest('hex');if(blob!==p.blob)throw Error('pin mismatch '+name);mods[name]=name==='shared'?JSON.parse(bytes.toString('utf8')):await import(pathToFileURL(file).href);}
function runR3(mods,proposal){
 const {rim,anim,side,rear,shared}=mods;let assertions=0;const ok=(x,m)=>{if(!x)throw Error(m);assertions++};const near=(a,b,e=1e-9)=>Math.abs(a-b)<=e,dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
 const bounds=g=>{const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(let i=0;i<g.length;i+=7)for(let j=0;j<3;j++){min[j]=Math.min(min[j],g[i+j]);max[j]=Math.max(max[j],g[i+j]);}return {min,max}};
 const intersects=(a,b)=>a.min.every((x,i)=>x<=b.max[i]&&a.max[i]>=b.min[i]);
 const gap=(a,b)=>a.min.map((x,i)=>Math.max(0,x-b.max[i],b.min[i]-a.max[i]));
 const rotY=(p,t)=>[Math.cos(t)*p[0]+Math.sin(t)*p[2],p[1],-Math.sin(t)*p[0]+Math.cos(t)*p[2]];
 const wheelBox=(w,s,deg,dy,pad=0)=>{const t=deg*Math.PI/180,hx=w.w/2*Math.abs(Math.cos(t))+w.r*Math.abs(Math.sin(t))+pad,hz=w.w/2*Math.abs(Math.sin(t))+w.r*Math.abs(Math.cos(t))+pad,c=[s*w.x,w.r+dy,w.z],h=[hx,w.r+pad,hz];return {min:c.map((v,i)=>v-h[i]),max:c.map((v,i)=>v+h[i])}};
 const union=(a,b)=>({min:a.min.map((x,i)=>Math.min(x,b.min[i])),max:a.max.map((x,i)=>Math.max(x,b.max[i]))});
 const triangleBoxes=g=>{const b=[];for(let i=0;i<g.length;i+=21){const t=[0,7,14].map(k=>Array.from(g.subarray(i+k,i+k+3)));b.push({min:t[0].map((_,j)=>Math.min(...t.map(p=>p[j]))),max:t[0].map((_,j)=>Math.max(...t.map(p=>p[j])))})}return b};
 const result={animation:{},body:{},sweep:{},package:{},checks:0};
 ok(shared.wheels.status==="provisional static only"&&shared.wheels.hub===null&&shared.wheels.offset===null&&shared.wheels.steeringRange===null,"shared no lock");
 ok(near(shared.wheels.rear.z-shared.wheels.front.z,2.889),"wheelbase");ok(near(shared.wheels.rimODVariant,rim.defaults.outerDiameter),"rim OD shared");
 const q=rim.profile(),rMin=Math.min(...q.map(p=>p[1])),rMax=Math.max(...q.map(p=>p[1]));
 ok(near(rMin,.276)&&near(rMax,.295),"approved profile extents");
 ok(dist(q[1],[.081,.276])<1e-12&&dist(q[2],[.1078,.276])<1e-12,"actual spoke landing edge");
 const h=proposal.packageHypotheses,pack=Object.entries(h).map(([id,v])=>({id,r:v.r??v.outerR,x:v.outwardX,radialGap:rMin-(v.r??v.outerR)}));
 for(const x of pack){ok(x.radialGap>0,"hypothesis radial gap");ok(Math.max(...x.x.map(Math.abs))<=shared.wheels.front.w/2,"hypothesis inside tire width");}result.package=pack;
 ok(proposal.rim.beadSeatDatum/2>rMin&&proposal.rim.beadSeatDatum/2<rMax&&proposal.rim.beadSeatActual===null,"bead datum not seat");
 ok(proposal.rim.offset===null&&proposal.rim.fullWidth===null,"no final offset");
 const st=anim.advance(anim.reset(),{leftDistanceM:1.2,rightDistanceM:.7,leftRadiusM:shared.wheels.front.r,rightRadiusM:shared.wheels.front.r});
 ok(st.leftAngleRad<st.rightAngleRad&&st.rightAngleRad<0,"independent signed spin");
 const bind=anim.bindings(st,rim.part.pivots);
 for(const s of ["left","right"]){const p=rim.part.pivots[s],g=rim.geometry({side:s}),local=rim.geometry({side:s,space:"local"}),copy=g.slice(),ang=st[s+"AngleRad"];ok(dist(p,anim.mock[s])<1e-12&&dist(p,bind[s].spin.pivot)<1e-12,"pivots");ok(bind[s].spin.groups.includes("rim")&&bind[s].caliper.spinAngleRad===0,"caliper not spinning");let maxSpace=0,maxNormal=0,maxRadius=0,maxRoundtrip=0,maxSweepViolation=0,count=0;const sign=s==="left"?-1:1;
 for(const theta of [0,ang,Math.PI/2,-Math.PI/2,2*Math.PI])for(let i=0;i<g.length;i+=7){const x=Array.from(g.subarray(i,i+3)),l=Array.from(local.subarray(i,i+3)),n=Array.from(g.subarray(i+3,i+6)),a=anim.transformPoint(x,p,theta),b=anim.transformPoint(l,[0,0,0],theta,p),nn=anim.transformNormal(n,theta);maxSpace=Math.max(maxSpace,dist(a,b));maxNormal=Math.max(maxNormal,Math.abs(Math.hypot(...nn)-1));maxRadius=Math.max(maxRadius,Math.abs(Math.hypot(a[1]-p[1],a[2]-p[2])-Math.hypot(x[1]-p[1],x[2]-p[2])));maxRoundtrip=Math.max(maxRoundtrip,dist(anim.transformPoint(a,p,-theta),x));count++;}
 for(const deg of proposal.sweepHypotheses.frontSteerDeg)for(const dy of proposal.sweepHypotheses.verticalTravelM){const b=wheelBox(shared.wheels.front,sign,deg,dy);for(let i=0;i<local.length;i+=7){const l=Array.from(local.subarray(i,i+3)),spin=anim.transformPoint(l,[0,0,0],ang),v=rotY(spin,deg*Math.PI/180).map((x,j)=>x+p[j]+(j===1?dy:0));for(let j=0;j<3;j++)maxSweepViolation=Math.max(maxSweepViolation,b.min[j]-v[j],v[j]-b.max[j]);}}
 ok(maxSpace<2e-7&&maxNormal<2e-7,"space and normals");ok(maxRadius<1e-12&&maxRoundtrip<1e-12,"rigid spin");ok(maxSweepViolation<2e-7,"actual spun rim within hypothesized tire AABB");ok(g.every((v,i)=>v===copy[i]),"approved buffer unchanged");result.animation[s]={checks:count,angleRad:ang,maxSpace,maxNormal,maxRadius,maxRoundtrip,maxSweepViolation,triangles:g.length/21,bounds:bounds(g)};}
 const bodyMeshes={"027-A":side.geometry("A"),"027-B":side.geometry("B"),"057-sharedR2":rear.geometry("sharedR2"),"057-sideR1":rear.geometry("sideR1")};
 for(const [name,g] of Object.entries(bodyMeshes)){ok(g instanceof Float32Array&&g.length%21===0&&g.every(Number.isFinite),"actual body buffer "+name);result.body[name]={triangles:g.length/21,bounds:bounds(g),sweeps:{}};}
 for(const axle of ["front","rear"]){const w=shared.wheels[axle],angles=axle==="front"?proposal.sweepHypotheses.frontSteerDeg:proposal.sweepHypotheses.rearSteerDeg;const b0=wheelBox(w,-1,0,0);ok(near(b0.min[1],0)&&near(b0.max[1],2*w.r),"nominal ground");let aggregate=null,maxOutside=0;const cases=[];for(const deg of angles)for(const dy of proposal.sweepHypotheses.verticalTravelM){const b=wheelBox(w,-1,deg,dy,proposal.sweepHypotheses.clearancePaddingM);aggregate=aggregate?union(aggregate,b):b;maxOutside=Math.max(maxOutside,-1-b.min[0],b.max[0]-1);cases.push({deg,dy,box:b});}
 const maxAngle=Math.max(...angles.map(Math.abs))*Math.PI/180,rx=w.w/2,rz=w.r,peakX=Math.atan2(rz,rx),peakZ=Math.atan2(rx,rz),ex=t=>rx*Math.cos(t)+rz*Math.sin(t),ez=t=>rx*Math.sin(t)+rz*Math.cos(t),pad=proposal.sweepHypotheses.clearancePaddingM,continuousHX=ex(Math.min(maxAngle,peakX))+pad,continuousHZ=ez(Math.min(maxAngle,peakZ))+pad;
 const continuous={min:[-w.x-continuousHX,Math.min(...proposal.sweepHypotheses.verticalTravelM)-pad,w.z-continuousHZ],max:[-w.x+continuousHX,2*w.r+Math.max(...proposal.sweepHypotheses.verticalTravelM)+pad,w.z+continuousHZ]};ok(cases.every(({box:b})=>b.min.every((v,i)=>v>=continuous.min[i]-1e-12&&b.max[i]<=continuous.max[i]+1e-12)),"continuous conservative envelope includes cases");
 result.sweep[axle]={cases:cases.length,sampledUnion:aggregate,continuousEnvelope:continuous,maxSampledOutsideNominalHalfWidthM:maxOutside,continuousOutsideNominalHalfWidthM:Math.max(0,-1-continuous.min[0]),nominal:b0};
 for(const [name,g] of Object.entries(bodyMeshes)){const tb=triangleBoxes(g),b=result.body[name].bounds;let hitCases=0,maxCandidates=0;for(const c of cases){if(intersects(c.box,b)){hitCases++;maxCandidates=Math.max(maxCandidates,tb.filter(t=>intersects(c.box,t)).length);}}const continuousCandidates=intersects(continuous,b)?tb.filter(t=>intersects(continuous,t)).length:0;result.body[name].sweeps[axle]={nominalAxisGapsM:gap(b0,b),sampledAabbOverlapCases:hitCases,maxTriangleAabbCandidates:maxCandidates,continuousTriangleAabbCandidates:continuousCandidates,status:continuousCandidates?"potential broad-phase overlap; NOT collision proof":"no triangle AABB overlap with conservative envelope for this hypothesis; NOT complete vehicle clearance"};}
 }
 result.checks=assertions;return result;
}
console.log(JSON.stringify(runR3(mods,proposal),null,2));
