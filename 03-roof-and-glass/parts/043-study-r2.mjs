// Review-only R2.1 study; no glass, cowl, pillar shell or activation.
export const part=Object.freeze({id:'043',revision:2,status:'candidate-study',activatable:false,interface:'IF-03/04 Shared R2 proposal',debugRibbonWidth:.004});
const valid=t=>{if(!Number.isFinite(t)||t<0||t>1)throw new RangeError('t')};
const variant=v=>{if(v!=='A'&&v!=='B')throw new RangeError('variant')};
const sideIndex=s=>{if(s!=='L'&&s!=='R')throw new RangeError('side');return s==='L'?0:1};
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,k)=>a.map(x=>x*k);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{const l=Math.hypot(...a);if(l<1e-12)throw Error('degenerate');return mul(a,1/l)};
export function datum(t){valid(t);return mix([-.58,.657,-1.48],[.58,.657,-1.48],t)}
export function lower(v,t){variant(v);valid(t);return v==='A'?datum(t):mix([-.58,.682,-1.38],[.58,.682,-1.38],t)}
export function upper(t){valid(t);return mix([-.53,1.1,-.5],[.53,1.1,-.5],t)}
// Straight study guides; no implied G1 to roof or physical pillar width.
export function pillar(v,s,t){valid(t);const k=sideIndex(s);return mix(lower(v,k),upper(k),t)}
// Separate front side-glass belt transition, not a direct joint with part 027.
export function sideGuide(v,s,t){valid(t);const k=sideIndex(s);return mix(lower(v,k),[k? .76:-.76,.86,-1.05],t)}
export function contour(v,n=64){variant(v);if(!Number.isInteger(n)||n<2||n>4096)throw new RangeError('segments');const p=[];for(let i=0;i<n;i++)p.push(lower(v,i/n));for(let i=0;i<n;i++)p.push(pillar(v,'R',i/n));for(let i=0;i<n;i++)p.push(upper(1-i/n));for(let i=0;i<n;i++)p.push(pillar(v,'L',1-i/n));return [...p,p[0].slice()]}
export function geometry(v,n=64){const p=contour(v,n).slice(0,-1),N=p.length,guide=unit([0,1,-.45]),rail=p.map((x,i)=>{const d=mul(unit(cross(guide,unit(sub(p[(i+1)%N],p[(i+N-1)%N])))),part.debugRibbonWidth/2);return [add(x,d),sub(x,d)]}),out=[];function tri(a,b,c){let normal=unit(cross(sub(b,a),sub(c,a)));if(normal.reduce((s,x,i)=>s+x*guide[i],0)<0){[b,c]=[c,b];normal=mul(normal,-1)}for(const x of [a,b,c])out.push(...x,...normal,1)}for(let i=0;i<N;i++){const j=(i+1)%N;tri(rail[i][0],rail[i][1],rail[j][1]);tri(rail[i][0],rail[j][1],rail[j][0])}return new Float32Array(out)}
