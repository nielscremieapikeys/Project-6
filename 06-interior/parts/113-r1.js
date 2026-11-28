// Part 113 R1 — candidate-only, no final geometry or anchors.
export const part = {
  "id": "113",
  "revision": 1,
  "status": "prototype",
  "approved": false,
  "interface": "IF-08 R1 / WORK_RELEASE_R1",
  "sourceCommit": "ef9b4f5f277a0f40941997a4d655317e0bd47212",
  "units": "m",
  "stride": 7,
  "anchors": null,
  "active": false
};
export const variants = {
  "A": {
    "label": "Vlakke lage vloer",
    "thickness": 0.045,
    "stations": [
      [
        -1.02,
        0.57,
        0.3
      ],
      [
        -0.65,
        0.72,
        0.3
      ],
      [
        0.35,
        0.72,
        0.3
      ],
      [
        0.85,
        0.59,
        0.3
      ],
      [
        1.04,
        0.47,
        0.3
      ]
    ]
  },
  "B": {
    "label": "Geprofileerde hogere vloer",
    "thickness": 0.055,
    "stations": [
      [
        -1.02,
        0.55,
        0.36
      ],
      [
        -0.65,
        0.7,
        0.3
      ],
      [
        0.35,
        0.7,
        0.3
      ],
      [
        0.85,
        0.57,
        0.35
      ],
      [
        1.04,
        0.45,
        0.39
      ]
    ]
  }
};
export const mockCabin = {
  "min": [
    -0.76,
    0.23,
    -1.08
  ],
  "max": [
    0.76,
    1.08,
    1.08
  ],
  "note": "Rectangular hypothetical interior clearance, not a real shell"
};
export const obstacles = [
  {
    "name": "left mock sill",
    "min": [
      -1,
      0,
      -1.08
    ],
    "max": [
      -0.76,
      0.65,
      1.08
    ]
  },
  {
    "name": "right mock sill",
    "min": [
      0.76,
      0,
      -1.08
    ],
    "max": [
      1,
      0.65,
      1.08
    ]
  },
  {
    "name": "mock firewall",
    "min": [
      -0.76,
      0,
      -1.48
    ],
    "max": [
      0.76,
      1.08,
      -1.08
    ]
  },
  {
    "name": "mock rear bulkhead",
    "min": [
      -0.76,
      0,
      1.08
    ],
    "max": [
      0.76,
      1.08,
      1.45
    ]
  },
  {
    "name": "front tire static AABB -1",
    "min": [
      -0.9425,
      0,
      -1.77
    ],
    "max": [
      -0.6875,
      0.718,
      -1.052
    ]
  },
  {
    "name": "rear tire static AABB -1",
    "min": [
      -0.96,
      0,
      1.092
    ],
    "max": [
      -0.67,
      0.772,
      1.864
    ]
  },
  {
    "name": "front tire static AABB 1",
    "min": [
      0.6875,
      0,
      -1.77
    ],
    "max": [
      0.9425,
      0.718,
      -1.052
    ]
  },
  {
    "name": "rear tire static AABB 1",
    "min": [
      0.67,
      0,
      1.092
    ],
    "max": [
      0.96,
      0.772,
      1.864
    ]
  }
];
export function geometry(variant="A"){
 const v=variants[variant];if(!v)throw Error("Unknown variant");
 const rings=v.stations.map(([z,w,y])=>[[-w,y,z],[w,y,z],[w,y-v.thickness,z],[-w,y-v.thickness,z]]);
 const out=[];
 function tri(a,b,c){
  const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);
  const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n);
  if(!(len>0))throw Error("Degenerate triangle");
  for(const p of [a,b,c])out.push(...p,...n.map(x=>x/len),.82);
 }
 function quad(a,b,c,d){tri(a,b,c);tri(a,c,d);}
 for(let i=0;i<rings.length-1;i++){const a=rings[i],b=rings[i+1];for(let j=0;j<4;j++){const k=(j+1)%4;quad(a[j],b[j],b[k],a[k]);}}
 const a=rings[0],b=rings.at(-1);quad(a[0],a[1],a[2],a[3]);quad(b[3],b[2],b[1],b[0]);
 return new Float32Array(out);
}

export function segmentBoxes(variant){
 const v=variants[variant];if(!v)throw Error("Unknown variant");
 return v.stations.slice(1).map((b,i)=>{const a=v.stations[i],w=Math.max(a[1],b[1]);return {min:[-w,Math.min(a[2],b[2])-v.thickness,a[0]],max:[w,Math.max(a[2],b[2]),b[0]]};});
}

export function overlap(a,b){return a.min.every((x,i)=>x<b.max[i]&&a.max[i]>b.min[i]);}

export function mockCheck(variant,cabin=mockCabin,boxes=obstacles){
 const segments=segmentBoxes(variant);return {outside:segments.some(b=>b.min.some((x,i)=>x<cabin.min[i]||b.max[i]>cabin.max[i])),hits:boxes.filter(o=>segments.some(b=>overlap(b,o))).map(o=>o.name)};
}
