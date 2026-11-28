// 096 R4 local candidate only; all dimensions are design hypotheses.
export const defaults=Object.freeze({"outerRadius":0.09,"boreRadius":0.022,"inboardX":-0.04,"outboardX":0.025,"segments":384});
export const part=Object.freeze({
  "id": "096",
  "revision": 1,
  "status": "candidate-not-approved",
  "name": "Voorste velgnaaf – lokale vormstudie",
  "sourceMain": "a8e92d031c35927de93f768430dc96f48f84b41a",
  "units": "m",
  "defaultSide": "left",
  "space": "local only; side-mirrored vehicle axes; no vehicle mounting",
  "axis": [
    1,
    0,
    0
  ],
  "pivot": [
    0,
    0,
    0
  ],
  "zone": "rim",
  "spinGroup": "rotatingHub",
  "userApproval": false,
  "technicalRelease": false,
  "productionActivation": false,
  "interfaces": {
    "spokeDatum": null,
    "vehicleMount": null,
    "fastenerPattern": null,
    "actualBore": null,
    "offset": null,
    "brakeClearance": null
  },
  "note": "Hypothetical recessed annular decorative hub; no bolt pattern, bearing, axle or mounting claim."
});
export function profile(options={}){
 const {outerRadius:r,boreRadius:b,inboardX:a,outboardX:z,segments:n}={...defaults,...options};
 if(![r,b,a,z].every(Number.isFinite)||r<=0||b<=0||b>=r*.7||z<=a||!Number.isInteger(n)||n<32||n>2048)throw RangeError("Invalid hub study dimensions");
 const w=z-a,d=r-b;
 // CCW in outward-axial / radial plane. Profile corners are intentional chamfers.
 return [[0,.09],[.09,0],[.82,0],[.95,.08],[1,.18],[1,.32],[.90,.40],[.90,.52],[1,.60],[1,.75],[.93,.90],[.80,1],[.39,1],[.28,.88],[.28,.67],[.07,.55],[0,.42]].map(([x,y])=>[a+x*w,b+y*d]);
}
export function geometry(options={}){
 const o={...defaults,...options},q=profile(o),side=o.side??"left";if(!["left","right"].includes(side)||o.space!==undefined&&o.space!=="local")throw RangeError("096 local space only");
 const s=side==="left"?-1:1,n=o.segments,g=new Float32Array(q.length*n*42);let k=0;
 const vertex=(p,t,nx,nr,tone)=>[s*p[0],p[1]*Math.cos(t),p[1]*Math.sin(t),s*nx,nr*Math.cos(t),nr*Math.sin(t),tone];
 for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],dx=b[0]-a[0],dr=b[1]-a[1],l=Math.hypot(dx,dr),nx=dr/l,nr=-dx/l,tone=.30+.25*Math.max(0,nx)+.12*Math.max(0,nr);
 for(let j=0;j<n;j++){const t=j*2*Math.PI/n,u=((j+1)%n)*2*Math.PI/n,A=vertex(a,t,nx,nr,tone),B=vertex(b,t,nx,nr,tone),C=vertex(b,u,nx,nr,tone),D=vertex(a,u,nx,nr,tone);for(const v of s>0?[A,B,C,A,C,D]:[A,C,B,A,D,C]){g.set(v,k);k+=7;}}}return g;
}
