import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
function build(d){
 const N=256,tau=2*Math.PI,out=[],mix=(a,b,t)=>a+(b-a)*t,smooth=t=>t*t*(3-2*t);
 const bez=(p,t)=>[0,1].map(k=>(1-t)**3*p[0][k]+3*(1-t)**2*t*p[1][k]+3*(1-t)*t*t*p[2][k]+t**3*p[3][k]);
 const prof=[];for(const b of [[[.90,.84],[.97,.86],[1,.89],[1,.92]],[[1,.92],[1,.96],[.83,.987],[.62,.995]],[[.62,.995],[.41,1],[.20,1],[0,1]]])for(let j=0;j<16;j++)prof.push(bez(b,j/16));prof.push([0,1]);for(let j=prof.length-2;j>=0;j--)prof.push([-prof[j][0],prof[j][1]]);
 function grid(name,part,center,sign,rows,cols,wrap,fn,flip,material){const vertices=[],faces=[];for(let i=0;i<rows;i++)for(let j=0;j<cols;j++)vertices.push(fn(i,j));for(let i=0;i<rows-1;i++)for(let j=0;j<(wrap?cols:cols-1);j++){const k=(j+1)%cols,a=i*cols+j,b=(i+1)*cols+j,c=(i+1)*cols+k,e=i*cols+k;faces.push(flip?[a,e,c,b]:[a,b,c,e])}out.push({name,part,center,sign,rows,cols,wrap,flip,material,vertices,faces})}
 for(const axle of ["front","rear"])for(const side of ["left","right"]){
 const R=d.axles[axle].radius,H=d.axles[axle].tire_width/2,C=d.wheel_centers[axle+"_"+side],s=side==="left"?-1:1,front=axle==="front",id=front?"103":"105",lip=front?"095":"099",blade=front?"097":"101",tag=axle+"_"+side,point=(x,r,a)=>[s*x,r*Math.sin(a),r*Math.cos(a)];
 grid(id+"_p1a_r01_"+tag,id,C,s,prof.length,N,true,(i,j)=>point(H*prof[i][0],R*prof[i][1],tau*j/N),s===1,"rubber");
 const ring=[[.82,.87],[.826,.89],[.835,.90],[.84,.90]];
 grid(lip+"_p1a_r01_"+tag,lip,C,s,ring.length,N,true,(i,j)=>point(H*ring[i][1],R*ring[i][0],tau*j/N),s===1,"lip");
 // Visual hypothesis, not a confirmed spoke count. Five observed directional regions only.
 const rays=front?[102.8,33,-33,-108,177.5]:[99.5,29.7,-30.6,-109.2,177.5];
 for(let k=0;k<rays.length;k++)grid(blade+"_p1a_r01_"+tag+"_region"+(k+1),blade,C,s,33,17,false,(i,j)=>{const t=i/32,u=j/16,rad=mix(.16,.819,t),ang=(rays[k]*Math.PI/180+.10*smooth(t))+(2*u-1)*mix(.11,.26,smooth(t));return point(H*(.69+.18*smooth(t)+.012*Math.sin(Math.PI*u)*Math.sin(Math.PI*t)),R*rad,ang)},s===1,"blade");
 }return out;
}
function validate(meshes,d){const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),report=[],names=new Set;
for(const q of meshes){const v=q.vertices,f=q.faces;if(names.has(q.name))throw Error("duplicate name");names.add(q.name);if(new Set(v.map(p=>p.map(x=>x.toFixed(10)).join(","))).size!==v.length)throw Error("duplicate vertex");let edges=new Map,minArea=Infinity,minOrientation=Infinity;
for(let k=0;k<f.length;k++){const face=f[k];if(new Set(face).size!==4||face.some(i=>!Number.isInteger(i)||i<0||i>=v.length))throw Error("index");let [a,b,c,e]=face.map(i=>v[i]),n=cross(sub(b,a),sub(c,a)),n2=cross(sub(c,a),sub(e,a)),area=(Math.hypot(...n)+Math.hypot(...n2))/2;if(area<1e-12||dot(n,n2)<=0)throw Error("fold");minArea=Math.min(minArea,area);let mid=a.map((x,i)=>(x+b[i]+c[i]+e[i])/4),nn=Math.hypot(...n),orientation;
if(q.material==="rubber"){const row=Math.floor(k/q.cols),p0=v[row*q.cols],p1=v[(row+1)*q.cols],dx=p1[0]-p0[0],dr=Math.hypot(p1[1],p1[2])-Math.hypot(p0[1],p0[2]),rad=Math.hypot(mid[1],mid[2]),expected=[q.sign*dr,-q.sign*dx*mid[1]/rad,-q.sign*dx*mid[2]/rad];orientation=dot(n,expected)/(nn*Math.hypot(...expected));}else orientation=q.sign*n[0]/nn;
if(!Number.isFinite(orientation)||orientation<=0)throw Error("orientation "+q.name+" "+orientation);minOrientation=Math.min(minOrientation,orientation);
for(let i=0;i<4;i++){let x=face[i],y=face[(i+1)%4],key=x<y?x+","+y:y+","+x,z=edges.get(key)||[0,0];z[0]++;z[1]+=x<y?1:-1;edges.set(key,z)}}
if([...edges.values()].some(e=>e[0]>2||(e[0]===2&&e[1]!==0)))throw Error("edge topology");const bounds=[0,1,2].map(k=>[Math.min(...v.map(p=>p[k]+q.center[k])),Math.max(...v.map(p=>p[k]+q.center[k]))]);if(v.some(p=>p.some(x=>!Number.isFinite(x)))||bounds.some((b,i)=>b[0]<d.envelope["xyz"[i]][0]-1e-8||b[1]>d.envelope["xyz"[i]][1]+1e-8))throw Error("envelope");const boundary=[...edges.values()].filter(e=>e[0]===1).length,expected=q.wrap?2*q.cols:2*(q.rows+q.cols-2);if(boundary!==expected)throw Error("boundary");if(q.material==="rubber"){const ax=q.name.includes("front")?d.axles.front:d.axles.rear;if(Math.abs(bounds[0][1]-bounds[0][0]-ax.tire_width)>1e-9||Math.abs(bounds[1][0])>1e-9||Math.abs(bounds[1][1]-2*ax.radius)>1e-9||Math.abs(bounds[2][1]-bounds[2][0]-2*ax.radius)>1e-9)throw Error("datum dimensions")}
report.push({name:q.name,vertices:v.length,quads:f.length,boundaryEdges:boundary,bounds,minArea,minOrientation});}return report;}
const here=path.dirname(fileURLToPath(import.meta.url));const root=path.resolve(here,'../../..');const datum=JSON.parse(fs.readFileSync(path.join(root,'shared/p1/DATUM_CONTRACT.json'),'utf8'));const meshes=build(datum);const report=validate(meshes,datum);if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify({units:'m',meshes}));console.log(JSON.stringify(report,null,2));
