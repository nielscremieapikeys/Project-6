export function run140(R,A){
 const tests=[],metrics={fps:{},radiusM:R.mock.radiusM,axis:R.mock.axis,pivots:{left:R.mock.left,right:R.mock.right}};
 const ok=(v,m)=>{if(!v)throw Error(m)},near=(a,b,t=1e-10)=>ok(Number.isFinite(a)&&Math.abs(a-b)<=t,`${a} != ${b}`),eq=(a,b)=>ok(JSON.stringify(a)===JSON.stringify(b),"equality"),bad=fn=>{let e=false;try{fn()}catch{e=true}ok(e,"expected rejection")},test=(name,fn)=>{try{fn();tests.push({name,status:"PASS"})}catch(e){tests.push({name,status:"FAIL",error:String(e)})}};
 const radius=R.mock.radiusM;
 test("rear-only datum and wheelbase",()=>{eq(R.mock.left,[-.815,.386,1.478]);eq(R.mock.right,[.815,.386,1.478]);eq(R.mock.axis,[1,0,0]);near(R.mock.left[2]-A.mock.left[2],2.889);ok(radius!==A.mock.radiusM,"front radius leaked")});
 test("forward reverse and zero",()=>{near(R.deltaAngle(1),-1/radius);near(R.deltaAngle(-1),1/radius);near(R.deltaAngle(0),0)});
 test("one circumference one negative revolution",()=>near(R.deltaAngle(2*Math.PI*radius),-2*Math.PI));
 test("independent opposite travel and one side stopped",()=>{const s=R.advance(R.reset(),{leftDistanceM:1.7,rightDistanceM:-.8});near(s.leftAngleRad,-1.7/radius);near(s.rightAngleRad,.8/radius);const q=R.advance(s,{leftDistanceM:0,rightDistanceM:.8});near(q.leftAngleRad,s.leftAngleRad);near(q.rightAngleRad,0);ok(Object.isFrozen(s),"immutable")});
 test("explicit unequal radii",()=>{const s=R.advance(R.reset(),{leftDistanceM:2,rightDistanceM:2,leftRadiusM:.38,rightRadiusM:.4});near(s.leftAngleRad,-2/.38);near(s.rightAngleRad,-5)});
 for(const fps of [24,30,60,144,240])test(fps+" FPS",()=>{let s=R.reset();for(let i=0;i<fps*2;i++)s=R.advanceVelocity(s,{dtSeconds:1/fps,leftSpeedMps:10,rightSpeedMps:-3});near(s.leftAngleRad,-20/radius);near(s.rightAngleRad,6/radius);metrics.fps[fps]={left:s.leftAngleRad,right:s.rightAngleRad,errorRad:Math.max(Math.abs(s.leftAngleRad+20/radius),Math.abs(s.rightAngleRad-6/radius))}});
 test("irregular dt",()=>{let s=R.reset();for(const dt of [.011,.23,.09,.669,1])s=R.advanceVelocity(s,{dtSeconds:dt,leftSpeedMps:10,rightSpeedMps:-3});near(s.leftAngleRad,-20/radius);near(s.rightAngleRad,6/radius)});
 test("zero dt reset independent front state",()=>{const s=R.createState(-3,7);eq(R.advanceVelocity(s,{dtSeconds:0,leftSpeedMps:1,rightSpeedMps:1}),s);eq(R.reset(),{leftAngleRad:0,rightAngleRad:0});const front=A.advance(A.reset(),{leftDistanceM:1,rightDistanceM:1,leftRadiusM:A.mock.radiusM,rightRadiusM:A.mock.radiusM});near(front.leftAngleRad,-1/A.mock.radiusM);eq(s,{leftAngleRad:-3,rightAngleRad:7})});
 test("invalid distances and radii",()=>{for(const v of [0,-1,null,NaN,Infinity,".386"])bad(()=>R.advance(R.reset(),{leftDistanceM:1,rightDistanceM:1,leftRadiusM:v}));for(const v of [undefined,NaN,Infinity,"1"])bad(()=>R.advance(R.reset(),{leftDistanceM:v,rightDistanceM:0}));bad(()=>R.advance({},{}));bad(()=>R.advance(R.reset(),null));bad(()=>R.deltaAngle(Number.MAX_VALUE,Number.MIN_VALUE))});
 test("invalid time speed angle",()=>{for(const dt of [-1,NaN,Infinity,undefined])bad(()=>R.advanceVelocity(R.reset(),{dtSeconds:dt,leftSpeedMps:1,rightSpeedMps:1}));bad(()=>R.advanceVelocity(R.reset(),{dtSeconds:1,leftSpeedMps:Infinity,rightSpeedMps:1}));bad(()=>R.createState(NaN,0));bad(()=>R.bindings({leftAngleRad:0,rightAngleRad:NaN}))});
 test("unwrapped interpolation",()=>{near(R.interpolateAngle(0,-4*Math.PI,.5),-2*Math.PI);bad(()=>R.interpolateAngle(0,1,-.1))});
 test("fixed pivots and ground contact sign",()=>{for(const p of [R.mock.left,R.mock.right]){R.transformPoint(p,p,-.7).forEach((v,i)=>near(v,p[i]));near(R.transformPoint([p[0],p[1]+radius,p[2]],p,-Math.PI/2)[2],p[2]-radius)}near(-10+(-10/radius)*(-radius),0)});
 test("rear caliper fixed and spin groups",()=>{const b=R.bindings(R.advance(R.reset(),{leftDistanceM:1,rightDistanceM:-1}));for(const side of ["left","right"]){eq(b[side].spin.pivot,R.mock[side]);eq(b[side].spin.groups,["rim","tire","rotatingHub","brakeDisc"]);near(b[side].caliper.spinAngleRad,0);eq(b[side].caliper.inherits,"rearSuspensionAndKnuckleOnly")}near(b.left.spin.angleRad,-1/radius);near(b.right.spin.angleRad,1/radius)});
 test("custom pivot no front default",()=>{eq(R.bindings(R.reset(),{left:[-1,.4,1.5],right:[1,.4,1.5]}).left.spin.pivot,[-1,.4,1.5]);bad(()=>R.bindings(R.reset(),{}))});
 test("synthetic rear ring local vehicle rigid equivalence",()=>{let count=0,err=0;for(const side of ["left","right"]){const pivot=R.mock[side];for(let i=0;i<128;i++){const a=2*Math.PI*i/128,local=[side==="left"?-.1:.1,.3*Math.cos(a),.3*Math.sin(a)],world=local.map((x,k)=>x+pivot[k]);for(const angle of [0,-.9,1.3,2*Math.PI]){const x=R.transformPoint(world,pivot,angle),y=R.transformPoint(local,[0,0,0],angle,pivot);err=Math.max(err,Math.hypot(...x.map((v,k)=>v-y[k])));near(Math.hypot(...R.transformNormal([0,Math.cos(a),Math.sin(a)],angle)),1);near(Math.hypot(x[1]-pivot[1],x[2]-pivot[2]),.3);count++}}}ok(err<1e-10,"mock coordinate error");metrics.mock={vertexComparisons:count,maxSpaceErrorM:err,realRearMesh:false}});
 return {tests,metrics};
}
export function runClear(A,R,H,W,B,C,WM,S){
 const tests=[],report={};const ok=(v,m)=>{if(!v)throw Error(m)},test=(name,fn)=>{try{fn();tests.push({name,status:"PASS"})}catch(e){tests.push({name,status:"FAIL",error:String(e)})}};
 const yaw=(p,a)=>[Math.cos(a)*p[0]+Math.sin(a)*p[2],p[1],-Math.sin(a)*p[0]+Math.cos(a)*p[2]],sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),p=(g,i)=>[g[i],g[i+1],g[i+2]],rad=d=>d*Math.PI/180;
 const bounds=g=>{let min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(let i=0;i<g.length;i+=7)for(let k=0;k<3;k++){min[k]=Math.min(min[k],g[i+k]);max[k]=Math.max(max[k],g[i+k])}return {min,max}},sep=(a,b)=>Math.max(...a.min.map((x,i)=>Math.max(x-b.max[i],b.min[i]-a.max[i],0))),bytes=g=>new Uint8Array(g.buffer,g.byteOffset,g.byteLength).slice(),same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
 const hood=H.geometry(),orig=bytes(hood),hb=bounds(hood),r=W.frame.tireRadius,half=W.frame.tireWidth/2,range=WM.sweepHypotheses;
 function probe(mesh,center,a,r,half,pad=0){
  let possibleTriangles=0,insideVertexOccurrences=0,minimumLowerBoundM=Infinity,firstWitness=null;
  for(let i=0;i<mesh.length;i+=21){
   const v=[0,7,14].map(j=>yaw(sub(p(mesh,i+j),center),-a)),mn=[0,1,2].map(k=>Math.min(...v.map(q=>q[k]))),mx=[0,1,2].map(k=>Math.max(...v.map(q=>q[k])));
   const nearest=k=>Math.max(0,mn[k],-mx[k]),gx=Math.max(mn[0]-half,-half-mx[0],0),gr=Math.max(Math.hypot(nearest(1),nearest(2))-r,0),dist=Math.hypot(gx,gr);
   minimumLowerBoundM=Math.min(minimumLowerBoundM,dist);if(dist<=pad+2e-7)possibleTriangles++;
   v.forEach((q,j)=>{if(Math.abs(q[0])<half-2e-7&&Math.hypot(q[1],q[2])<r-2e-7){insideVertexOccurrences++;if(!firstWitness)firstWitness={triangle:i/21,vertex:j,vehicle:p(mesh,i+j*7),wheelLocal:q}}});
  }return {possibleTriangles,insideVertexOccurrences,minimumLowerBoundM,firstWitness};
 }
 function cylinderBox(c,a,r,h,pad=0){const e=[h*Math.abs(Math.cos(a))+r*Math.abs(Math.sin(a))+pad,r+pad,h*Math.abs(Math.sin(a))+r*Math.abs(Math.cos(a))+pad];return {min:sub(c,e),max:add(c,e)}}
 function supportMax(a,b,limit){const t=Math.min(limit,Math.atan2(b,a));return a*Math.cos(t)+b*Math.sin(t)}
 function continuous(c,r,h,limit,travel,pad){const e=[supportMax(h,r,limit)+pad,r+travel+pad,supportMax(r,h,limit)+pad];return {min:sub(c,e),max:add(c,e)}}
 test("actual 095 and Shared 05 datums agree; limits not approved",()=>{for(const side of ["left","right"])ok(JSON.stringify(W.part.pivots[side])===JSON.stringify(A.mock[side]),"pivot");ok(S.dynamic.wheels.rear.r===R.mock.radiusM&&S.dynamic.wheels.rear.z===R.mock.left[2]&&S.dynamic.wheels.rear.w===R.mock.widthM,"rear datum");ok(range.finalSteer===null&&range.finalTravel===null&&range.finalClearance===null,"range")});
 report.reproduced=[];report.frontGrid=[];report.continuous={};report.rim={};
 for(const side of ["left","right"]){
  const pivot=W.part.pivots[side],inward=side==="left"?-30:30;
  test(side+" reproduce R3 unpadded 002 witness",()=>{const q=probe(hood,add(pivot,[0,.05,0]),rad(inward),r,half);report.reproduced.push({side,steerDeg:inward,heaveM:.05,...q});ok(q.insideVertexOccurrences===42,"witness count "+q.insideVertexOccurrences);ok(q.possibleTriangles===(side==="left"?27:28),"triangle count "+q.possibleTriangles)});
  test(side+" continuous envelope and actual rim sampled poses",()=>{
   const box=continuous(pivot,r,half,rad(35),.05,.01),rim=W.geometry({side,space:"local"}),old=bytes(rim);let checks=0,maxOverflow=0,vertexChecks=0;
   for(let deg=-35;deg<=35;deg++)for(const dy of [-.05,0,.05]){const c=add(pivot,[0,dy,0]),b=cylinderBox(c,rad(deg),r,half,.01);for(let k=0;k<3;k++)ok(b.min[k]>=box.min[k]-1e-12&&b.max[k]<=box.max[k]+1e-12,"support bound");checks++}
   for(const deg of range.frontSteerDeg)for(const dy of range.verticalTravelM){const c=add(pivot,[0,dy,0]),a=rad(deg),b=cylinderBox(c,a,r,half,.01),q=probe(hood,c,a,r,half,.01);report.frontGrid.push({side,steerDeg:deg,heaveM:dy,paddedBoxGapM:sep(b,hb),...q});for(const spin of [0,-.73,Math.PI/2])for(let i=0;i<rim.length;i+=7){const v=add(c,yaw(A.transformPoint(p(rim,i),[0,0,0],spin),a));for(let k=0;k<3;k++)maxOverflow=Math.max(maxOverflow,b.min[k]-v[k],v[k]-b.max[k]);vertexChecks++}}
   ok(maxOverflow<=2e-7&&same(old,bytes(rim)),"rim bounds or source mutation");report.continuous[side]={box,sampledPoseBoxes:checks,hoodGlobalGapM:sep(box,hb)};report.rim[side]={triangles:rim.length/21,sourceBytesUnchanged:true,maxOverflowM:maxOverflow,vertexChecks,actualFrontOnly:true};
  });
 }
 test("rear proxy vs all actual 057 alternatives separately",()=>{report.rear=[];const pivot=R.mock.left;for(const [revision,mod] of [["R2",B],["R3-technical",C]])for(const variant of ["sharedR2","sideR1"]){const g=mod.geometry(variant),old=bytes(g),records=[];for(const dy of [-.05,0,.05])records.push({heaveM:dy,...probe(g,add(pivot,[0,dy,0]),0,R.mock.radiusM,R.mock.widthM/2,.01)});ok(same(old,bytes(g)),"rear skin mutation");report.rear.push({revision,variant,triangles:g.length/21,records,sourceBytesUnchanged:true})}});
 test("hood source byte-identical",()=>ok(same(orig,bytes(hood)),"hood mutation"));
 report.method={frontYawDeg:[-35,35],frontTravelM:[-.05,.05],camberDeg:0,paddingM:.01,continuous:"Exact union AABB for hypothetical centered solid cylinder yaw and heave; max a*cos(t)+b*sin(t) at min(limit,atan2(b,a)); not continuous narrow-phase clearance.",narrow:"Per-triangle local AABB Euclidean distance lower bound to unpadded solid cylinder; possible when <=pad+epsilon; strict inside vertices are proxy witnesses, not physical tire collisions; no containment or exact triangle/cylinder test.",rear:"Zero yaw diagnostic only, actual rear rim absent, only left rear skin exists; no variant choice or physical clearance."};
 return {tests,report};
}
