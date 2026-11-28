// Local revision A. Two integral surfaces, no added filler object.
// Original parts 001–005 remain intact for comparison.
import {surface as originalDiagonal,part as diagonal} from './003-approved.js';
import {surface as originalCheek,part as cheek} from './005.js';
const mix=(a,b,t)=>a+(b-a)*t, lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
const smooth=t=>t*t*(3-2*t),clamp=t=>Math.max(0,Math.min(1,t));
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{const l=Math.hypot(...a);if(l<1e-20)throw Error('Degenerate surface');return a.map(x=>x/l);};
const split=.06;
const oldU=u=>clamp((u-split)/(1-split));
export function diagonalSurface(u,v){
 if(u<split){
  // Extend the panel itself along the end profile of 001, exactly to its tip.
  const t=u/split,inner=t<1/9?lerp([-.62,.472,-2.235],[-.62,.474,-2.230],t*9):lerp([-.62,.474,-2.230],[-.62,.488,-2.190],(t-1/9)/(8/9));
  const outer=lerp([-.65,.472,-2.235],[-.65,.488,-2.200],t);
  return lerp(inner,outer,v);
 }
 const t=oldU(u),p=originalDiagonal(t,v),fade=1-smooth(clamp(t/.28));
 p[1]-=.012*v*fade;p[2]-=.050*v*fade;
 return p;
}
export function cheekSurface(u,v){
 const t=oldU(u),a=diagonalSurface(u,1),fade=1-smooth(clamp(t/.32));
 const oldShoulder=originalCheek(t,.38),oldBottom=originalCheek(t,1);
 const shoulder=[oldShoulder[0],oldShoulder[1]-.010*fade,oldShoulder[2]-.037*fade];
 const bottom=[oldBottom[0],oldBottom[1],oldBottom[2]-.024*fade];
 if(u<split){const q=u/split;shoulder[2]=mix(-2.235,shoulder[2],q);bottom[2]=mix(-2.232,bottom[2],q);shoulder[1]=mix(.467,shoulder[1],q);}
 // Cubic upper roll begins in exactly the same tangent as the diagonal.
 // The original fold resumes outside the local correction region.
 if(v<=.38){
  const k=v/.38,linear=lerp(a,shoulder,k);
  const tangent=unit(sub(a,diagonalSurface(u,.999)));
  const d=Math.hypot(...sub(shoulder,a)),end=sub(bottom,shoulder),endUnit=unit(end);
  const c1=a.map((x,i)=>x+tangent[i]*d*.27),c2=shoulder.map((x,i)=>x-endUnit[i]*d*.23);
  const h=1-k,curve=a.map((x,i)=>h*h*h*x+3*h*h*k*c1[i]+3*h*k*k*c2[i]+k*k*k*shoulder[i]);
  // Maintain tangent continuity along the entire shared seam, with diminishing roll.
  return lerp(linear,curve,fade);
 }
 return lerp(shoulder,bottom,(v-.38)/.62);
}
// Smooth normals on the exterior; sides and underside retain their own normals.
export function normalAt(s,u,v){
 const h=1e-5,du=sub(s(Math.min(1,u+h),v),s(Math.max(0,u-h),v)),dv=sub(s(u,Math.min(1,v+h)),s(u,Math.max(0,v-h)));
 return unit(cross(dv,du));
}
export function mesh(s,kind){
 const us=[0,split/9,split,...Array.from({length:96},(_,i)=>split+(1-split)*(i+1)/96)];
 const vs=kind==='cheek'?[...Array.from({length:13},(_,i)=>.38*i/12),...Array.from({length:24},(_,i)=>.38+.62*(i+1)/24)]:Array.from({length:25},(_,i)=>i/24);
 const grid=us.map(u=>vs.map(v=>s(u,v))),normals=us.map(u=>vs.map(v=>normalAt(s,u,v)));
 const T=.004,bottom=p=>kind==='cheek'?[p[0]+T,p[1],p[2]]:[p[0],p[1]-T,p[2]],data=[];
 function tri(a,b,c,ns){let n=unit(cross(sub(b,a),sub(c,a)));for(let [i,p] of [a,b,c].entries())data.push(...p,...(ns?ns[i]:n),kind==='cheek'?1:.82);}
 function quad(a,b,c,d,ns){tri(a,b,c,ns?[ns[0],ns[1],ns[2]]:null);tri(a,c,d,ns?[ns[0],ns[2],ns[3]]:null);}
 const N=us.length-1,M=vs.length-1;
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){
  const a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1];
  quad(d,c,b,a,[normals[i][j+1],normals[i+1][j+1],normals[i+1][j],normals[i][j]]);
  quad(bottom(a),bottom(b),bottom(c),bottom(d));
 }
 for(let i=0;i<N;i++){let a=grid[i][0],b=grid[i+1][0];quad(b,bottom(b),bottom(a),a);a=grid[i][M];b=grid[i+1][M];quad(a,bottom(a),bottom(b),b);}
 for(let j=0;j<M;j++){let a=grid[0][j],b=grid[0][j+1];quad(a,bottom(a),bottom(b),b);a=grid[N][j];b=grid[N][j+1];quad(b,bottom(b),bottom(a),a);}
 return new Float32Array(data);
}
export const diagonalPart=Object.freeze({...diagonal,revision:3,status:'awaiting-review',outerFront:[-.65,.472,-2.235]});
export const cheekPart=Object.freeze({...cheek,revision:2,status:'awaiting-review',innerFront:diagonalPart.outerFront});
