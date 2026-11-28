import {part as nose} from './001.js';
// The front edge is taken verbatim from approved part 001. Vehicle-space metres.
export const part=Object.freeze({
 id:'002',revision:1,status:'awaiting-review',name:'Centrale motorkapplaat',
 frame:nose.frame,
 frontEdge:nose.hoodConnection,
 rearEdge:{left:[-.58,.657,-1.48],right:[.58,.657,-1.48]},
 dimensions:{frontWidth:1.24,rearWidth:1.16,length:.71,rise:.169,thickness:.004},
 notes:'Estimated from the supplied front and top references; not official dimensions. Subtle crown; no lamps or outer panels.'
});
export function surface(u,v){
 const t=u,q=2*v-1,half=.62-.04*t;
 // A very shallow crown, vanishing at both mating edges and both sides.
 const crown=.004*Math.sin(Math.PI*t)*(1-q*q);
 return [half*q,.488+.169*t+crown,-2.190+.710*t];
}
export function geometry(){
 const data=[],N=48,M=40,T=.004;
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{let l=Math.hypot(...a);return a.map(x=>x/l);};
 const grid=Array.from({length:N+1},(_,i)=>Array.from({length:M+1},(_,j)=>surface(i/N,j/M)));
 const bottom=p=>[p[0],p[1]-T,p[2]];
 function tri(a,b,c){let n=unit(cross(sub(b,a),sub(c,a)));for(let p of [a,b,c])data.push(...p,...n,1);}
 function quad(a,b,c,d){tri(a,b,c);tri(a,c,d);}
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){
  let a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1];
  quad(a,b,c,d);quad(bottom(d),bottom(c),bottom(b),bottom(a));
 }
 // Perimeter closure with shared grid vertices; no gaps.
 for(let i=0;i<N;i++){
  let a=grid[i][0],b=grid[i+1][0];quad(a,bottom(a),bottom(b),b);
  a=grid[i][M];b=grid[i+1][M];quad(b,bottom(b),bottom(a),a);
 }
 for(let j=0;j<M;j++){
  let a=grid[0][j],b=grid[0][j+1];quad(b,bottom(b),bottom(a),a);
  a=grid[N][j];b=grid[N][j+1];quad(a,bottom(a),bottom(b),b);
 }
 return new Float32Array(data);
}
