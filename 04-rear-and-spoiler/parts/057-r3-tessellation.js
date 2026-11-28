// R3 separate technical candidate, not approved or active; reviewed analytic shape unchanged.
import * as rear from './057-r2.js';
export const part=Object.freeze({
  "id": "057",
  "revision": "3-technical-candidate",
  "status": "not-active-not-user-reviewed",
  "activatable": false,
  "sourceReviewedHead": "c919cfd524d2df418d5e53bc714fd0b1c1deb837",
  "sourceCommit": "1c0275af10c0f7c89e5ba82f0b784a8be621fd83",
  "variants": [
    "sharedR2",
    "sideR1"
  ],
  "variantSelected": null,
  "notes": "Matching subdivisions and derivative normals only. No design variant selected."
});
function sub(a,b){return a.map((x,i)=>x-b[i])}

function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}

function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0)}

function unit(a){const l=Math.hypot(...a);if(!(l>1e-24))throw Error("degenerate");return a.map(x=>x/l)}

function intervals(w){if(w==="sharedR2")return 12;if(w==="sideR1")return 8;throw Error("explicit variant required")}

function makeTechnical(rear){
 function surface(u,v,w){intervals(w);return rear.surface(u,v,w)}
 function normal(u,v,w){const h=1e-5;return unit(cross(sub(surface(Math.min(1,u+h),v,w),surface(Math.max(0,u-h),v,w)),sub(surface(u,Math.min(1,v+h),w),surface(u,Math.max(0,v-h),w))))}
 function geometry(w){const us=rear.gridU(w),M=intervals(w),out=[],g=us.map(u=>Array.from({length:M+1},(_,j)=>({p:surface(u,j/M,w),n:normal(u,j/M,w)})));function tri(a,b,c){if(Math.hypot(...cross(sub(b.p,a.p),sub(c.p,a.p)))<1e-12)throw Error("degenerate triangle");for(const p of [a,b,c])out.push(...p.p,...p.n,1)}for(let i=0;i<us.length-1;i++)for(let j=0;j<M;j++){const a=g[i][j],b=g[i+1][j],c=g[i+1][j+1],d=g[i][j+1];tri(a,b,c);tri(a,c,d)}return new Float32Array(out)}
 return {surface,normal,geometry};
}
export const {surface,normal,geometry}=makeTechnical(rear);
