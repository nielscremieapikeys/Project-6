// Review-only aperture contour: no cut, lamp, cavity or active geometry.
import * as nose from './001.js';
import * as hood from './002.js';
import * as diag from './003-r3.js';
import * as cheek from './005-r2.js';
import {normalAt} from './corner-revision.js';
export const part=Object.freeze({id:'007',revision:1,status:'candidate-study',activatable:false,userApproval:false,interface:'IF-01/R4',units:'m',name:'Linker koplampuitsparing',variants:['A','B'],geometryType:'open debug aperture ribbon',sourceParts:['001','002','003-r3','005-r2'],finalCut:null,finalDepth:null,finalLampDimensions:null});
// UV design hypotheses: narrow swept wedge, versus broader wedge. No photo calibration.
const uv={A:[[.105,.48],[.32,.86],[.28,.38]],B:[[.09,.38],[.39,.92],[.33,.27]]};
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),unit=a=>a.map(x=>x/Math.hypot(...a));
function validate(v,t){if(!Object.hasOwn(uv,v)||!Number.isFinite(t)||t<0||t>1)throw RangeError('variant or parameter');}
function param(v,t){validate(v,t);const a=uv[v],q=t*3,i=Math.min(2,Math.floor(q));return mix(a[i],a[(i+1)%3],q-i);}
export function contour(v,t){return diag.surface(...param(v,t));}
export function surface(u,v,variant){validate(variant,u);if(!Number.isFinite(v)||v<0||v>1)throw RangeError('width parameter');const q=param(variant,u),a=uv[variant],center=a[0].map((_,i)=>a.reduce((s,p)=>s+p[i],0)/3),p=mix(q,center,.09*v),x=diag.surface(...p),n=normalAt(diag.surface,...p);return x.map((z,i)=>z+.0015*n[i]);}
export function datums(){return {noseLeft:nose.part.frontEdge.left,hoodLeft:hood.surface(0,0),diagCheekTip:diag.surface(0,1),cheekTip:cheek.surface(0,0)};}
export function geometry(variant){validate(variant,0);const out=[],n=192;function tri(a,b,c){let normal=unit(cross(sub(b,a),sub(c,a)));if(dot(normal,[0,1,-.4])<0){[b,c]=[c,b];normal=normal.map(x=>-x);}for(const p of [a,b,c])out.push(...p,...normal,.35);}for(let i=0;i<n;i++){const a=surface(i/n,0,variant),b=surface((i+1)/n,0,variant),c=surface((i+1)/n,1,variant),d=surface(i/n,1,variant);tri(a,b,c);tri(a,c,d);}return new Float32Array(out);}
