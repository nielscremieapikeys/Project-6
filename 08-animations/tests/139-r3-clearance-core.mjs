// 139 R3 diagnostic-only test core; actual source meshes read-only.
export function runR3(A,W,body){
 const rows=[],metrics={},states=[],eps=2e-7,assert=(ok,msg)=>{if(!ok)throw Error(msg)},test=(name,fn)=>{try{fn();rows.push({name,status:"PASS"})}catch(e){rows.push({name,status:"FAIL",error:String(e)})}};
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),dist=(a,b)=>Math.hypot(...sub(a,b)),p=(m,i)=>[m[i],m[i+1],m[i+2]];
 const yaw=(v,a)=>[Math.cos(a)*v[0]+Math.sin(a)*v[2],v[1],-Math.sin(a)*v[0]+Math.cos(a)*v[2]];
 const bounds=(m)=>{const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];for(let i=0;i<m.length;i+=7)for(let k=0;k<3;k++){min[k]=Math.min(min[k],m[i+k]);max[k]=Math.max(max[k],m[i+k]);}return {min,max}};
 const sep=(a,b)=>Math.max(...a.min.map((x,i)=>Math.max(x-b.max[i],b.min[i]-a.max[i],0)));
 const bytes=m=>new Uint8Array(m.buffer,m.byteOffset,m.byteLength).slice(),same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
 const R=W.frame.tireRadius,H=W.frame.tireWidth/2;
 const bodyInfo=body.map(b=>({...b,box:bounds(b.mesh),original:bytes(b.mesh)}));
 const tires=(center,a)=>{const ex=H*Math.abs(Math.cos(a))+R*Math.abs(Math.sin(a)),ez=H*Math.abs(Math.sin(a))+R*Math.abs(Math.cos(a));return {min:sub(center,[ex,R,ez]),max:add(center,[ex,R,ez])}};
 const angles=[-30,-15,0,15,30],heights=[-.05,0,.05],spinSamples=[0,.37,-Math.PI/2,2*Math.PI];
 function inLocal(point,center,a){return yaw(sub(point,center),-a)}
 function bodyProbe(mesh,center,a){
  let possible=0,inside=0,minClear=Infinity;
  for(let i=0;i<mesh.length;i+=21){
   const v=[inLocal(p(mesh,i),center,a),inLocal(p(mesh,i+7),center,a),inLocal(p(mesh,i+14),center,a)];
   const mn=[0,1,2].map(k=>Math.min(...v.map(q=>q[k]))),mx=[0,1,2].map(k=>Math.max(...v.map(q=>q[k])));
   const closest=k=>Math.max(0,mn[k],-mx[k]);const gx=Math.max(mn[0]-H,-H-mx[0],0),gr=Math.max(Math.hypot(closest(1),closest(2))-R,0);
   minClear=Math.min(minClear,Math.hypot(gx,gr));
   if(gx<=eps&&gr<=eps)possible++;
   for(const q of v)if(Math.abs(q[0])<H-eps&&Math.hypot(q[1],q[2])<R-eps)inside++;
  }
  return {possibleTriangles:possible,insideVertexOccurrences:inside,lowerBoundM:minClear};
 }
 test("095 approved candidate pivots and axis exact",()=>{for(const s of ["left","right"])assert(dist(W.part.pivots[s],A.mock[s])<1e-12,"pivot");assert(dist(W.part.axis,A.mock.axis)<1e-12&&R===A.mock.radiusM,"axis/radius")});
 test("independent unequal wheel distance, opposite directions and one-side stop",()=>{
  let q=A.createState();q=A.advance(q,{leftDistanceM:1.25,rightDistanceM:-.4,leftRadiusM:R,rightRadiusM:R});assert(Math.abs(q.leftAngleRad+1.25/R)<1e-12&&Math.abs(q.rightAngleRad-.4/R)<1e-12,"signed unequal");
  const t=A.advance(q,{leftDistanceM:0,rightDistanceM:.2,leftRadiusM:R,rightRadiusM:R});assert(t.leftAngleRad===q.leftAngleRad&&Math.abs(t.rightAngleRad-.2/R)<1e-12,"left stop");const b=A.bindings(t,W.part.pivots);assert(b.left.caliper.spinAngleRad===0&&b.right.caliper.spinAngleRad===0,"caliper");
 });
 for(const s of ["left","right"]){
  const pivot=W.part.pivots[s],v=W.geometry({side:s,space:"vehicle"}),l=W.geometry({side:s,space:"local"}),vb=bytes(v),lb=bytes(l);
  const m=metrics[s]={triangles:v.length/21,vertexComparisons:0,maxSpaceErrorM:0,maxRadiusErrorM:0,maxAxisErrorM:0,maxNormalError:0,maxNormalSpaceError:0,maxGroundIntrusionM:0,geometryBytesUnchanged:false,perBody:{}};
  test(s+" composed spin/yaw/heave on actual 095; local and vehicle paths agree",()=>{
   for(const deg of angles)for(const dy of heights)for(const spin of spinSamples){
    const a=deg*Math.PI/180,c=add(pivot,[0,dy,0]),q=A.advance(A.createState(),{leftDistanceM:s==="left"?-spin*R:0,rightDistanceM:s==="right"?-spin*R:0,leftRadiusM:R,rightRadiusM:R}),binding=A.bindings(q,W.part.pivots)[s];
    assert(Math.abs(binding.spin.angleRad-spin)<1e-12,"spin state");assert(binding.caliper.spinAngleRad===0,"caliper isolation");
    const axle=add(c,yaw([.1,0,0],a));m.maxAxisErrorM=Math.max(m.maxAxisErrorM,dist(add(c,yaw(A.transformPoint([.1,0,0],[0,0,0],spin),a)),axle));
    assert(dist(add(c,yaw(A.transformPoint([0,0,0],[0,0,0],spin),a)),c)<1e-12,"center invariant");
    const tb=tires(c,a);
    for(let i=0;i<v.length;i+=7){
     const x=add(c,yaw(sub(A.transformPoint(p(v,i),pivot,spin),pivot),a)),y=add(c,yaw(A.transformPoint(p(l,i),[0,0,0],spin),a));
     const n0=[v[i+3],v[i+4],v[i+5]],n1=yaw(A.transformNormal(n0,spin),a),n2=yaw(A.transformNormal([l[i+3],l[i+4],l[i+5]],spin),a);
     m.maxSpaceErrorM=Math.max(m.maxSpaceErrorM,dist(x,y));m.maxNormalError=Math.max(m.maxNormalError,Math.abs(Math.hypot(...n1)-Math.hypot(...n0)));m.maxNormalSpaceError=Math.max(m.maxNormalSpaceError,dist(n1,n2));m.maxRadiusErrorM=Math.max(m.maxRadiusErrorM,Math.abs(Math.hypot(...sub(x,c))-Math.hypot(...sub(p(v,i),pivot))));
     assert(x.every((z,k)=>z>=tb.min[k]-eps&&z<=tb.max[k]+eps),"rim outside nominal tire AABB");assert(v[i+6]===l[i+6],"tone");m.vertexComparisons++;
    }
   }
   assert(m.maxSpaceErrorM<=eps&&m.maxNormalError<1e-10&&m.maxNormalSpaceError<1e-10&&m.maxRadiusErrorM<1e-10&&m.maxAxisErrorM<1e-10,"rigid transform tolerance");
  });
  test(s+" negative controls for wrong parent order and double translation",()=>{
   const local=p(l,0),a=Math.PI/6,spin=-Math.PI/2,c=add(pivot,[0,.05,0]),correct=add(c,yaw(A.transformPoint(local,[0,0,0],spin),a)),bad=add(c,A.transformPoint(yaw(local,a),[0,0,0],spin));assert(dist(correct,bad)>.01&&dist(correct,add(correct,pivot))>.5,"negative control");
  });
  test(s+" diagnostic grid evaluated against actual body mesh triangles",()=>{
   const relevant=bodyInfo.filter(b=>b.side===s||b.side==="both");
   for(const b of relevant)m.perBody[b.label]={states:0,globalDisjoint:0,triangleBoundsDisjoint:0,unresolved:0,insideWitnessStates:0,maxPossibleTriangles:0,maxInsideVertexOccurrences:0,minLowerBoundM:Infinity,worst:null};
   for(const deg of angles)for(const dy of heights){
    const a=deg*Math.PI/180,c=add(pivot,[0,dy,0]),tb=tires(c,a);
    m.maxGroundIntrusionM=Math.max(m.maxGroundIntrusionM,Math.max(0,-tb.min[1]));
    for(const b of relevant){
     const k=m.perBody[b.label];k.states++;const gap=sep(tb,b.box);let probe;
     if(gap>eps){k.globalDisjoint++;probe={possibleTriangles:0,insideVertexOccurrences:0,lowerBoundM:gap};}
     else {probe=bodyProbe(b.mesh,c,a);if(probe.possibleTriangles===0)k.triangleBoundsDisjoint++;else k.unresolved++;}
     if(probe.insideVertexOccurrences>0)k.insideWitnessStates++;
     if(probe.lowerBoundM<k.minLowerBoundM){k.minLowerBoundM=probe.lowerBoundM;k.worst={steerDeg:deg,heaveM:dy,...probe};}
     k.maxPossibleTriangles=Math.max(k.maxPossibleTriangles,probe.possibleTriangles);k.maxInsideVertexOccurrences=Math.max(k.maxInsideVertexOccurrences,probe.insideVertexOccurrences);
     states.push({side:s,body:b.label,steerDeg:deg,heaveM:dy,globalAabbGapM:gap,...probe});
    }
   }
   for(const k of Object.values(m.perBody))assert(k.states===15&&k.globalDisjoint+k.triangleBoundsDisjoint+k.unresolved===15,"state accounting");
   assert(Math.abs(m.maxGroundIntrusionM-.05)<eps,"heave below ground flagged, not accepted");
  });
  test(s+" actual source mesh bytes preserved",()=>{m.geometryBytesUnchanged=same(vb,bytes(v))&&same(lb,bytes(l));assert(m.geometryBytesUnchanged,"wheel source changed");});
 }
 test("all actual body source mesh bytes preserved",()=>{for(const b of bodyInfo)assert(same(b.original,bytes(b.mesh)),b.label+" source changed")});
 return {rows,metrics,states,body:bodyInfo.map(({label,side,box,mesh})=>({label,side,box,triangles:mesh.length/21})),grid:{steerDeg:angles,heaveM:heights,spinRad:spinSamples,nominalTireRadiusM:R,halfWidthM:H},limits:{coordinateEquivalenceM:eps,rigidMath:1e-10},note:"Diagnostic hypothesis only; no mechanical steering axis/travel or tire mesh. Positive lower bounds separate sampled triangle surfaces from solid nominal cylinder; overlapping bounds unresolved; vertices inside cylinder are proxy witnesses, not actual tire collisions. No continuous sweep/containment guarantee."};
}
