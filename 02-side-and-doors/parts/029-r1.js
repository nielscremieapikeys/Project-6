// R5 local open door skin; no physical seal, hinge, wall or approval transfer.
import * as shoulder from './027-r21.js';
export const part=Object.freeze({id:'029',revision:1,status:'candidate-not-user-reviewed',activatable:false,variantSelected:null,units:'m',variants:['A','B'],segments:[128,64],lowerDatum:[-.86,.24],lowerDatumStatus:'Shared R2 L0/L1 proposed only',panelThicknessM:null,sealGapM:null,hinge:null});
function check(t){if(!Number.isFinite(t)||t<0||t>1)throw new RangeError('parameter outside [0,1]')}
function variant(k){if(k!=='A'&&k!=='B')throw new RangeError('explicit A/B required')}
export function upper(t,k){variant(k);return shoulder.surface(t,0,k)}
export function belt(t){return shoulder.glassBoundary(t)}
export function lower(t){check(t);return [-.86,.24,upper(t,'A')[2]]}
export function surface(u,v,k){check(u);check(v);variant(k);const a=upper(u,k),b=lower(u);if(v===0)return a;if(v===1)return b;const crown=(k==='A'?.012:.025)*Math.sin(Math.PI*u)**2*Math.sin(Math.PI*v)**2;return [a[0]+(b[0]-a[0])*v-crown,a[1]+(b[1]-a[1])*v,a[2]]}
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export function normal(u,v,k){check(u);check(v);variant(k);const h=1e-5,du=sub(surface(Math.min(1,u+h),v,k),surface(Math.max(0,u-h),v,k)),dv=sub(surface(u,Math.min(1,v+h),k),surface(u,Math.max(0,v-h),k)),n=cross(dv,du),l=Math.hypot(...n);if(!(l>1e-14))throw Error('degenerate');return n.map(x=>x/l)}
export function geometry(k){variant(k);const [N,M]=part.segments,grid=Array.from({length:N+1},(_,i)=>Array.from({length:M+1},(_,j)=>[...surface(i/N,j/M,k),...normal(i/N,j/M,k),1])),out=new Float32Array(N*M*42);let offset=0;for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1];for(const p of [a,c,b,a,d,c]){out.set(p,offset);offset+=7}}return out}
