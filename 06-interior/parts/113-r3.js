// R3 candidate ONLY. R1 remains byte-identical; no variant selection.
import {variants} from './113-r1.js';
export const part={
  "id": "113",
  "revision": 3,
  "status": "candidate-not-approved",
  "activatable": false,
  "units": "m",
  "stride": 7,
  "sourceCommit": "658e106f4b84807b29424eb18e6b2936d8a29dd5",
  "reviewMain": "1c0275af10c0f7c89e5ba82f0b784a8be621fd83",
  "interface": "IF-08 Shared R2 / R2.1 alternatives; unresolved",
  "anchors": null,
  "variantSelected": null
};
export const footprint={"z":[-1,0.95],"maxAbsX":0.7,"topY":[0.22,0.24]};
export function interpolate(stations,z){if(!Number.isFinite(z)||z<stations[0][0]||z>stations.at(-1)[0])throw RangeError("station z");let i=stations.findIndex((p,j)=>j>0&&z<=p[0]);const a=stations[i-1],b=stations[i],t=(z-a[0])/(b[0]-a[0]);return [z,a[1]+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2])];}

export function candidate(which,height="retain"){
 if(!["A","B"].includes(which)||!["retain","r2-top"].includes(height))throw RangeError("candidate");
 const src=variants[which],zs=[...footprint.z,...src.stations.map(p=>p[0]).filter(z=>z>footprint.z[0]&&z<footprint.z[1])];
 for(let i=1;i<src.stations.length;i++){const a=src.stations[i-1],b=src.stations[i];if((a[1]-footprint.maxAbsX)*(b[1]-footprint.maxAbsX)<0){const z=a[0]+(b[0]-a[0])*(footprint.maxAbsX-a[1])/(b[1]-a[1]);if(z>footprint.z[0]&&z<footprint.z[1])zs.push(z);}}
 const stations=[...new Set(zs)].sort((a,b)=>a-b).map(z=>{const p=interpolate(src.stations,z);return [z,Math.min(p[1],footprint.maxAbsX),height==="retain"?p[2]:which==="A"?.23:.22+.02*(p[2]-.30)/.09];});
 return {which,height,stations,thickness:src.thickness,selected:false};
}

export function geometry(which="A",height="retain"){
 const c=candidate(which,height),rings=c.stations.map(([z,w,y])=>[[-w,y,z],[w,y,z],[w,y-c.thickness,z],[-w,y-c.thickness,z]]),out=[];
 function tri(a,b,c){const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(!(l>0))throw Error("degenerate");for(const p of [a,b,c])out.push(...p,...n.map(x=>x/l),.82);}
 function quad(a,b,c,d){tri(a,b,c);tri(a,c,d);}
 for(let i=0;i<rings.length-1;i++){const a=rings[i],b=rings[i+1];for(let j=0;j<4;j++){let k=(j+1)%4;quad(a[j],b[j],b[k],a[k]);}}
 const a=rings[0],b=rings.at(-1);quad(a[0],a[1],a[2],a[3]);quad(b[3],b[2],b[1],b[0]);return new Float32Array(out);
}
