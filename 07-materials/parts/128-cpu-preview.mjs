// CPU-only illustrative port of baseline paint equations; no geometry or GPU binding.
import * as api from "./128-silver.mjs";
const cpu=(function cpuModule(api){
 const {paintParams,baseline,material}=api;
 const clamp=x=>Math.min(1,Math.max(0,x)),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>a.map(x=>x/Math.max(1e-12,Math.hypot(...a))),mix=(a,b,t)=>a.map((x,i)=>x*(1-t)+b[i]*t),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,b)=>a.map((x,i)=>x*(Array.isArray(b)?b[i]:b)),smooth=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)},fresnel=(c,f)=>f.map(x=>x+(1-x)*Math.pow(1-c,5));
 function env(d,r,lighting){let h=smooth(-.45,.65,d[1]),c=mix([.14,.15,.16],[.34,.36,.39],h),blur=.035+r*.50;let o=(1-smooth(.20,.20+blur,Math.abs(d[2]+.15)))*(1-smooth(.68,.68+blur,Math.abs(d[0])))*smooth(.20,.50,d[1]);let p=(1-smooth(.27,.27+blur,Math.abs(d[2]-.15)))*smooth(.65,.85,Math.abs(d[0]))*smooth(-.25,.15,d[1])*(1-smooth(.62,.85,d[1]));let s=(1-smooth(.04,.04+blur,Math.abs(d[2]+.77)))*smooth(0,.60,d[1]);c=add(add(add(c,mul([3.1,3.15,3.2],o)),mul([1.65,1.7,1.8],p)),mul([1.5,1.5,1.5],s));if(lighting)c=mix(c,add(add(mul([.15,.30,.55],h),mul([.58,.64,.68],Math.sqrt(Math.max(0,d[1])))),mul([3.8,3.5,2.8],Math.pow(Math.max(0,dot(d,norm([-.5,.7,-.45]))),32))),.8);return c}
 function brdf(n,v,l,b,m,r,f){let h=norm(add(v,l)),nv=Math.max(.001,dot(n,v)),nl=Math.max(0,dot(n,l)),nh=Math.max(0,dot(n,h)),vh=Math.max(0,dot(v,h)),a2=r**4,q=nh*nh*(a2-1)+1,D=a2/Math.max(.00001,Math.PI*q*q),k=(r+1)**2/8,G=x=>x/(x*(1-k)+k),F=fresnel(vh,f);return F.map((x,i)=>((1-x)*(1-m)*b[i]/Math.PI+x*D*G(nv)*G(nl)/Math.max(.001,4*nv*nl))*nl)}
 function shade(n,tone,lighting,candidate){const d=paintParams(tone,candidate?material:baseline),v=[0,0,1],nv=Math.max(.001,dot(n,v)),r=add(mul(v,-1),mul(n,2*dot(n,v))),b=d.baseColor,m=d.metallic,rough=d.roughness;
  let col=mul(mul(b,env(n,.85,lighting)),(1-m)*.52);
  col=add(col,mul(mul(env(r,rough,lighting),fresnel(nv,d.f0)),.85-.38*rough));
  col=add(col,mul(brdf(n,v,norm([-.58,.82,-.43]),b,m,rough,d.f0),[3,2.95,2.85]));
  col=add(col,mul(brdf(n,v,norm([.80,.48,.24]),b,m,rough,d.f0),[1.5,1.65,1.9]));
  const fc=fresnel(nv,[.04,.04,.04]);
  // Experimental view-side coat attenuation; not a full energy-conserving multilayer BRDF.
  if(candidate)col=mul(col,fc.map(f=>1-d.clearcoat*f));
  col=add(col,mul(mul(env(r,d.clearcoatRoughness,lighting),fc),d.clearcoat*.70));
  return col.map(c=>Math.pow(clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14)),1/2.2));
 }
 function render(){let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 370" width="640" height="370"><rect width="640" height="370" fill="#181b20"/><g fill="#eee" font-family="sans-serif" font-size="13"><text x="18" y="23" font-size="17">Part 128 — CPU material study (not WebGL)</text><text x="18" y="43">Same normals, view, exposure and tone mapping</text>';
 let labels=["Legacy T=.82","Candidate T=.82","Legacy T=1","Candidate T=1"];labels.forEach((s,i)=>svg+=`<text x="${18+i*157}" y="65">${s}</text>`);svg+='<text x="18" y="82">Studio</text><text x="18" y="226">Outdoor</text></g>';
 let samples=0,clip=0,min=1,max=0;const N=36;
 for(let row=0;row<2;row++)for(let col=0;col<4;col++){const groups=new Map();for(let y=0;y<N;y++)for(let x=0;x<N;x++){let nx=(x+.5)*2/N-1,ny=1-(y+.5)*2/N,s=nx*nx+ny*ny;if(s>1)continue;let rgb=shade([nx,ny,Math.sqrt(1-s)],col<2?.82:1,row===1,col%2===1);if(rgb.some(v=>!Number.isFinite(v)||v<0||v>1))throw Error("invalid RGB");samples++;if(rgb.some(v=>v>=.999))clip++;min=Math.min(min,...rgb);max=Math.max(max,...rgb);const color="#"+rgb.map(v=>Math.round(v*255).toString(16).padStart(2,"0")).join("");groups.set(color,(groups.get(color)||"")+`M${x*3} ${y*3}h3v3h-3z`)}svg+=`<g transform="translate(${24+col*157} ${88+row*144})">`;for(const [c,p] of groups)svg+=`<path fill="${c}" d="${p}"/>`;svg+="</g>"}
 return {svg:svg+"</svg>\n",samples,clip,min,max};
 }
 return {shade,render};
})(api);
export const {shade,render}=cpu;
