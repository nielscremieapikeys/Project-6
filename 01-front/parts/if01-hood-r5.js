// Independent non-active inner-wall bevel study. Preserve all exterior records.
import * as hood from './002.js';
import * as diag from './003-r3.js';
import {mirrorMesh} from './mirror.js';
export const part=Object.freeze({id:'IF01',revision:'R5-hood-bevel-study',status:'candidate-study',activatable:false,userApproval:false,units:'m',nominalOffsetM:.004,bevelM:.0005,finalJointAllowance:null,finalThickness:null});
const us=[0,.06/9,.06,...Array.from({length:96},(_,i)=>.06+.94*(i+1)/96)];
const key=p=>Array.from(Float32Array.from(p)).join(',');
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const smooth=t=>t*t*(3-2*t);
export function inner(id,u,v){const s=id==='002'?hood.surface:id==='003-r3'?diag.surface:null;if(!s||![u,v].every(x=>Number.isFinite(x)&&x>=0&&x<=1))throw RangeError('id or parameter');const p=s(u,v);const w=id==='002'?(1-smooth(Math.min(1,v/.1)))-(1-smooth(Math.min(1,(1-v)/.1))):-(1-smooth(Math.min(1,v/.25)));return [p[0]+part.bevelM*w,p[1]-.004,p[2]];}
function bevel(id){const h=id==='002',s=h?hood.surface:diag.surface,src=h?hood.geometry():diag.geometry(),out=src.slice(),N=h?48:98,M=h?40:24,map=new Map();for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const u=h?i/N:us[i],v=j/M,p=s(u,v);map.set(key([p[0],p[1]-.004,p[2]]),inner(id,u,v));}for(let i=0;i<src.length;i+=21){const t=i/21;if(t<4*N*M&&t%4<2)continue;let changed=false;for(const j of [0,7,14]){const p=map.get(key(src.subarray(i+j,i+j+3)));if(p){out.set(p,i+j);changed=true;}}if(changed){const p=[0,7,14].map(j=>Array.from(out.subarray(i+j,i+j+3))),n=cross(sub(p[1],p[0]),sub(p[2],p[0])),l=Math.hypot(...n);if(!(l>0))throw Error('degenerate');for(const j of [0,7,14])out.set(n.map(x=>x/l),i+j+3);}}return out;}
export function geometry(id){if(id==='002'||id==='003-r3')return bevel(id);if(id==='004-r2')return mirrorMesh(bevel('003-r3'));throw RangeError('id');}
