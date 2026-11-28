import {part as diagonal,surface as diagonalSurface} from './003-approved.js';
export const part=Object.freeze({
 id:'005',revision:1,status:'awaiting-review',name:'Linker buitenste neusplaat',frame:diagonal.frame,
 dimensions:{thickness:.004,maximumWidth:1.0,lowerHeight:.190},
 innerFront:diagonal.outerFront,innerRear:diagonal.outerRear,
 notes:'Outer silver cheek only. Shared upper inner edge with approved 003 B. No lamp, fascia or splitter.'
});
const mix=(a,b,t)=>a+(b-a)*t;
const lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
export function surface(u,v){
 const a=diagonalSurface(u,1);
 // Outer shoulder rolls down into the tall, angular silver cheek.
 const spread=Math.sin(Math.PI*Math.min(1,u/.72)/2);
 const shoulder=[-(.662+.335*spread),a[1]-.018-.044*Math.sin(Math.PI*u),a[2]-.028-.068*Math.sin(Math.PI*u)];
 const bottom=[-(.691+.306*spread),.250-.060*u,-2.186+.186*u];
 return v<=.38?lerp(a,shoulder,v/.38):lerp(shoulder,bottom,(v-.38)/.62);
}
export function geometry(){
 const data=[],N=48,vs=[...Array.from({length:9},(_,i)=>.38*i/8),...Array.from({length:16},(_,i)=>.38+.62*(i+1)/16)],M=vs.length-1,T=.004;
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const grid=Array.from({length:N+1},(_,i)=>vs.map(v=>surface(i/N,v)));
 const bottom=p=>[p[0]+T,p[1],p[2]];
 function tri(a,b,c){let n=cross(sub(b,a),sub(c,a)),l=Math.hypot(...n);if(l<1e-12)throw Error('degenerate facet');for(let p of [a,b,c])data.push(...p,...n.map(x=>x/l),1);}
 function quad(a,b,c,d){tri(a,b,c);tri(a,c,d);}
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){let a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1];quad(d,c,b,a);quad(bottom(a),bottom(b),bottom(c),bottom(d));}
 for(let i=0;i<N;i++){let a=grid[i][0],b=grid[i+1][0];quad(b,bottom(b),bottom(a),a);a=grid[i][M];b=grid[i+1][M];quad(a,bottom(a),bottom(b),b);}
 for(let j=0;j<M;j++){let a=grid[0][j],b=grid[0][j+1];quad(a,bottom(a),bottom(b),b);a=grid[N][j];b=grid[N][j+1];quad(b,bottom(b),bottom(a),a);}
 return new Float32Array(data);
}
