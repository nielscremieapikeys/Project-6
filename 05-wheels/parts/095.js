// Candidate only. Profile chamfers and depth are assumptions.
export const defaults=Object.freeze({"outerDiameter":0.59,"radialDepth":0.019,"axialDepth":0.04,"outboardFace":0.115,"segments":256});
export const frame=Object.freeze({"centerXAbs":0.815,"centerY":0.359,"centerZ":-1.411,"tireRadius":0.359,"tireWidth":0.255});
export const part=Object.freeze({
  "id": "095",
  "revision": 1,
  "status": "prototype-not-approved",
  "name": "Voorste velgrand",
  "interface": "IF-07 / WORK_RELEASE_R1",
  "sourceCommit": "ef9b4f5f277a0f40941997a4d655317e0bd47212",
  "units": "m",
  "space": "vehicle default; local opt-in",
  "axis": [
    1,
    0,
    0
  ],
  "defaultSide": "left",
  "pivots": {
    "left": [
      -0.815,
      0.359,
      -1.411
    ],
    "right": [
      0.815,
      0.359,
      -1.411
    ]
  },
  "dependencies": {
    "beadSeat": null,
    "offset": null,
    "rimWidth": null,
    "hub": null,
    "brakeClearance": null,
    "archClearance": null
  },
  "note": "Visible rim OD design variant only, not a complete wheel."
});
export function profile(options={}){
 const {outerDiameter:d,radialDepth:h,axialDepth:w,outboardFace:f,segments:n}={...defaults,...options};
 if(![d,h,w,f].every(Number.isFinite)||d<=0||h<=0||h>=d/2||w<=0||!Number.isInteger(n)||n<32||n>2048)throw new RangeError("Invalid rim parameters");
 const r=d/2,x=f-w;
 return [[x,r-h*.8],[x+w*.15,r-h],[f-w*.18,r-h],[f,r-h*.72],[f,r-h*.24],[f-w*.12,r],[x+w*.18,r],[x,r-h*.28]];
}
export function geometry(options={}){
 const p={...defaults,...options},q=profile(p),side=p.side??"left",local=p.space==="local";
 if(!["left","right"].includes(side)||!["local","vehicle",undefined].includes(p.space))throw new RangeError("Invalid side/space");
 const sign=side==="left"?-1:1,n=p.segments,out=new Float32Array(q.length*n*6*7),cx=local?0:sign*frame.centerXAbs,cy=local?0:frame.centerY,cz=local?0:frame.centerZ;let k=0;
 const v=(a,t,nx,nr,tone)=>{const c=Math.cos(t),s=Math.sin(t);return [cx+sign*a[0],cy+a[1]*c,cz+a[1]*s,sign*nx,nr*c,nr*s,tone]};
 for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],dx=b[0]-a[0],dr=b[1]-a[1],len=Math.hypot(dx,dr),nx=dr/len,nr=-dx/len,tone=.34+.24*Math.max(0,nx)+.10*Math.max(0,nr);
 for(let j=0;j<n;j++){const t=2*Math.PI*j/n,u=2*Math.PI*((j+1)%n)/n,A=v(a,t,nx,nr,tone),B=v(b,t,nx,nr,tone),C=v(b,u,nx,nr,tone),D=v(a,u,nx,nr,tone);for(const a of sign>0?[A,B,C,A,C,D]:[A,C,B,A,D,C]){out.set(a,k);k+=7;}}}return out;
}
