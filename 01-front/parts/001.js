// Independent front edge. Vehicle-space coordinates in metres, Y up, nose -Z.
// Reference: original silver front photo and generated front study (visual aid only).
// The upper rear seam is the fixed mating edge for part 002.
export const part=Object.freeze({
 id:'001',revision:1,status:'awaiting-review',name:'Centrale neusrand',
 frame:{units:'m',origin:'midpoint of vehicle at ground level',forward:'-Z',up:'+Y',width:2,length:4.5,wheelbase:2.889},
 dimensions:{width:1.24,height:.026,depth:.045},
 frontEdge:{left:[-.62,.472,-2.235],right:[.62,.472,-2.235]},
 hoodConnection:{left:[-.62,.488,-2.190],right:[.62,.488,-2.190]},
 notes:'Working dimensions, not official Tesla measurements. No LED or fascia included.'
});
const section=[[.472,-2.235],[.474,-2.230],[.488,-2.190],[.464,-2.190],[.462,-2.231],[.465,-2.235]];
export function geometry(){
 const v=[],sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const middle=[0,.472,-2.213];
 function tri(a,b,c){
  let n=cross(sub(b,a),sub(c,a)),l=Math.hypot(...n);n=n.map(x=>x/l);
  const centroid=a.map((x,i)=>(x+b[i]+c[i])/3-middle[i]);
  if(n.reduce((s,x,i)=>s+x*centroid[i],0)<0){[b,c]=[c,b];n=n.map(x=>-x);}
  for(let p of [a,b,c])v.push(...p,...n,1);
 }
 const left=section.map(([y,z])=>[-.62,y,z]),right=section.map(([y,z])=>[.62,y,z]);
 for(let i=0;i<section.length;i++){let j=(i+1)%section.length;tri(left[i],right[i],right[j]);tri(left[i],right[j],left[j]);}
 for(let i=1;i<section.length-1;i++){tri(left[0],left[i],left[i+1]);tri(right[0],right[i],right[i+1]);}
 return new Float32Array(v);
}
