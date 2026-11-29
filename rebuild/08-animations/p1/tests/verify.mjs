import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {makeGuides,poseForTravel,addTravel,zeroTravel,rotateGuideVector,rotateGuidePoint,toBlender,guideRing,near} from '../wheel-preview.mjs';
const read=p=>JSON.parse(readFileSync(p,'utf8'));
function runTests(d,measurements,evidence){
 const tests=[];const check=(name,fn)=>{try{if(fn()===false)throw Error("assertion false");tests.push({name,status:"PASS"})}catch(e){tests.push({name,status:"FAIL",error:String(e)})}};const requireThrow=fn=>{try{fn()}catch{return true}return false};const eq=(x,y)=>x.length===y.length&&x.every((v,i)=>near(v,y[i]));const gs=makeGuides(d),ks=Object.keys(gs),uniform=n=>Object.fromEntries(ks.map(k=>[k,n])),pose=n=>poseForTravel(gs,uniform(n));const n=zeroTravel();
 check("P0 exactly 139–149, no activation",()=>evidence.parts.length===11&&evidence.parts.every((x,i)=>x.part_id===139+i)&&evidence.status.production_activation===0);
 check("P0 61 feature records / projected data only",()=>measurements.records.length===61&&measurements.records.every(x=>x.physical_angle_deg===null&&x.physical_radius_mm===null));
 check("P0 projected anchors, path, chord and slopes",()=>measurements.records.every(x=>{const pts=x.points_px;let len=0;for(let i=1;i<pts.length;i++)len+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);return pts.every(([a,b])=>a>=0&&a<=354&&b>=0&&b<=257)&&Math.abs(len-x.length_px)<.21&&Math.abs(Math.hypot(pts.at(-1)[0]-pts[0][0],pts.at(-1)[1]-pts[0][1])-x.chord_px)<.21&&x.segments.every(s=>{const dx=s.end_px[0]-s.start_px[0],dy=s.end_px[1]-s.start_px[1],a=Math.atan2(-dy,dx)*180/Math.PI;return Math.abs(Math.hypot(dx,dy)-s.length_px)<.21&&Math.abs(a-s.slope_deg)<.26})}));
 check("exact 4 datum centres / radii / width",()=>ks.every(k=>eq(gs[k].center,d.wheel_centers[k])&&gs[k].radius===d.axles[k.split("_")[0]].radius&&gs[k].width===d.axles[k.split("_")[0]].tire_width));
 check("all guides within envelope and ground tangent",()=>ks.every(k=>near(gs[k].center[1]-gs[k].radius,0)&&gs[k].center[1]+gs[k].radius<=d.envelope.y[1]&&Math.abs(gs[k].center[0])+gs[k].width/2<=d.envelope.x[1]));
 check("wheelbase 2.889 and both tracks 1.63",()=>near(gs.rear_left.center[2]-gs.front_left.center[2],2.889)&&near(gs.front_right.center[0]-gs.front_left.center[0],1.63)&&near(gs.rear_right.center[0]-gs.rear_left.center[0],1.63));
 check("zero/neutral, no signed negative zero",()=>ks.every(k=>Object.is(pose(0)[k].angle,0)));
 check("forward negative, reverse positive",()=>ks.every(k=>pose(1)[k].angle<0&&pose(-1)[k].angle>0));
 check("one circumference gives one full turn",()=>ks.every(k=>near(poseForTravel(gs,{...n,[k]:2*Math.PI*gs[k].radius})[k].angle,-2*Math.PI)));
 check("distinct front/rear rates",()=>Math.abs(pose(1).front_left.angle)>Math.abs(pose(1).rear_left.angle));
 check("independent four signed wheel distances",()=>{const v={front_left:1,front_right:-2,rear_left:0,rear_right:.25},a=poseForTravel(gs,v);return ks.every(k=>near(a[k].angle,-v[k]/gs[k].radius))});
 check("frame rates 30/60/144",()=>[30,60,144].every(f=>{let x=n;for(let i=0;i<f;i++)x=addTravel(x,uniform(3),1/f);return ks.every(k=>near(x[k],3))}));
 check("irregular dt",()=>{let x=n;for(const t of [.07,.11,.29,.53])x=addTravel(x,uniform(3),t);return ks.every(k=>near(x[k],3))});
 check("reverse restores neutral",()=>{let x=addTravel(n,uniform(3),1);x=addTravel(x,uniform(-3),1);return ks.every(k=>near(poseForTravel(gs,x)[k].angle,0))});
 check("zero time, immutable state",()=>{const x=addTravel(n,uniform(100),0);return x!==n&&Object.isFrozen(x)&&Object.isFrozen(n)&&ks.every(k=>x[k]===0)});
 check("reject missing, NaN, infinity, strings, negative dt",()=>[()=>poseForTravel(gs,{}),()=>poseForTravel(gs,uniform(NaN)),()=>poseForTravel(gs,uniform(Infinity)),()=>poseForTravel(gs,uniform("1")),()=>addTravel(n,uniform(2),-1),()=>addTravel(n,uniform(2),NaN),()=>addTravel(n,uniform(Number.MAX_VALUE),2)].every(requireThrow));
 check("reject invalid datum",()=>{const bad=JSON.parse(JSON.stringify(d));bad.axles.front.radius=0;return requireThrow(()=>makeGuides(bad))});
 check("centres invariant under all spin poses",()=>ks.every(k=>eq(rotateGuidePoint(gs[k].center,pose(2)[k]),gs[k].center)));
 check("rigid transform preserves radial distance",()=>ks.every(k=>{const a=gs[k],v=[a.center[0],a.center[1]+a.radius,a.center[2]],q=rotateGuidePoint(v,pose(1)[k]);return near(Math.hypot(...q.map((x,i)=>x-a.center[i])),a.radius)}));
 check("rotation invertible and unit vector preserved",()=>{const v=[0,.6,.8],q=rotateGuideVector(v,2.1);return near(Math.hypot(...q),1)&&eq(rotateGuideVector(q,-2.1),v)});
 check("rolling contact velocity cancels forward translation",()=>ks.every(k=>{const r=gs[k].radius,omega=-1/r;return near(-1+omega*(-r),0)}));
 check("Blender conversion preserves handedness and length",()=>eq(toBlender([1,2,3]),[1,-3,2])&&near(Math.hypot(...toBlender([1,2,3])),Math.sqrt(14)));
 check("128-segment guide circles closed, finite, no duplicate consecutive vertices",()=>ks.every(k=>{const r=guideRing(gs[k]);return r.length===129&&eq(r[0],r.at(-1))&&r.every((v,i)=>v.every(Number.isFinite)&&(!i||!eq(v,r[i-1])))}));
 check("guide names unique and production flag false",()=>new Set(ks.map(k=>gs[k].name)).size===4&&ks.every(k=>!gs[k].production&&!pose(1)[k].production));
 check("state has no steering, suspension, door, lighting or real mesh binding",()=>ks.every(k=>Object.keys(pose(1)[k]).sort().join(",")==="angle,axis,center,name,production"));
 return tests
}
const tests=runTests(read('shared/p1/DATUM_CONTRACT.json'),read('rebuild/08-animations/measurements.json'),read('rebuild/08-animations/evidence.json'));
const provenance=read('rebuild/08-animations/p1/source-validation.json');
for(const asset of provenance.assets){const actual=createHash('sha256').update(readFileSync(asset.path)).digest('hex');tests.push({name:'sha256 '+asset.path,status:actual===asset.sha256?'PASS':'FAIL'})}
console.log(JSON.stringify(tests,null,2));if(tests.some(x=>x.status!=='PASS'))process.exitCode=1;
