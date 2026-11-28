// 058 R4 right shoulder: all choices explicit. No approval transfer.
import * as rear from './057-r2.js';
import * as technical from './057-r3-tessellation.js';
export const part=Object.freeze({
  "id": "058",
  "revision": 1,
  "status": "review-candidate-not-approved",
  "activatable": false,
  "variantSelected": null,
  "sourceMain": "a8e92d031c35927de93f768430dc96f48f84b41a",
  "sourceHead": "85fac01c8d3984da2cb7081d79c8901047a75c07",
  "frame": {
    "units": "m",
    "up": "+Y",
    "forward": "-Z",
    "right": "+X"
  },
  "families": [
    "sharedR2",
    "sideR1"
  ],
  "meshRevisions": [
    "reviewed-source",
    "r3-technical"
  ],
  "closed": false,
  "materialTone": 1,
  "notes": "Exact X reflection of 057 sources, reversed triangle winding. reviewed-source label refers to left source only, never approval of 058. No default variant."
});
export function reflectPoint(p){return [-p[0],p[1],p[2]]}

export function mirrorGeometry(input){if(!(input instanceof Float32Array)||input.length%21!==0||!input.every(Number.isFinite))throw new TypeError("finite 7-float triangle buffer required");const out=new Float32Array(input.length);for(let i=0;i<input.length;i+=21){for(let j=0;j<3;j++){const k=i+[0,2,1][j]*7,l=i+j*7;out.set(input.subarray(k,k+7),l);out[l]=-out[l];out[l+3]=-out[l+3];}}return out}

function createRight(rear,technical){
 function source(family,mesh){if(!["sharedR2","sideR1"].includes(family))throw new RangeError("explicit family required");if(mesh==="reviewed-source")return rear;if(mesh==="r3-technical")return technical;throw new RangeError("explicit mesh revision required")}
 function surface(u,v,family,mesh){return reflectPoint(source(family,mesh).surface(u,v,family))}
 function geometry(family,mesh){return mirrorGeometry(source(family,mesh).geometry(family))}
 return {surface,geometry};
}
export const {surface,geometry}=createRight(rear,technical);
