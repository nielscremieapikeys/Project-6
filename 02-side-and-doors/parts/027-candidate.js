// Candidate 027 only; no activation. All non-datum dimensions are design assumptions.
const datum = {"upper":[-0.99,0.742,-1.6],"fold":[-0.997,0.724,-1.628],"lower":[-0.997,0.19,-2],"hood":[-0.58,0.657,-1.48]};
const variants = {"A":{"start":[-0.935,0.755,-1.045],"end":[-0.955,0.845,1.045],"d0":[0.1,0.055,2.09],"d1":[-0.12,0.12,2.09],"bulge":0},"B":{"start":[-0.935,0.755,-1.045],"end":[-0.955,0.845,1.045],"d0":[0.1,0.055,2.09],"d1":[-0.12,0.12,2.09],"bulge":0.035}};
const part = {"id":"027","revision":1,"status":"candidate-not-approved","name":"Linker schouderlijn","frame":{"units":"m","up":"+Y","forward":"-Z","left":"-X"},"defaultVariant":"A","thicknessM":0.003,"sourceCommit":"ef9b4f5f277a0f40941997a4d655317e0bd47212","interfaceProposal":"IF-02/04/05 R1 (proposed)","tone":1};
const N = 128;
const M = 8;
const T = 0.003;
function add(a,b){return a.map((x,i)=>x+b[i])}
function sub(a,b){return a.map((x,i)=>x-b[i])}
function mul(a,k){return a.map(x=>x*k)}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0)}
function unit(a){const l=Math.hypot(...a);if(!(l>1e-14))throw Error("degenerate");return mul(a,1/l)}
function valid(t){if(!Number.isFinite(t)||t<0||t>1)throw RangeError("parameter outside [0,1]")}
function hermite(a,b,da,db,t){const t2=t*t,t3=t2*t;return a.map((x,i)=>(2*t3-3*t2+1)*x+(t3-2*t2+t)*da[i]+(-2*t3+3*t2)*b[i]+(t3-t2)*db[i])}
function shoulder(t,variant="A"){valid(t);const q=variants[variant];if(!q)throw RangeError("unknown variant");const p=hermite(q.start,q.end,q.d0,q.d1,t);p[0]-=q.bulge*Math.sin(Math.PI*t)**2;return p}
function surface(u,v,variant="A"){valid(v);return add(shoulder(u,variant),[.048*v,.018*v,0])}
function glassBoundary(t,variant="A"){return surface(t,1,variant)}
function mockGlass(t,w,variant="A"){valid(w);return add(glassBoundary(t,variant),[.030*w,.035*w,0])}
function mockFront(t,v,variant="A"){valid(t);valid(v);const q=variants[variant];if(!q)throw RangeError("unknown variant");return add(hermite(datum.upper,q.start,[.035,.025,.555],mul(q.d0,.555/2.09),t),[.048*v,.018*v,0])}
function mockRear(t,v,variant="A"){valid(t);valid(v);const q=variants[variant];if(!q)throw RangeError("unknown variant");return add(hermite(q.end,[-.96,.878,1.62],mul(q.d1,.575/2.09),[.025,-.01,.575],t),[.048*v,.018*v,0])}
function normal(u,v,variant){const h=1e-5;return unit(cross(sub(surface(Math.min(1,u+h),v,variant),surface(Math.max(0,u-h),v,variant)),[.048,.018,0]))}
function geometry(variant="A"){const data=[],p=(i,j)=>surface(i/N,j/M,variant),b=a=>add(a,[T,0,0]);function tri(a,b,c,ns){const n=unit(cross(sub(b,a),sub(c,a)));[a,b,c].forEach((p,i)=>data.push(...p,...(ns?ns[i]:n),1))}function quad(a,b,c,d,ns){tri(a,b,c,ns?[ns[0],ns[1],ns[2]]:null);tri(a,c,d,ns?[ns[0],ns[2],ns[3]]:null)}
for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=p(i,j),c=p(i+1,j+1),d=p(i,j+1),e=p(i+1,j);const na=normal(i/N,j/M,variant),ne=normal((i+1)/N,j/M,variant),nc=normal((i+1)/N,(j+1)/M,variant),nd=normal(i/N,(j+1)/M,variant);quad(a,e,c,d,[na,ne,nc,nd]);quad(b(d),b(c),b(e),b(a),[mul(nd,-1),mul(nc,-1),mul(ne,-1),mul(na,-1)])}
for(let i=0;i<N;i++){let a=p(i,0),c=p(i+1,0);quad(c,a,b(a),b(c));a=p(i,M);c=p(i+1,M);quad(a,c,b(c),b(a))}
for(let j=0;j<M;j++){let a=p(0,j),c=p(0,j+1);quad(a,c,b(c),b(a));a=p(N,j);c=p(N,j+1);quad(c,a,b(a),b(c))}
return new Float32Array(data)}
export {part,datum,variants,shoulder,surface,geometry,glassBoundary,mockGlass,mockFront,mockRear,normal,add,sub,mul,cross,dot,unit};
