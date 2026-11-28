function sub(a,b){return a.map((x,i)=>x-b[i]);}

function dist(a,b){return Math.hypot(...sub(a,b));}

function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}

function unit(a){let l=Math.hypot(...a);if(!(l>0))throw Error("zero vector");return a.map(x=>x/l);}

function angle(a,b){return Math.acos(Math.max(-1,Math.min(1,unit(a).reduce((s,x,i)=>s+x*unit(b)[i],0))))*180/Math.PI;}

function meshPoints(mesh){if(mesh.length%21||!mesh.every(Number.isFinite))throw Error("bad mesh");let pts=[];for(let i=0;i<mesh.length;i+=7)pts.push([mesh[i],mesh[i+1],mesh[i+2]]);return pts;}

function box(pts){return {min:[0,1,2].map(i=>pts.reduce((m,p)=>Math.min(m,p[i]),Infinity)),max:[0,1,2].map(i=>pts.reduce((m,p)=>Math.max(m,p[i]),-Infinity))};}

function rotateY(p,pivot,deg,travel=0){let a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a),[x,y,z]=sub(p,pivot);return [pivot[0]+c*x+s*z,pivot[1]+y+travel,pivot[2]-s*x+c*z];}

function tireBox(w,sign,deg,travel){let a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a),x=sign*w.x,y=w.r+travel;const ex=Math.abs(c)*w.w/2+Math.abs(s)*w.r,ez=Math.abs(s)*w.w/2+Math.abs(c)*w.r;return {min:[x-ex,y-w.r,w.z-ez],max:[x+ex,y+w.r,w.z+ez]};}

function overlap(a,b){return a.min.every((x,i)=>x<b.max[i]&&a.max[i]>b.min[i]);}

function inside(p,b,eps=1e-6){return p.every((x,i)=>x>=b.min[i]-eps&&x<=b.max[i]+eps);}

function rotateDoor(p,pivot,deg){const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a),[x,y,z]=sub(p,pivot);return [pivot[0]+c*x-s*y,pivot[1]+s*x+c*y,pivot[2]+z];}

function audit(d,m){let checks=0;const ok=(x,msg)=>{checks++;if(!x)throw Error(msg);};const near=(a,b,msg)=>ok(dist(a,b)<=1e-9,msg);const {side,rear,roof,floor,wheel,anim,hood}=m;let g0=0,g1=0,nAngle=0,altMin=Infinity,altMax=0,roofErr=0,guideErr=0,glBeltDiff=0;
for(const variant of ["A","B"]){for(let i=0;i<=1000;i++){const v=i/1000,a=side.surface(1,v,variant),b=rear.surface(0,v,"sharedR2"),alt=rear.surface(0,v,"sideR1");g0=Math.max(g0,dist(a,b));ok(dist(a,b)<=1e-9,"actual seam");altMin=Math.min(altMin,dist(a,alt));altMax=Math.max(altMax,dist(a,alt));const h=1e-6,du=sub(a,side.surface(1-h,v,variant)),dr=sub(rear.surface(h,v,"sharedR2"),b);g1=Math.max(g1,angle(du,dr));const v0=Math.max(0,v-h),v1=Math.min(1,v+h),dv1=sub(side.surface(1,v1,variant),side.surface(1,v0,variant)),dv2=sub(rear.surface(0,v1,"sharedR2"),rear.surface(0,v0,"sharedR2"));nAngle=Math.max(nAngle,angle(cross(du,dv1),cross(dr,dv2)));const p=roof.lower("A",v),q=hood.surface(1,v);roofErr=Math.max(roofErr,dist(p,q));near(p,q,"actual hood");near(side.glassBoundary(v),side.surface(v,1,variant),"belt shared A/B");glBeltDiff=Math.max(glBeltDiff,dist(side.glassBoundary(v),side.surface(v,1,variant)));}for(const s of ["L","R"]){let p=roof.sideGuide(variant,s,1),q=side.glassBoundary(0);if(s==="R")q=[-q[0],q[1],q[2]];guideErr=Math.max(guideErr,dist(p,q));near(p,q,"guide endpoint only");near(roof.sideGuide(variant,s,0),roof.pillar(variant,s,0),"guide root");}}
ok(g1<.01&&nAngle<.01,"sampled tangents and normals");ok(altMin>.1,"alternate rejected not selected");
const tess={sideSegments:12,rearSegments:32,commonParameters:[],sideOnly:0,rearOnly:0,maxChordResidualM:0};for(let i=0;i<=12;i++){if(i*32%12===0)tess.commonParameters.push(i/12);else tess.sideOnly++;}for(let i=0;i<=32;i++)if(i*12%32!==0)tess.rearOnly++;
const a=side.surface(1,0,"A"),b=side.surface(1,1,"A");for(let i=0;i<=1000;i++){const t=i/1000,p=a.map((x,j)=>x+(b[j]-x)*t);tess.maxChordResidualM=Math.max(tess.maxChordResidualM,dist(p,rear.surface(0,t,"sharedR2")));}ok(tess.maxChordResidualM<=1e-9,"collinear seam");
const floorResults={},sideMesh={},rearMesh={},wheelResults={},door={},sweep=[];
for(const k of ["A","B"]){const p=meshPoints(side.geometry(k));sideMesh[k]={triangles:p.length/3,box:box(p)};const f=meshPoints(floor.geometry(k)),fb=box(f),boxes=floor.segmentBoxes(k);ok(f.every(p=>inside(p,d.IF08.sharedStudyEnvelope)),"actual floor inside proposed study box");floorResults[k]={triangles:f.length/3,box:fb,thickness:floor.variants[k].thickness,frontStaticZGapM:fb.min[2]+1.052,rearStaticZGapM:1.092-fb.max[2],wheelAabbOverlapCases:0};door[k]=[];for(const deg of d.dynamic.doorProxy.anglesDeg){const transformed=p.map(x=>rotateDoor(x,d.dynamic.doorProxy.pivot,-deg)),bb=box(transformed);let count=0;for(const axle of ["front","rear"])for(const sign of [-1,1])if(overlap(bb,tireBox(d.dynamic.wheels[axle],sign,0,0)))count++;door[k].push({angleDeg:deg,box:bb,staticTireAabbOverlapCount:count,floorAabbOverlap:overlap(bb,fb)});}for(const axle of ["front","rear"])for(const sign of [-1,1])for(const steer of axle==="front"?d.dynamic.wheels.steerDegrees:d.dynamic.wheels.rearSteerDegrees)for(const travel of d.dynamic.wheels.travelM){const tb=tireBox(d.dynamic.wheels[axle],sign,steer,travel),hits=boxes.filter(x=>overlap(x,tb)).length;if(hits)floorResults[k].wheelAabbOverlapCases++;sweep.push({variant:k,axle,sign,steer,travel,floorSegmentAabbHits:hits});}}
for(const k of ["sharedR2","sideR1"]){let p=meshPoints(rear.geometry(k));rearMesh[k]={triangles:p.length/3,box:box(p)};}
for(const s of ["left","right"]){const pivot=wheel.part.pivots[s],sign=s==="left"?-1:1;near(pivot,anim.mock[s],"actual pivot");const local=meshPoints(wheel.geometry({side:s,space:"local"})),vehicle=meshPoints(wheel.geometry({side:s,space:"vehicle"}));ok(local.length===vehicle.length,"mesh length");let max=0,maxSpin=0;for(let i=0;i<local.length;i++){const p=local[i].map((x,j)=>x+pivot[j]);max=Math.max(max,dist(p,vehicle[i]));const a=anim.transformPoint(vehicle[i],pivot,anim.deltaAngle(.7,.359)),b=anim.transformPoint(local[i],[0,0,0],anim.deltaAngle(.7,.359),pivot);maxSpin=Math.max(maxSpin,dist(a,b));}ok(max<2e-7&&maxSpin<2e-7,"actual rim coordinate spaces");let cases=0,out=0;for(const deg of d.dynamic.wheels.steerDegrees)for(const travel of d.dynamic.wheels.travelM){const tb=tireBox(d.dynamic.wheels.front,sign,deg,travel);cases++;for(const p of vehicle)if(!inside(rotateY(p,pivot,deg,travel),tb))out++;}ok(out===0,"rim within swept hypothetical tire AABB");wheelResults[s]={triangles:vehicle.length/3,localVehicleMaxM:max,spinSpaceMaxM:maxSpin,steerTravelCases:cases,outsideTireAabbVertices:out};}
return {status:"PASS_DIAGNOSTIC_NOT_TECHNICAL_ACCEPTANCE",checks,g0M:g0,maxLongitudinalTangentAngleDeg:g1,maxSurfaceNormalAngleDeg:nAngle,sideR1MismatchRangeM:[altMin,altMax],tessellation:tess,hoodAResidualM:roofErr,guideToBeltEndpointM:guideErr,sideBeltABResidualM:glBeltDiff,sideMesh,rearMesh,floor:floorResults,wheel:wheelResults,doorProxy:door,sweepCases:sweep.length,sweep,sweptOverlapCases:sweep.filter(x=>x.floorSegmentAabbHits>0).length,limits:"AABB overlaps are conservative candidates, not collisions. No complete door/glass/tire/arch/cabin shell, no continuous sweep or physical clearance acceptance. Mesh T-junction unresolved."};}
export {audit,tireBox,rotateDoor};
