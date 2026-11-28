// Candidate only. Not an approved part or production entry.

export const part=Object.freeze({
  "id": "057",
  "revision": 1,
  "status": "prototype-proposed",
  "name": "Linker achterste schouderlijn",
  "frame": "vehicle XYZ m; left -X, rear +Z, up +Y",
  "interfaceRevision": "shared R1 + WORK_RELEASE_R1",
  "sourceCommit": "ef9b4f5f277a0f40941997a4d655317e0bd47212",
  "materialTone": 1,
  "segments": [
    64,
    12
  ],
  "closed": false,
  "notes": "Open exterior surface candidate only; control points are design assumptions, not measured or approved. No active assembly."
});

export const controls=Object.freeze({
  "outer": [
    [
      -0.87,
      0.83,
      0.64
    ],
    [
      -0.98,
      0.87,
      1.13
    ],
    [
      -0.99,
      0.88,
      1.76
    ],
    [
      -0.91,
      0.81,
      2.14
    ]
  ],
  "inner": [
    [
      -0.63,
      0.87,
      0.64
    ],
    [
      -0.66,
      0.93,
      1.13
    ],
    [
      -0.69,
      0.92,
      1.76
    ],
    [
      -0.72,
      0.84,
      2.14
    ]
  ]
});

export const wheel=Object.freeze({
  "center": [
    -0.815,
    0.386,
    1.478
  ],
  "radius": 0.386,
  "width": 0.29
});

function mix(a,b,t){return a.map((x,i)=>x+(b[i]-x)*t)}

function bezier(points,t){let p=points.map(x=>x.slice());while(p.length>1)p=p.slice(0,-1).map((x,i)=>mix(x,p[i+1],t));return p[0]}

export function surface(u,v){if(!Number.isFinite(u)||!Number.isFinite(v)||u<0||u>1||v<0||v>1)throw new RangeError("parameters must be in [0,1]");return mix(bezier(controls.outer,u),bezier(controls.inner,u),v)}

export function geometry(){const out=[],[N,M]=part.segments;const g=Array.from({length:N+1},(_,i)=>Array.from({length:M+1},(_,j)=>surface(i/N,j/M)));function tri(a,b,c){const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<=1e-12)throw Error("degenerate triangle");for(const p of [a,b,c])out.push(...p,...n.map(x=>x/l),part.materialTone)}for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=g[i][j],b=g[i+1][j],c=g[i+1][j+1],d=g[i][j+1];tri(a,b,c);tri(a,c,d)}return new Float32Array(out)}

