// R4 candidate, exact reflection of approved 027-r21; no approval transfer.
import * as left from './027-r21.js';
const part=Object.freeze({
  "id": "028",
  "revision": 1,
  "status": "candidate-not-user-reviewed",
  "activatable": false,
  "userApproval": false,
  "variantSelected": null,
  "variants": [
    "A",
    "B"
  ],
  "units": "m",
  "frame": "vehicle XYZ, +X right, +Y up, -Z forward",
  "sourceLeftHead": "830f3043eba0837571bb98a3441d3dbe08eb7f1d",
  "sourceLeftBlob": "d4ba3c80f693295a901a0432cbdd88b1327fb725",
  "interface": "IF04/IF05 R4 study only",
  "segments": [
    128,
    12
  ],
  "thicknessM": 0.003
});
function check(k){if(k!=="A"&&k!=="B")throw new RangeError("explicit A or B required")}
function reflect(p){return [-p[0],p[1],p[2]]}
function surface(u,v,k){check(k);return reflect(left.surface(u,v,k))}
function normal(u,v,k){check(k);return reflect(left.normal(u,v,k))}
function glassBoundary(t){return reflect(left.glassBoundary(t))}
function geometry(k){check(k);const a=left.geometry(k),out=new Float32Array(a.length);if(a.length%21)throw Error("invalid triangle buffer");for(let i=0;i<a.length;i+=21)for(let j=0;j<3;j++){const src=i+[0,2,1][j]*7,dst=i+j*7;for(let c=0;c<7;c++)out[dst+c]=(c===0||c===3)?-a[src+c]:a[src+c]}return out}
export {part,surface,normal,glassBoundary,geometry,reflect};
