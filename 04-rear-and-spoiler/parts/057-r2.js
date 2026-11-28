// 057 R2.1 — mutually exclusive proposed candidates; do not activate.
export const part=Object.freeze({
  "id": "057",
  "revision": 2,
  "status": "candidate-not-approved",
  "activatable": false,
  "frame": "vehicle XYZ m; +Y up, -X left, +Z rear",
  "interface": "IF-05/06/07 proposed R2.1; R1 release",
  "sourceCommit": "6935add687bb14f035bc51cadfe1a18b515ba248",
  "variants": [
    "sharedR2",
    "sideR1"
  ],
  "defaultVariant": "sharedR2",
  "segments": [
    70,
    55,
    32
  ],
  "note": "Two mutually exclusive studies, open exterior skin. sharedR2 is coordination proposal; sideR1 matches current 027 R1 only and is incompatible with Shared R station. No neighbor transformation."
});
export const datums=Object.freeze({
  "R": {
    "p": [
      -0.97,
      0.88,
      0.85
    ],
    "s": [
      -0.015,
      0.005
    ],
    "note": "proposed design datum"
  },
  "G1": {
    "p": [
      -0.7,
      0.94,
      0.85
    ],
    "s": [
      0.025,
      -0.045
    ],
    "note": "proposed design datum"
  },
  "G2": {
    "p": [
      -0.53,
      0.88,
      1.55
    ],
    "s": [
      0.22,
      -0.1
    ],
    "note": "proposed design datum"
  },
  "T": {
    "p": [
      -0.92,
      0.78,
      2.1
    ],
    "s": [
      0.06,
      -0.13
    ],
    "note": "proposed design datum"
  },
  "deckEnd": {
    "p": [
      -0.58,
      0.82,
      2.1
    ],
    "s": [
      -0.1,
      -0.12
    ]
  },
  "sideEnd": {
    "p": [
      -0.955,
      0.845,
      1.045
    ],
    "s": [
      -0.05741626794258373,
      0.05741626794258373
    ]
  },
  "sideInner": {
    "p": [
      -0.9069999999999999,
      0.863,
      1.045
    ],
    "s": [
      -0.05741626794258373,
      0.05741626794258373
    ]
  }
});
function lerp(a,b,t){return a.map((x,i)=>x+(b[i]-x)*t)}

function sub(a,b){return a.map((x,i)=>x-b[i])}

function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}

function check(t){if(!Number.isFinite(t)||t<0||t>1)throw new RangeError("parameter outside [0,1]")}

function variant(v){if(v==="sharedR2")return [datums.R,datums.G1];if(v==="sideR1")return [datums.sideEnd,datums.sideInner];throw new RangeError("unknown candidate")}

function hermite(a,b,z){const dz=b.p[2]-a.p[2],t=(z-a.p[2])/dz,h=[2*t**3-3*t*t+1,t**3-2*t*t+t,-2*t**3+3*t*t,t**3-t*t];return [0,1].map(i=>h[0]*a.p[i]+h[1]*dz*a.s[i]+h[2]*b.p[i]+h[3]*dz*b.s[i]).concat(z)}

export function surface(u,v,which="sharedR2"){check(u);check(v);const [o,i]=variant(which),z=o.p[2]+(datums.T.p[2]-o.p[2])*u;return lerp(hermite(o,datums.T,z),z<=datums.G2.p[2]?hermite(i,datums.G2,z):hermite(datums.G2,datums.deckEnd,z),v)}

export function gridU(which){const [o]=variant(which),u=(datums.G2.p[2]-o.p[2])/(datums.T.p[2]-o.p[2]);return [...Array.from({length:71},(_,k)=>u*k/70),...Array.from({length:55},(_,k)=>u+(1-u)*(k+1)/55)]}

export function geometry(which="sharedR2"){const us=gridU(which),m=32,out=[],g=us.map(u=>Array.from({length:m+1},(_,j)=>surface(u,j/m,which)));function tri(a,b,c){const n=cross(sub(b,a),sub(c,a)),l=Math.hypot(...n);if(l<1e-12)throw Error("degenerate facet");for(const p of [a,b,c])out.push(...p,...n.map(x=>x/l),1)}for(let i=0;i<us.length-1;i++)for(let j=0;j<m;j++){const a=g[i][j],b=g[i+1][j],c=g[i+1][j+1],d=g[i][j+1];tri(a,b,c);tri(a,c,d)}return new Float32Array(out)}
