// 045 R5: local open exterior skin study, not a solid pillar or physical seal.
import * as roof from './043-study-r2.mjs';
import * as glass from './044-r4.mjs';
export const part=Object.freeze({id:'045',revision:1,status:'candidate-not-user-reviewed',userApproval:false,activatable:false,variantSelected:null,coordinateSpace:'vehicle',units:'m',variants:Object.freeze(['A','B']),family:'straight 043-r2/044-r4',segments:Object.freeze({u:64,v:12}),rootGuideFraction:.12,topWidthHypothesisM:.035,crownHypothesisM:.006,physicalWidthM:null,thicknessM:null,sealGapM:null,geometryType:'open local exterior skin'});
export const material=Object.freeze({zone:'pillar-exterior-study',legacyTone:1,glass:false,productionBinding:null});
const chk=t=>{if(!Number.isFinite(t)||t<0||t>1)throw RangeError('parameter')};
const variant=k=>{if(k!=='A'&&k!=='B')throw RangeError('explicit A/B required')};
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{const l=Math.hypot(...a);if(!(l>1e-12))throw Error('degenerate');return mul(a,1/l)};
function frame(k){variant(k);const root=roof.pillar(k,'L',0),top=roof.pillar(k,'L',1),rootOuter=roof.sideGuide(k,'L',part.rootGuideFraction),d0=sub(rootOuter,root),d1=[-part.topWidthHypothesisM,0,0],n=glass.normal(.5,0,k);return {root,top,d0,d1,n}}
export function surface(u,v,k){chk(u);chk(v);const f=frame(k);if(v===0)return glass.surface(u,0,k);if(u===0)return roof.sideGuide(k,'L',v*part.rootGuideFraction);const d=mix(f.d0,f.d1,u),p=add(roof.pillar(k,'L',u),mul(d,v));return add(p,mul(f.n,part.crownHypothesisM*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)))}
export function normal(u,v,k){chk(u);chk(v);const f=frame(k),d=mix(f.d0,f.d1,u);const du=add(add(sub(f.top,f.root),mul(sub(f.d1,f.d0),v)),mul(f.n,part.crownHypothesisM*Math.PI*Math.cos(Math.PI*u)*Math.sin(Math.PI*v)));const dv=add(d,mul(f.n,part.crownHypothesisM*Math.PI*Math.sin(Math.PI*u)*Math.cos(Math.PI*v)));return unit(cross(dv,du))}
export function geometry(k,{uSegments=part.segments.u,vSegments=part.segments.v}={}){variant(k);if(![uSegments,vSegments].every(n=>Number.isInteger(n)&&n>=2&&n<=512))throw RangeError('segments');const N=uSegments,M=vSegments,grid=Array.from({length:N+1},(_,i)=>Array.from({length:M+1},(_,j)=>[...surface(i/N,j/M,k),...normal(i/N,j/M,k),material.legacyTone]));const out=new Float32Array(N*M*42);let o=0;for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1];for(const p of [a,c,b,a,d,c]){out.set(p,o);o+=7}}return out}
export function rootGuide(k,t){variant(k);chk(t);return roof.sideGuide(k,'L',t)}
