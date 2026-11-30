function reconstruct(d){
const N=192,M=16,tau=2*Math.PI,wrap=j=>((j%N)+N)%N,sm=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
const bez=(p,t)=>p[0].map((_,k)=>(1-t)**3*p[0][k]+3*(1-t)**2*t*p[1][k]+3*(1-t)*t*t*p[2][k]+t**3*p[3][k]);
const spans=[[[.90,.84],[.95,.85],[1,.885],[1,.925]],[[1,.925],[1,.965],[.82,.992],[.62,.996]],[[.62,.996],[.42,1],[.20,1],[0,1]]];
const profile=[];for(const s of spans)for(let j=0;j<M;j++)profile.push(bez(s,j/M));profile.push([0,1]);for(let j=profile.length-2;j>=0;j--)profile.push([-profile[j][0],profile[j][1]]);
const rimProfile=[[.87,.815],[.87,.827],[.89,.838],[.90,.84]];
let meshes=[],seams=[],checks=0;
const ok=(x,m)=>{checks++;if(!x)throw Error(m);};
const dist=(a,b)=>Math.hypot(...a.map((x,k)=>x-b[k]));
for(let i=0;i<spans.length-1;i++){const a=spans[i],b=spans[i+1];ok(dist(a[3],b[0])===0&&dist(a[3].map((x,k)=>x-a[2][k]),b[1].map((x,k)=>x-b[0][k]))<1e-14,"C1 profile");}
function grid(name,id,material,center,side,rows,cols,closed,fn){let vertices=[],faces=[];for(let i=0;i<rows;i++)for(let j=0;j<cols;j++)vertices.push(fn(i,j));for(let i=0;i<rows-1;i++)for(let j=0;j<(closed?cols:cols-1);j++){let k=(j+1)%cols,a=i*cols+j,b=(i+1)*cols+j,c=(i+1)*cols+k,e=i*cols+k;faces.push(side==="right"?[a,e,c,b]:[a,b,c,e]);}let o={name,part:id,center,side,rows,cols,wrap:closed,flip:side==="right",material,vertices,faces};meshes.push(o);return o;}
for(const axle of ["front","rear"])for(const side of ["left","right"]){
const F=axle==="front",R=d.axles[axle].radius,H=d.axles[axle].tire_width/2,C=d.wheel_centers[axle+"_"+side],s=side==="left"?-1:1,tag=axle+"_"+side,point=(x,r,j)=>[s*H*x,R*r*Math.sin(tau*j/N),R*r*Math.cos(tau*j/N)],name=id=>id+"_p1a_r02_"+tag;
const tire=grid(name(F?"103":"105"),F?"103":"105","rubber",C,side,profile.length,N,true,(i,j)=>point(...profile[i],j));
const rim=grid(name(F?"095":"099"),F?"095":"099","lip",C,side,17,N,true,(i,j)=>point(...bez(rimProfile,i/16),j));
let e=0;for(let j=0;j<N;j++)e=Math.max(e,dist(tire.vertices[j],rim.vertices[16*N+j]));ok(e===0,"tire lip exact boundary");
const centers=F?[18,58,96,135,174]:[17,56,95,134,173];const intervals=centers.map(c=>[c-8,c+8]);ok(intervals.every((q,i)=>i===0||q[0]>intervals[i-1][1])&&intervals[0][0]+N>intervals.at(-1)[1],"disjoint face sectors");
let bladeMax=0;
for(let k=0;k<centers.length;k++){let b=grid(name(F?"097":"101")+"_region"+(k+1),F?"097":"101","blade",C,side,41,17,false,(i,j)=>{let t=i/40,u=j/16;if(i===40)return rim.vertices[wrap(centers[k]+j-8)].slice();let rad=mix(.18,.815,t),ang=centers[k]+(2*u-1)*mix(3.3,8,sm(t))+2.5*Math.sin(Math.PI*t);let x=mix(.68,.87,sm(t))+.033*Math.sin(Math.PI*t)*Math.sin(Math.PI*u)**2;return point(x,rad,ang);});for(let j=0;j<17;j++)bladeMax=Math.max(bladeMax,dist(b.vertices[40*17+j],rim.vertices[wrap(centers[k]+j-8)]));}
ok(bladeMax===0,"face to lip exact sampled boundary");seams.push({wheel:tag,tyreLipVertices:N,tyreLipMaxM:e,faceLipVertices:85,faceLipMaxM:bladeMax,physicalJoint:false});
}
return {units:"m",revision:"r02",meshes,seams,profile,checks};
}

function validate(o,d){let checks=o.checks,rows=[];const ok=(x,m)=>{checks++;if(!x)throw Error(m);},sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);let names=new Set();
for(const q of o.meshes){let edges=new Map(),v=q.vertices,faces=q.faces,normals=v.map(()=>[0,0,0]),minArea=Infinity,minAlignment=1;ok(!names.has(q.name),"name");names.add(q.name);ok(v.every(p=>p.every(Number.isFinite))&&new Set(v.map(p=>p.join(","))).size===v.length,"finite unique vertices");for(const f of faces){ok(f.length===4&&new Set(f).size===4&&f.every(i=>Number.isInteger(i)&&i>=0&&i<v.length),"indices");let [a,b,c,e]=f.map(i=>v[i]),n=cross(sub(b,a),sub(c,a)),n2=cross(sub(c,a),sub(e,a)),area=(Math.hypot(...n)+Math.hypot(...n2))/2;ok(area>1e-12&&dot(n,n2)>0,"positive non-folded quad");minArea=Math.min(area,minArea);if(q.material!=="rubber")ok((q.side==="right"?1:-1)*n[0]>0,"outward face");
for(const id of f)for(let k=0;k<3;k++)normals[id][k]+=n[k]+n2[k];for(let k=0;k<4;k++){let x=f[k],y=f[(k+1)%4],key=x<y?x+","+y:y+","+x,z=edges.get(key)||[0,0];z[0]++;z[1]+=x<y?1:-1;edges.set(key,z);}}
let bnd=0;for(const z of edges.values()){if(z[0]===1)bnd++;else ok(z[0]===2&&z[1]===0,"edge incidence");}ok(bnd===(q.wrap?2*q.cols:2*(q.rows+q.cols-2)),"expected open boundary");
q.normals=normals.map(n=>{let h=Math.hypot(...n);ok(h>0,"normal nonzero");return n.map(x=>x/h);});if(q.material==="rubber"){for(let i=0;i<q.rows-1;i++){let a=v[i*q.cols],b=v[(i+1)*q.cols],dx=b[0]-a[0],dr=Math.hypot(b[1],b[2])-Math.hypot(a[1],a[2]),s=q.side==="right"?1:-1;for(let j=0;j<q.cols;j++){let f=faces[i*q.cols+j],[A,B,C,E]=f.map(k=>v[k]),n=cross(sub(B,A),sub(C,A)),m=A.map((x,k)=>(x+B[k]+C[k]+E[k])/4),r=Math.hypot(m[1],m[2]),ex=[s*dr,-s*dx*m[1]/r,-s*dx*m[2]/r],al=dot(n,ex)/(Math.hypot(...n)*Math.hypot(...ex));minAlignment=Math.min(minAlignment,al);ok(al>0,"rubber orientation");}}}
const bounds=[0,1,2].map(k=>[Math.min(...v.map(p=>p[k]+q.center[k])),Math.max(...v.map(p=>p[k]+q.center[k]))]);ok(bounds.every((b,i)=>b[0]>=d.envelope["xyz"[i]][0]-1e-9&&b[1]<=d.envelope["xyz"[i]][1]+1e-9),"envelope");if(q.material==="rubber"){const a=d.axles[q.name.includes("front")?"front":"rear"];ok(Math.abs(bounds[0][1]-bounds[0][0]-a.tire_width)<1e-9&&Math.abs(bounds[1][0])<1e-9&&Math.abs(bounds[1][1]-2*a.radius)<1e-9&&Math.abs(bounds[2][1]-bounds[2][0]-2*a.radius)<1e-9,"datum");}rows.push({name:q.name,vertices:v.length,quads:faces.length,boundaryEdges:bnd,minAreaM2:minArea,minRubberAlignment:minAlignment,bounds});}
for(const l of o.meshes.filter(q=>q.side==="left")){let r=o.meshes.find(q=>q.name===l.name.replace("_left","_right"));ok(!!r&&l.vertices.every((p,i)=>p[0]===-r.vertices[i][0]&&p[1]===r.vertices[i][1]&&p[2]===r.vertices[i][2]),"mirror vertices");ok(l.faces.every((f,i)=>[f[0],f[3],f[2],f[1]].every((k,j)=>k===r.faces[i][j])),"mirror winding");}
return {checks,totals:{objects:rows.length,vertices:rows.reduce((s,r)=>s+r.vertices,0),quads:rows.reduce((s,r)=>s+r.quads,0)},seams:o.seams,rows};
}
export {reconstruct,validate};
