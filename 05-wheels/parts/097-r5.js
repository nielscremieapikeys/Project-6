// 097 R5: one local spoke study. No count, mounting, barrel or production claim.
export const part=Object.freeze({id:"097",revision:1,status:"candidate-not-approved",userApproval:false,technicalRelease:false,productionActivation:false,units:"m",space:"local only; side mirror already applied",axis:[1,0,0],pivot:[0,0,0],zone:"rim",spinGroup:"rim",sourceMain:"b2437ceb609b26da07320d5aa2a6b4fa5fde718e",spokeCount:null,fit:null,barrel:null,mount:null});
export const defaults=Object.freeze({radialSegments:48,acrossSegments:24,hubRadius:.09,rimRadius:.276,hubHostSegments:384,rimHostSegments:256,hubStartIndex:-12,hubEndIndex:12,rimStartIndex:4,rimEndIndex:12,hubAxial:[-.010,.008],rimAxial:[.084,.104],bowM:.008});
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t);
function validate(o){if(!Number.isInteger(o.radialSegments)||o.radialSegments<8||o.radialSegments>256||!Number.isInteger(o.acrossSegments)||o.acrossSegments<24||o.acrossSegments>192||o.acrossSegments%24!==0||!Number.isFinite(o.bowM)||Math.abs(o.bowM)>.015)throw new RangeError("invalid spoke study parameters");if(o.space!==undefined&&o.space!=="local")throw new RangeError("local only");if(o.side!==undefined&&!["left","right"].includes(o.side))throw new RangeError("invalid side");for(const k of ["hubRadius","rimRadius","hubHostSegments","rimHostSegments","hubStartIndex","hubEndIndex","rimStartIndex","rimEndIndex"])if(o[k]!==defaults[k])throw new RangeError("fixed approved host study datum: "+k);for(const k of ["hubAxial","rimAxial"])if(!Array.isArray(o[k])||o[k].length!==2||o[k].some((v,i)=>v!==defaults[k][i]))throw new RangeError("fixed axial datum");}
function chord(r,n,k){const a=Math.floor(k),f=k-a,t=a*2*Math.PI/n,u=(a+1)*2*Math.PI/n;return [mix(r*Math.cos(t),r*Math.cos(u),f),mix(r*Math.sin(t),r*Math.sin(u),f)];}
export function point(u,v,layer,options={}){const o={...defaults,...options};validate(o);if(![u,v].every(t=>Number.isFinite(t)&&t>=0&&t<=1)||![0,1].includes(layer))throw new RangeError("invalid surface parameters");return pointUnchecked(u,v,layer,o);}
function pointUnchecked(u,v,layer,o){
 const k0=mix(o.hubStartIndex,o.hubEndIndex,v),k1=mix(o.rimStartIndex,o.rimEndIndex,v),a0=k0*2*Math.PI/o.hubHostSegments,a1=k1*2*Math.PI/o.rimHostSegments;
 const q=smooth(u),a=mix(a0,a1,q)+.055*Math.sin(Math.PI*u),r=mix(o.hubRadius,o.rimRadius,u),c0=chord(o.hubRadius,o.hubHostSegments,k0),c1=chord(o.rimRadius,o.rimHostSegments,k1);
 const yz=u===0?c0:u===1?c1:[r*Math.cos(a),r*Math.sin(a)];
 // Axial face bow, gently crowned across width, smaller thickness at outer edges.
 const edge=Math.abs(2*v-1),bevel=.002*edge**4;
 const lo=mix(o.hubAxial[0],o.rimAxial[0],q)+o.bowM*Math.sin(Math.PI*u)+bevel;
 const hi=mix(o.hubAxial[1],o.rimAxial[1],q)+o.bowM*Math.sin(Math.PI*u)-bevel;
 return [layer?hi:lo,...yz];
}
export function geometry(options={}){
 const o={...defaults,...options};validate(o);const N=o.radialSegments,M=o.acrossSegments,sign=(o.side??"left")==="left"?-1:1,pts=[],faces=[],normals=new Map(),idx=(i,j,k)=>(i*(M+1)+j)*2+k;
 for(let i=0;i<=N;i++)for(let j=0;j<=M;j++)for(let k=0;k<2;k++)pts.push(pointUnchecked(i/N,j/M,k,o));
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sub=(a,b)=>a.map((x,i)=>x-b[i]);
 function tri(a,b,c,group){const n=cross(sub(pts[b],pts[a]),sub(pts[c],pts[a]));if(Math.hypot(...n)<1e-15)throw Error("degenerate spoke");faces.push({ids:[a,b,c],group});for(const i of [a,b,c]){const key=group+":"+i,old=normals.get(key)??[0,0,0];normals.set(key,old.map((v,j)=>v+n[j]));}}
 const quad=(a,b,c,d,g)=>{tri(a,b,c,g);tri(a,c,d,g);};
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=idx(i,j,1),b=idx(i+1,j,1),c=idx(i+1,j+1,1),d=idx(i,j+1,1);quad(a,b,c,d,"out");quad(a-1,d-1,c-1,b-1,"in");}
 for(let i=0;i<N;i++){let a=idx(i,0,0),b=idx(i+1,0,0);quad(a,b,b+1,a+1,"side0");a=idx(i,M,0);b=idx(i+1,M,0);quad(a,a+1,b+1,b,"side1");}
 for(let j=0;j<M;j++){let a=idx(0,j,0),b=idx(0,j+1,0);quad(a,a+1,b+1,b,"hub"+Math.floor(j/(M/24)));a=idx(N,j,0);b=idx(N,j+1,0);quad(a,b,b+1,a+1,"rim"+Math.floor(j/(M/8)));}
 const data=new Float32Array(faces.length*21);let k=0;for(const f of faces){const ids=sign>0?f.ids:[f.ids[0],f.ids[2],f.ids[1]];for(const i of ids){const p=pts[i],n=normals.get(f.group+":"+i),len=Math.hypot(...n),nn=n.map(v=>v/len),tone=f.group==="out"?.68:f.group==="in"?.39:.47;data.set([sign*p[0],p[1],p[2],sign*nn[0],nn[1],nn[2],tone],k);k+=7;}}return data;
}
