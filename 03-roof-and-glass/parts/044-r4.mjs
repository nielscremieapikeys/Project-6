// 044 R4: review-only one-sided mathematical glass midsurface; no solid or seal.
import * as roof from './043-study-r2.mjs';
export const part=Object.freeze({id:'044',revision:1,status:'candidate-not-reviewed',activatable:false,userApproval:false,units:'m',coordinateSpace:'vehicle',variants:Object.freeze(['A','B']),sourceContour:'043-study-r2.mjs',interface:'IF03/04 Shared R3 (proposed)',thicknessM:null,sealGapM:null,segments:Object.freeze({u:64,v:320}),crownM:0.024,geometryType:'open single-sided midsurface'});
export const material=Object.freeze({id:'044-windshield-preview',optIn:true,legacyTone:-.14,defaultTone:1,productionBinding:null,physicalTransmission:null,physicalThicknessM:null,physicalTint:null,previewBlend:true,previewDepthWrite:false,previewDepthTest:true,previewDoubleSided:false});
const check=t=>{if(!Number.isFinite(t)||t<0||t>1)throw new RangeError('parameter')};
const checkV=v=>{if(v!=='A'&&v!=='B')throw new RangeError('explicit A/B required')};
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{const l=Math.hypot(...a);if(!(l>1e-12))throw new Error('degenerate');return mul(a,1/l)};
function frame(v){checkV(v);const l0=roof.lower(v,0),l1=roof.lower(v,1),h0=roof.upper(0),h1=roof.upper(1);return {l0,l1,h0,h1,n:unit(cross(sub(h0,l0),sub(l1,l0)))}}
function position(f,u,v){const q=mix(mix(f.l0,f.l1,v),mix(f.h0,f.h1,v),u);return add(q,mul(f.n,part.crownM*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)))}
// u travels lower edge -> upper edge; v travels left -> right. Exact source boundary functions are used on edges.
export function surface(u,v,variant){check(u);check(v);checkV(variant);if(u===0)return roof.lower(variant,v);if(u===1)return roof.upper(v);if(v===0)return roof.pillar(variant,'L',u);if(v===1)return roof.pillar(variant,'R',u);return position(frame(variant),u,v)}
function deriv(f,u,v){const du=add(sub(mix(f.h0,f.h1,v),mix(f.l0,f.l1,v)),mul(f.n,part.crownM*Math.PI*Math.cos(Math.PI*u)*Math.sin(Math.PI*v)));const dv=add(mix(sub(f.l1,f.l0),sub(f.h1,f.h0),u),mul(f.n,part.crownM*Math.PI*Math.sin(Math.PI*u)*Math.cos(Math.PI*v)));return {du,dv}}
export function normal(u,v,variant){check(u);check(v);const {du,dv}=deriv(frame(variant),u,v);return unit(cross(du,dv))}
export function geometry(variant,{previewGlass=false,uSegments=part.segments.u,vSegments=part.segments.v}={}){checkV(variant);if(typeof previewGlass!=='boolean'||![uSegments,vSegments].every(n=>Number.isInteger(n)&&n>=2&&n<=512))throw new RangeError('mesh options');const N=uSegments,M=vSegments,tone=previewGlass?material.legacyTone:material.defaultTone;const grid=Array.from({length:N+1},(_,i)=>Array.from({length:M+1},(_,j)=>[...surface(i/N,j/M,variant),...normal(i/N,j/M,variant),tone]));const out=new Float32Array(N*M*6*7);let k=0;for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1];for(const p of [a,b,c,a,c,d]){out.set(p,k);k+=7}}return out}
// IF04 study curves only, not additional part meshes.
export function sideGuide(variant,side,t){return roof.sideGuide(variant,side,t)}
