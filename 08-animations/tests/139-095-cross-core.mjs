// Pure cross-department test core; consumes actual read-only 095 exports and existing 139 exports.
export function runCross(A,W,hash){
 const rows=[],metrics={},cases={};const tol=2e-7,rtol=1e-10,angles=[0,Math.PI/2,-Math.PI/2,2*Math.PI,.37,-3.9];
 const assert=(b,msg)=>{if(!b)throw Error(msg)};const near=(a,b,t=rtol)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=t,`${a} != ${b} (tol ${t})`);
 const diff=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
 const test=(name,fn)=>{try{fn();rows.push({name,status:"PASS"})}catch(e){rows.push({name,status:"FAIL",error:String(e)})}};
 const bytes=m=>{const b=new Uint8Array(m.length*4),v=new DataView(b.buffer);for(let i=0;i<m.length;i++)v.setFloat32(i*4,m[i],true);return b};
 const point=(m,i)=>[m[i],m[i+1],m[i+2]],normal=(m,i)=>[m[i+3],m[i+4],m[i+5]],shift=(v,p)=>v.map((x,i)=>x+p[i]);
 function apply(mesh,pivot,angle,translation=[0,0,0]){const out=new Float64Array(mesh.length);for(let i=0;i<mesh.length;i+=7){out.set(A.transformPoint(point(mesh,i),pivot,angle,translation),i);out.set(A.transformNormal(normal(mesh,i),angle),i+3);out[i+6]=mesh[i+6];}return out;}
 test("095 metadata: spaces, pivots and axis match IF-07/11",()=>{assert(W.part.space==="vehicle default; local opt-in","space");for(const s of ["left","right"]){near(diff(W.part.pivots[s],A.mock[s]),0);near(diff(W.part.axis,A.mock.axis),0)}near(W.frame.tireRadius,A.mock.radiusM);near(W.defaults.outerDiameter/2,.295);assert(W.defaults.outerDiameter/2!==A.mock.radiusM,"rim is not rolling radius")});
 for(const side of ["left","right"]){
   const p=A.mock[side],v=W.geometry({side,space:"vehicle"}),l=W.geometry({side,space:"local"}),defaultMesh=W.geometry({side});const hV=hash(bytes(v)),hL=hash(bytes(l));
   const m=metrics[side]={triangles:v.length/21,vertices:v.length/7,vehicleSha256Before:hV,localSha256Before:hL,maxSpaceErrorM:0,maxRadiusErrorM:0,maxEdgeErrorM:0,maxNormalLengthError:0,maxInverseErrorM:0,maxAxialErrorM:0,maxNormalSpaceError:0,minWindingDot:1,wrongPivotMaxErrorM:0};cases[side]={p,v,l,apply};
   test(`${side}: actual candidate buffers and default vehicle space`,()=>{assert(v instanceof Float32Array&&l instanceof Float32Array,"buffer type");assert(v.length===l.length&&v.length===4096*21,"stride/triangle count");assert(hash(bytes(defaultMesh))===hV,"default vehicle hash");for(const x of v)assert(Number.isFinite(x),"vehicle finite");for(const x of l)assert(Number.isFinite(x),"local finite")});
   test(`${side}: local and vehicle neutral coordinate equivalence`,()=>{for(let i=0;i<v.length;i+=7){const e=diff(point(v,i),shift(point(l,i),p));m.maxSpaceErrorM=Math.max(m.maxSpaceErrorM,e);near(e,0,tol);near(diff(normal(v,i),normal(l,i)),0);near(v[i+6],l[i+6],0)}});
   test(`${side}: correct pivot fixed and axle points fixed`,()=>{for(const a of angles){near(diff(A.transformPoint(p,p,a),p),0);const axisPoint=shift(p,[.1,0,0]);near(diff(A.transformPoint(axisPoint,p,a),axisPoint),0)}});
   test(`${side}: six spin states through actual 095 mesh, local/vehicle equivalent`,()=>{for(const a of angles){const q=apply(v,p,a),r=apply(l,[0,0,0],a,p);for(let i=0;i<v.length;i+=7){const e=diff(point(q,i),point(r,i));m.maxSpaceErrorM=Math.max(m.maxSpaceErrorM,e);near(e,0,tol);const n=diff(normal(q,i),normal(r,i));m.maxNormalSpaceError=Math.max(m.maxNormalSpaceError,n);near(n,0);near(q[i+6],v[i+6],0);near(r[i+6],l[i+6],0);const axial=Math.abs(q[i]-v[i]);m.maxAxialErrorM=Math.max(m.maxAxialErrorM,axial);near(axial,0);const er=Math.abs(Math.hypot(q[i+1]-p[1],q[i+2]-p[2])-Math.hypot(v[i+1]-p[1],v[i+2]-p[2]));m.maxRadiusErrorM=Math.max(m.maxRadiusErrorM,er);near(er,0);const en=Math.abs(Math.hypot(...normal(q,i))-Math.hypot(...normal(v,i)));m.maxNormalLengthError=Math.max(m.maxNormalLengthError,en);near(en,0);const inv=diff(A.transformPoint(point(q,i),p,-a),point(v,i));m.maxInverseErrorM=Math.max(m.maxInverseErrorM,inv);near(inv,0);}}});
   test(`${side}: triangle edges and winding preserved at forward quarter-turn`,()=>{
     const q=apply(v,p,-Math.PI/2);
     for(let i=0;i<v.length;i+=21){
       const u=point(q,i),w=point(q,i+7),z=point(q,i+14);
       for(const [a,b] of [[0,7],[7,14],[14,0]]){const e=Math.abs(diff(point(v,i+a),point(v,i+b))-diff(point(q,i+a),point(q,i+b)));m.maxEdgeErrorM=Math.max(m.maxEdgeErrorM,e);near(e,0)}
       const ab=w.map((x,k)=>x-u[k]),ac=z.map((x,k)=>x-u[k]),cross=[ab[1]*ac[2]-ab[2]*ac[1],ab[2]*ac[0]-ab[0]*ac[2],ab[0]*ac[1]-ab[1]*ac[0]],n=normal(q,i),dot=cross.reduce((s,x,k)=>s+x*n[k],0)/(Math.hypot(...cross)*Math.hypot(...n));m.minWindingDot=Math.min(m.minWindingDot,dot);assert(dot>.99,"winding");
     }
   });
   test(`${side}: wrong zero vehicle pivot / double local translation detected`,()=>{const expected=A.transformPoint(point(v,0),p,-Math.PI/2),wrong=A.transformPoint(point(v,0),[0,0,0],-Math.PI/2),double=shift(A.transformPoint(point(l,0),[0,0,0],-Math.PI/2,p),p);m.wrongPivotMaxErrorM=Math.max(diff(expected,wrong),diff(expected,double));assert(diff(expected,wrong)>.1&&diff(expected,double)>.1,"negative control")});
   test(`${side}: controller distance uses tire radius, not rim radius`,()=>{const d=A.mock.radiusM*Math.PI/2,s=A.advance(A.createState(),{leftDistanceM:d,rightDistanceM:-d,leftRadiusM:A.mock.radiusM,rightRadiusM:A.mock.radiusM}),b=A.bindings(s,A.mock)[side];near(b.spin.angleRad,side==="left"?-Math.PI/2:Math.PI/2);assert(!b.spin.groups.includes("brakeCaliper"),"caliper bound to spin");near(b.caliper.spinAngleRad,0);const src=point(v,0),expected=A.transformPoint(src,p,b.spin.angleRad),q=apply(v,p,b.spin.angleRad);near(diff(point(q,0),expected),0);assert(diff(point(q,0),src)>.1,"actual rim vertex did not move")});
   test(`${side}: source geometry SHA-256 unchanged after all transforms`,()=>{m.vehicleSha256After=hash(bytes(v));m.localSha256After=hash(bytes(l));assert(m.vehicleSha256After===hV&&m.localSha256After===hL,"source mesh mutation");assert(hash(bytes(W.geometry({side,space:"vehicle"})))===hV&&hash(bytes(W.geometry({side,space:"local"})))===hL,"regenerated mesh mismatch")});
 }
 return {rows,metrics,angleStatesRad:angles,tolerance:{spaceM:tol,rigidMath:rtol},cases};
}
