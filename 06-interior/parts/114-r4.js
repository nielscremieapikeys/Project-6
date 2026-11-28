// 114 local review candidate only. No vehicle attachment or production activation.
export const part={
  "id": "114",
  "revision": 1,
  "round": "R4",
  "status": "candidate-not-approved",
  "activatable": false,
  "units": "m",
  "stride": 7,
  "localFrame": {
    "origin": "seat local base datum; no rail",
    "up": "+Y",
    "forward": "-Z",
    "left": "-X"
  },
  "sourceCommit": "823e18bec989d22176a39aa0cdecf0ab1c0c2a48",
  "reviewMain": "a8e92d031c35927de93f768430dc96f48f84b41a",
  "interface": "IF-08 R3 study only",
  "vehiclePlacement": null,
  "seatRails": null,
  "headrest": null,
  "variantSelected": null
};
export const design={
  "radialSegments": 40,
  "intervalSubdivisions": 4,
  "cushion": {
    "axis": "z",
    "exponent": 0.76,
    "tone": 0.68,
    "stations": [
      [
        -0.31,
        0.055,
        0.078,
        0.026
      ],
      [
        -0.285,
        0.17,
        0.083,
        0.055
      ],
      [
        -0.23,
        0.223,
        0.088,
        0.078
      ],
      [
        -0.1,
        0.244,
        0.084,
        0.082
      ],
      [
        0.06,
        0.24,
        0.08,
        0.076
      ],
      [
        0.19,
        0.217,
        0.085,
        0.071
      ],
      [
        0.245,
        0.135,
        0.088,
        0.048
      ],
      [
        0.26,
        0.045,
        0.089,
        0.02
      ]
    ]
  },
  "back": {
    "axis": "y",
    "exponent": 0.8,
    "tone": 0.65,
    "stations": [
      [
        0.178,
        0.1,
        0.209,
        0.025
      ],
      [
        0.205,
        0.19,
        0.223,
        0.047
      ],
      [
        0.28,
        0.221,
        0.242,
        0.055
      ],
      [
        0.4,
        0.238,
        0.263,
        0.054
      ],
      [
        0.53,
        0.226,
        0.288,
        0.05
      ],
      [
        0.63,
        0.178,
        0.311,
        0.043
      ],
      [
        0.685,
        0.1,
        0.328,
        0.027
      ],
      [
        0.7,
        0.035,
        0.334,
        0.012
      ]
    ]
  },
  "note": "Local shape proposal only; independent closed cushion/back volumes; no frame, rail, headrest or occupant model"
};
export const placements=[
  {
    "id": "P1",
    "x": -0.35,
    "z": -0.12,
    "gapM": 0.025
  },
  {
    "id": "P2",
    "x": -0.38,
    "z": 0.16,
    "gapM": 0.025
  }
];
function sub(a,b){return a.map((x,i)=>x-b[i]);}

function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}

function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0);}

function unit(a){const l=Math.hypot(...a);if(!(l>1e-12))throw Error("degenerate normal");return a.map(x=>x/l);}

function sampleStations(s,n){const out=[];for(let i=0;i<s.length-1;i++)for(let j=0;j<n;j++){const t=j/n,a=s[Math.max(i-1,0)],b=s[i],c=s[i+1],d=s[Math.min(i+2,s.length-1)];out.push(b.map((x,k)=>{if(k===0)return x+(c[k]-x)*t;const y=.5*((2*x)+(-a[k]+c[k])*t+(2*a[k]-5*x+4*c[k]-d[k])*t*t+(-a[k]+3*x-3*c[k]+d[k])*t*t*t);return Math.max(Math.min(x,c[k]),Math.min(Math.max(x,c[k]),y));}));}return [...out,s.at(-1).slice()];}

function loft(spec){const N=design.radialSegments,s=sampleStations(spec.stations,design.intervalSubdivisions),p=[],faces=[],pow=x=>Math.sign(x)*Math.abs(x)**spec.exponent;for(const [a,w,c,h] of s)for(let i=0;i<N;i++){const t=2*Math.PI*i/N,x=w*pow(Math.cos(t)),v=c+h*pow(Math.sin(t));p.push(spec.axis==="z"?[x,v,a]:[x,a,v]);}for(let j=0;j<s.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N,c=(j+1)*N+(i+1)%N,d=(j+1)*N+i;faces.push([a,b,c],[a,c,d]);}for(const j of [0,s.length-1]){const [a,,c]=s[j],center=p.length;p.push(spec.axis==="z"?[0,c,a]:[0,a,c]);for(let i=0;i<N;i++)faces.push(j===0?[center,j*N+(i+1)%N,j*N+i]:[center,j*N+i,j*N+(i+1)%N]);}let vol=0;for(const [a,b,c] of faces)vol+=dot(p[a],cross(p[b],p[c]))/6;if(vol<0)for(const f of faces)[f[1],f[2]]=[f[2],f[1]];const ns=p.map(()=>[0,0,0]);for(const [a,b,c] of faces){const n=cross(sub(p[b],p[a]),sub(p[c],p[a]));for(const i of [a,b,c])for(let k=0;k<3;k++)ns[i][k]+=n[k];}const normals=ns.map(unit),out=new Float32Array(faces.length*21);let o=0;for(const f of faces)for(const i of f){out.set([...p[i],...normals[i],spec.tone],o);o+=7;}return out;}
export function components(){return {cushion:loft(design.cushion),back:loft(design.back)};}

export function geometry(){const c=components(),g=new Float32Array(c.cushion.length+c.back.length);g.set(c.cushion);g.set(c.back,c.cushion.length);return g;}
