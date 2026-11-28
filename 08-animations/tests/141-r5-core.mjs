export function run(T,A,W,H,F,Arch,hash){
 const rows=[],metrics={},test=(name,fn)=>{try{fn();rows.push({name,status:"PASS"})}catch(e){rows.push({name,status:"FAIL",error:String(e)})}};
 const ok=(v,m)=>{if(!v)throw Error(m)},near=(a,b,e=1e-10)=>ok(Math.abs(a-b)<=e,`${a} != ${b}`),bad=fn=>{let yes=false;try{fn()}catch{yes=true}ok(yes,"expected rejection")},rad=d=>d*Math.PI/180,sub=(a,b)=>a.map((x,i)=>x-b[i]),dist=(a,b)=>Math.hypot(...sub(a,b)),p=(g,i)=>[g[i],g[i+1],g[i+2]],dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const cfg=(side,offset=false)=>T.config({axis:offset?[.12,1,.08]:[0,1,0],pivot:A.mock[side].map((x,i)=>x+(offset?[.023,-.03,.015][i]:0)),center:A.mock[side],travelAxis:[0,1,0],minAngleRad:rad(-35),maxAngleRad:rad(35),minTravelM:-.05,maxTravelM:.05,rateRadPerSecond:1.2});
 test("explicit config / invalid inputs / reset",()=>{const c=cfg("left");near(T.reset(c).angleRad,0);bad(()=>T.config({...c,axis:[0,0,0]}));bad(()=>T.config({...c,pivot:null}));bad(()=>T.config({...c,maxAngleRad:undefined}));bad(()=>T.config({...c,rateRadPerSecond:0}));bad(()=>T.state(c,1,0));bad(()=>T.state(c,0,.06));bad(()=>T.advance(c,T.reset(c),{targetAngleRad:0,travelM:0,dtSeconds:-1}));bad(()=>T.transform(c,T.reset(c),[0,0,0],{space:"unknown",spinAngleRad:0,rotating:true}));bad(()=>T.normal(c,T.reset(c),[0,1,0],{spinAngleRad:NaN,rotating:false}));});
 test("FPS independence and independent left/right",()=>{metrics.fps={};for(const fps of [24,30,60,144,240]){let a=T.reset(cfg("left")),b=T.reset(cfg("right"));for(let i=0;i<fps;i++){a=T.advance(cfg("left"),a,{targetAngleRad:.5,travelM:.02,dtSeconds:1/fps});b=T.advance(cfg("right"),b,{targetAngleRad:-.3,travelM:0,dtSeconds:1/fps})}near(a.angleRad,.5);near(b.angleRad,-.3);metrics.fps[fps]=[a.angleRad,b.angleRad]}});
 test("rate before target; irregular time; explicit travel and no overshoot",()=>{const c=cfg("left");let s=T.reset(c);for(const dt of [.01,.03,.04,.02])s=T.advance(c,s,{targetAngleRad:.5,travelM:.01,dtSeconds:dt});near(s.angleRad,.12);near(s.travelM,.01);near(T.advance(c,s,{targetAngleRad:-.1,travelM:0,dtSeconds:0}).angleRad,.12);near(T.advance(c,s,{targetAngleRad:-.1,travelM:0,dtSeconds:1}).angleRad,-.1)});
 test("offset inclined pivot invariant under steer; travel separate; caliper no spin",()=>{const c=cfg("left",true),s=T.state(c,.4,.02),q=T.transform(c,s,c.pivot,{space:"vehicle",rotating:false,spinAngleRad:7});near(dist(q,[c.pivot[0],c.pivot[1]+.02,c.pivot[2]]),0);const b=T.bindings(c,s,3);ok(b.caliper.spinAngleRad===0&&!b.spin.groups.includes("brakeCaliper"),"caliper");const marker=[0,.1,0],v=T.transform(c,s,marker,{space:"local",rotating:false,spinAngleRad:0}),z=T.transform(c,s,marker,{space:"local",rotating:false,spinAngleRad:2});near(dist(v,z),0);ok(dist(v,T.transform(c,s,marker,{space:"local",rotating:true,spinAngleRad:2}))>.05,"spin absent")});
 const bytes=g=>new Uint8Array(g.buffer,g.byteOffset,g.byteLength);
 metrics.mesh={};
 for(const side of ["left","right"])for(const [id,M] of [["095",W],["096",H]]){
  test(side+" "+id+" actual mesh composition, normals, winding and immutable buffers",()=>{
   const g=M.geometry({side,space:"local"}),v=id==="095"?M.geometry({side,space:"vehicle"}):null,original=hash(bytes(g)),vehicleHash=v?hash(bytes(v)):null;let maxError=0,maxNormal=0,minDot=1,maxEdge=0,count=0;const c=cfg(side,true);
   for(const [a,t,sp] of [[0,0,0],[.4,.03,-1.3],[-.5,-.04,.77]]){
    const s=T.state(c,a,t),o={space:"local",spinAngleRad:sp,rotating:true};
    for(let i=0;i<g.length;i+=21){const q=[0,7,14].map(j=>T.transform(c,s,p(g,i+j),o)),ns=[0,7,14].map(j=>T.normal(c,s,p(g,i+j+3),o));const n=cross(sub(q[1],q[0]),sub(q[2],q[0]));ok(Math.hypot(...n)>1e-14,"degenerate");for(let j=0;j<3;j++){const off=i+j*7,old=p(g,off),world=v?p(v,off):old.map((x,k)=>x+c.center[k]),q2=T.transform(c,s,world,{...o,space:"vehicle"});maxError=Math.max(maxError,dist(q[j],q2));maxNormal=Math.max(maxNormal,Math.abs(Math.hypot(...ns[j])-Math.hypot(...p(g,off+3))));minDot=Math.min(minDot,dot(n,ns[j])/(Math.hypot(...n)*Math.hypot(...ns[j])));maxEdge=Math.max(maxEdge,Math.abs(dist(q[j],q[(j+1)%3])-dist(old,p(g,i+(j+1)%3*7))));count++;}}
   }
   ok(maxError<2e-7&&maxNormal<1e-10&&maxEdge<1e-10&&minDot>.99,"rigid invariant");ok(hash(bytes(g))===original&&(!v||hash(bytes(v))===vehicleHash),"source bytes");metrics.mesh[side+id]={triangles:g.length/21,vertexChecks:count,rawSha256:original,vehicleRawSha256:vehicleHash,maxErrorM:maxError,maxNormalLengthError:maxNormal,minWindingDot:minDot,maxEdgeErrorM:maxEdge,unchanged:true};
  });
 }
 // Clip triangle against axial slab, then minimize distance to axis on its projected convex polygon.
 function cylinderHit(tri,h,r){
  let poly=tri.map(x=>[...x]);
  for(const sign of [-1,1]){const next=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],da=h-sign*a[0],db=h-sign*b[0];if(da>=0)next.push(a);if((da>=0)!==(db>=0)){const t=da/(da-db);next.push(a.map((x,k)=>x+(b[k]-x)*t))}}poly=next;if(!poly.length)return false}
  let best=Infinity,pos=false,neg=false,area=0;
  for(let i=0;i<poly.length;i++){const a=poly[i].slice(1),b=poly[(i+1)%poly.length].slice(1),d=sub(b,a),len=dot(d,d),t=len?Math.max(0,Math.min(1,-dot(a,d)/len)):0;best=Math.min(best,Math.hypot(a[0]+t*d[0],a[1]+t*d[1]));const z=a[0]*b[1]-a[1]*b[0];area+=z;pos||=z>1e-15;neg||=z< -1e-15}
  if(Math.abs(area)>1e-15&&!(pos&&neg))best=0;
  return best<=r+1e-12;
 }
 test("triangle/cylinder narrow phase negative and edge-only witnesses",()=>{ok(cylinderHit([[-.2,.5,0],[.2,-.5,0],[.2,.5,.1]],.1,.2),"edge crossing");ok(!cylinderHit([[.2,0,0],[.3,.1,0],[.3,0,.1]],.1,.2),"outside slab");ok(!cylinderHit([[0,.3,.3],[0,.4,.3],[0,.3,.4]],.1,.2),"outside disk");ok(cylinderHit([[0,-1,-1],[0,1,-1],[0,0,1]],.1,.2),"contains axis")});
 const hood=F.geometry(),hoodHash=hash(bytes(hood)),r=W.frame.tireRadius,h=W.frame.tireWidth/2;
 const local=(v,c,a)=>T.rotate(sub(v,c),[0,1,0],-a);
 // AABB triangle-to-cylinder lower bound: separation of superset to solid cylinder.
 function probe(side,a,y){
  const center=A.mock[side].map((x,i)=>x+(i===1?y:0));let lower=Infinity,hit=0,possible=0,inside=0,first=null;
  for(let i=0;i<hood.length;i+=21){const tri=[0,7,14].map(j=>local(p(hood,i+j),center,a)),mn=[0,1,2].map(k=>Math.min(...tri.map(v=>v[k]))),mx=[0,1,2].map(k=>Math.max(...tri.map(v=>v[k]))),d=k=>Math.max(0,mn[k],-mx[k]),gap=Math.hypot(Math.max(0,d(0)-h),Math.max(0,Math.hypot(d(1),d(2))-r));lower=Math.min(lower,gap);if(gap<=2e-7){possible++;if(cylinderHit(tri,h,r)){hit++;if(first===null)first=i/21}}for(const v of tri)if(Math.abs(v[0])<h-2e-7&&Math.hypot(v[1],v[2])<r-2e-7)inside++;
  }return {lowerBoundM:lower,possible,triangleHits:hit,insideVertexOccurrences:inside,firstTriangle:first}
 }
 metrics.hood={rawSha256:hoodHash,grid:[],sweep:{}};
 test("actual 002 exact narrow-phase proxy and owner R4 witness counts",()=>{for(const side of ["left","right"]){for(const deg of [-35,-30,-15,0,15,30,35])for(const y of [-.05,0,.05]){const q=probe(side,rad(deg),y),owner=Arch.probe(hood,Arch.state(W.frame,side,deg,y));ok(q.possible===owner.possibleTriangles&&q.insideVertexOccurrences===owner.insideVertexOccurrences,"owner diagnostic mismatch");metrics.hood.grid.push({side,deg,y,...q});}const q=metrics.hood.grid.find(v=>v.side===side&&v.deg===(side==="left"?-30:30)&&v.y===.05);ok(q.insideVertexOccurrences===42&&q.triangleHits>0,"missing overlap") }});
 // Cover the entire 2D yaw/heave rectangle conservatively; midpoint intersection is a witness, not all poses.
 test("continuous 2D sweep cell classification, conservative motion bound",()=>{for(const side of ["left","right"]){const leaves=[],maxDepth=7,L=Math.hypot(r,h);function cell(a,b,y,z,depth){const m=(a+b)/2,n=(y+z)/2,q=probe(side,m,n),motion=L*(b-a)/2+(z-y)/2;let status;if(q.triangleHits>0)status="contains-proxy-intersection";else if(q.lowerBoundM>motion+2e-7)status="separated-all-poses";else if(depth===maxDepth)status="unresolved";else{if(L*(b-a)>z-y){cell(a,m,y,z,depth+1);cell(m,b,y,z,depth+1)}else{cell(a,b,y,n,depth+1);cell(a,b,n,z,depth+1)}return}leaves.push({yawDeg:[a*180/Math.PI,b*180/Math.PI],heaveM:[y,z],status,motionBoundM:motion,midpoint:q})}cell(rad(-35),rad(35),-.05,.05,0);const counts={};for(const q of leaves)counts[q.status]=(counts[q.status]||0)+1;ok(counts["contains-proxy-intersection"]>0||metrics.hood.grid.some(v=>v.side===side&&v.triangleHits>0),"missing witness");metrics.hood.sweep[side]={counts,leaves,maxDepth};}});
 test("hood buffer unmodified and actual arch/kingpin unknown",()=>{ok(hash(bytes(hood))===hoodHash,"hood changed");ok(Arch.part.finalArchCurve===null&&Arch.part.finalSteer===null&&Arch.part.finalTravel===null,"unexpected final arch")});
 return {rows,metrics,limits:"No tire/arch/knuckle mesh. Solid cylinder triangle intersection only; adaptive cells with midpoint witness not fully colliding, unresolved not accepted; no physical clearance."};
}
