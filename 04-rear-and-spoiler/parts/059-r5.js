// R5 candidate only; no cut, approval transfer or selected family.
import * as shoulder from './057-r2.js';
export const part=Object.freeze({id:'059',revision:1,status:'candidate-not-user-reviewed',activatable:false,variantSelected:null,units:'m',frame:'+Y up,-Z front,-X left',families:['sharedR2','sideR1'],archHypotheses:['margin40','margin60'],closed:false,sourceMain:'b2437ceb609b26da07320d5aa2a6b4fa5fde718e',sourceHead:'42d66fad437d40bd38b4cbb618425990025948d2',physicalThicknessM:null,physicalGapM:null,actualArch:null});
export const proxy=Object.freeze({center:[-.815,.386,1.478],radius:.386,width:.29});
const margins={margin40:.04,margin60:.06};
function check(u){if(!Number.isFinite(u)||u<0||u>1)throw new RangeError('parameter');}
function choice(f,a){if(!part.families.includes(f)||!Object.hasOwn(margins,a))throw new RangeError('explicit family and arch hypothesis');return proxy.radius+margins[a]}
function sub(a,b){return a.map((x,i)=>x-b[i])}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function unit(a){const l=Math.hypot(...a);if(!(l>1e-20))throw Error('degenerate normal');return a.map(x=>x/l)}
// Circular upper arc; C1 Hermite runout to hypothetical lower edge, not actual 061/063.
export function archY(z,a){if(!Number.isFinite(z)||!Object.hasOwn(margins,a))throw new RangeError('arch input');const r=proxy.radius+margins[a],d=Math.abs(z-proxy.center[2]),k=.85*r,end=.60,base=.30;if(d<=k)return proxy.center[1]+Math.sqrt(r*r-d*d);if(d>=end)return base;const y=proxy.center[1]+Math.sqrt(r*r-k*k),s=-k/Math.sqrt(r*r-k*k),t=(d-k)/(end-k);return (2*t**3-3*t*t+1)*y+(t**3-2*t*t+t)*(end-k)*s+(-2*t**3+3*t*t)*base;}
export function surface(u,v,f,a){check(u);check(v);choice(f,a);const p=shoulder.surface(u,0,f);if(v===0)return p;const y=archY(p[2],a),x=Math.max(-.995,Math.min(p[0]-.008,-.965));return [p[0]+(x-p[0])*v,p[1]+(y-p[1])*v,p[2]];}
export function normal(u,v,f,a){const h=1e-5;return unit(cross(sub(surface(u,Math.min(1,v+h),f,a),surface(u,Math.max(0,v-h),f,a)),sub(surface(Math.min(1,u+h),v,f,a),surface(Math.max(0,u-h),v,f,a))))}
export function geometry(f,a){choice(f,a);const us=shoulder.gridU(f),M=24,g=us.map(u=>Array.from({length:M+1},(_,j)=>({p:surface(u,j/M,f,a),n:normal(u,j/M,f,a)}))),out=[];function tri(a,b,c){for(const p of [a,b,c])out.push(...p.p,...p.n,1)}for(let i=0;i<us.length-1;i++)for(let j=0;j<M;j++){const a=g[i][j],b=g[i+1][j],c=g[i+1][j+1],d=g[i][j+1];tri(a,c,b);tri(a,d,c)}return new Float32Array(out)}
