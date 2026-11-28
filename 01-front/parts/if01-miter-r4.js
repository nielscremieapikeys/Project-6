// Separate non-active inner-wall candidate; exterior buffer bytes copied verbatim.
import * as diag from './003-r3.js';
import * as cheek from './005-r2.js';
import {normalAt} from './corner-revision.js';
import {mirrorMesh} from './mirror.js';
export const part=Object.freeze({id:'IF01',revision:'R4-miter-study',status:'candidate-study',activatable:false,userApproval:false,base:['003-r3','005-r2','004-r2','006'],units:'m',nominalOffsetM:.004,finalThickness:null,finalJointAllowance:null});
const us=[0,.06/9,.06,...Array.from({length:96},(_,i)=>.06+.94*(i+1)/96)],vs=[...Array.from({length:13},(_,i)=>.38*i/12),...Array.from({length:24},(_,i)=>.38+.62*(i+1)/24)];
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),unit=a=>{const l=Math.hypot(...a);if(l<1e-16)throw Error('degenerate');return a.map(x=>x/l);};
const key=p=>Array.from(Float32Array.from(p)).join(',');
export function inner(u,v){const p=cheek.surface(u,v),n=normalAt(cheek.surface,u,v),t=Math.min(1,v/.38),w=t*t*(3-2*t);const d=[.004*w,-.004*(1-w),0];return p.map((x,i)=>x+d[i]);}
export function thickness(u,v){const p=cheek.surface(u,v),d=sub(p,inner(u,v));return dot(d,normalAt(cheek.surface,u,v));}
function leftCheek(){const src=cheek.geometry(),out=src.slice(),map=new Map();for(const u of us)for(const v of vs){const p=cheek.surface(u,v);map.set(key([p[0]+.004,p[1],p[2]]),inner(u,v));}const outerEnd=4*98*36;for(let i=0;i<src.length;i+=21){const t=i/21;if(t<outerEnd&&t%4<2)continue;let changed=false;for(const j of [0,7,14]){const p=map.get(key(src.subarray(i+j,i+j+3)));if(p){out.set(p,i+j);changed=true;}}if(changed){const p=[0,7,14].map(j=>Array.from(out.subarray(i+j,i+j+3))),n=unit(cross(sub(p[1],p[0]),sub(p[2],p[0])));for(const j of [0,7,14])out.set(n,i+j+3);}}return out;}
export function geometry(id){if(id==='003-r3')return diag.geometry();if(id==='004-r2')return mirrorMesh(diag.geometry());if(id==='005-r2')return leftCheek();if(id==='006')return mirrorMesh(leftCheek());throw RangeError('unsupported base ID');}
export function grid(){return {us:[...us],vs:[...vs]};}
