import {part as hood,surface as hoodSurface} from './002.js';
// Left means the negative-X side in the established reference coordinate frame.
export const part=Object.freeze({
 id:'003',revision:1,status:'awaiting-review',name:'Linker diagonale motorkapplaat',frame:hood.frame,
 innerFront:hood.frontEdge.left,innerRear:hood.rearEdge.left,
 outerFront:[-.65,.500,-2.150],outerRear:[-.99,.742,-1.600],
 dimensions:{frontWidth:.030,rearWidth:.410,innerLength:.710,thickness:.004,outerRise:.242},
 notes:'Ruled silver facet. No lamp, recess, outer nose panel or mirrored counterpart. Estimated dimensions.'
});
const mix=(a,b,t)=>a+(b-a)*t;
export function surface(u,v){
 const a=hoodSurface(u,0),b=part.outerFront.map((x,i)=>mix(x,part.outerRear[i],u));
 return a.map((x,i)=>mix(x,b[i],v));
}
export function geometry(){
 const data=[],N=48,M=16,T=.004;
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const grid=Array.from({length:N+1},(_,i)=>Array.from({length:M+1},(_,j)=>surface(i/N,j/M)));
 const bottom=p=>[p[0],p[1]-T,p[2]];
 function tri(a,b,c){let n=cross(sub(b,a),sub(c,a)),l=Math.hypot(...n);if(l<1e-12)throw Error('degenerate facet');n=n.map(x=>x/l);for(let p of [a,b,c])data.push(...p,...n,.82);}
 function quad(a,b,c,d){tri(a,b,c);tri(a,c,d);}
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){let a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1];quad(d,c,b,a);quad(bottom(a),bottom(b),bottom(c),bottom(d));}
 for(let i=0;i<N;i++){let a=grid[i][0],b=grid[i+1][0];quad(b,bottom(b),bottom(a),a);a=grid[i][M];b=grid[i+1][M];quad(a,bottom(a),bottom(b),b);}
 for(let j=0;j<M;j++){let a=grid[0][j],b=grid[0][j+1];quad(a,bottom(a),bottom(b),b);a=grid[N][j];b=grid[N][j+1];quad(b,bottom(b),bottom(a),a);}
 return new Float32Array(data);
}
