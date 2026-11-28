// R2.1 candidate only. R1 remains unchanged. Shared R2 coordinates are provisional.
const part={"id":"027","revision":2,"status":"candidate-not-approved","activatable":false,"units":"m","sourceCommit":"6935add687bb14f035bc51cadfe1a18b515ba248","interface":"Shared R2 proposed / R2.1 pending","thicknessM":0.003,"variants":["A","B"],"segments":[128,12]};
const N=128,M=12,T=.003;
function add(a,b){return a.map((x,i)=>x+b[i])}
function sub(a,b){return a.map((x,i)=>x-b[i])}
function mul(a,k){return a.map(x=>x*k)}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0)}
function unit(a){const l=Math.hypot(...a);if(!(l>1e-14))throw Error("degenerate");return mul(a,1/l)}
function valid(t){if(!Number.isFinite(t)||t<0||t>1)throw RangeError("parameter outside [0,1]")}

const nodes={"S":{"p":[-0.96,0.82,-1.05],"s":[0.01,0.045],"note":"proposed design datum"},"R":{"p":[-0.97,0.88,0.85],"s":[-0.015,0.005],"note":"proposed design datum"},"G0":{"p":[-0.76,0.86,-1.05],"s":[0.035,0.13],"note":"proposed design datum"},"G1":{"p":[-0.7,0.94,0.85],"s":[0.025,-0.045],"note":"proposed design datum"}};
function curve(a,b,t){valid(t);const dz=b.p[2]-a.p[2],h=[2*t**3-3*t*t+1,t**3-2*t*t+t,-2*t**3+3*t*t,t**3-t*t];return [0,1].map(i=>h[0]*a.p[i]+h[1]*dz*a.s[i]+h[2]*b.p[i]+h[3]*dz*b.s[i]).concat(a.p[2]+dz*t)}
function surface(u,v,variant="A"){valid(u);valid(v);if(!["A","B"].includes(variant))throw RangeError("variant");const a=curve(nodes.S,nodes.R,u),b=curve(nodes.G0,nodes.G1,u),p=a.map((x,i)=>x+(b[i]-x)*v);if(variant==="B")p[0]-=.035*Math.sin(Math.PI*u)**2*(1-v);return p}
function shoulder(t,variant="A"){return surface(t,0,variant)}
function glassBoundary(t){return surface(t,1)}
function normal(u,v,k){const h=1e-5,du=sub(surface(Math.min(1,u+h),v,k),surface(Math.max(0,u-h),v,k)),dv=sub(surface(u,Math.min(1,v+h),k),surface(u,Math.max(0,v-h),k));return unit(cross(du,dv))}

function geometry(variant="A"){const data=[],p=(i,j)=>surface(i/N,j/M,variant),b=a=>add(a,[T,0,0]);function tri(a,b,c,ns){const n=unit(cross(sub(b,a),sub(c,a)));[a,b,c].forEach((p,i)=>data.push(...p,...(ns?ns[i]:n),1))}function quad(a,b,c,d,ns){tri(a,b,c,ns?[ns[0],ns[1],ns[2]]:null);tri(a,c,d,ns?[ns[0],ns[2],ns[3]]:null)}
for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=p(i,j),c=p(i+1,j+1),d=p(i,j+1),e=p(i+1,j);const na=normal(i/N,j/M,variant),ne=normal((i+1)/N,j/M,variant),nc=normal((i+1)/N,(j+1)/M,variant),nd=normal(i/N,(j+1)/M,variant);quad(a,e,c,d,[na,ne,nc,nd]);quad(b(d),b(c),b(e),b(a),[mul(nd,-1),mul(nc,-1),mul(ne,-1),mul(na,-1)])}
for(let i=0;i<N;i++){let a=p(i,0),c=p(i+1,0);quad(c,a,b(a),b(c));a=p(i,M);c=p(i+1,M);quad(a,c,b(c),b(a))}
for(let j=0;j<M;j++){let a=p(0,j),c=p(0,j+1);quad(a,c,b(c),b(a));a=p(N,j);c=p(N,j+1);quad(c,a,b(a),b(c))}
return new Float32Array(data)}

export {part,nodes,surface,shoulder,glassBoundary,geometry,normal,add,sub,mul,cross,dot,unit};
