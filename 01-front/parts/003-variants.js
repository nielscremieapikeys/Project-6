import {surface as baseSurface,geometry as originalGeometry} from './003.js';
export const variants=Object.freeze([{id:'A',mm:0},{id:'B',mm:3},{id:'C',mm:6}]);
// Vertical crown only. Every point on all four boundary curves remains fixed.
export function surface(u,v,mm=0){
 if(![0,3,6].includes(mm))throw Error('Unknown curvature');
 const p=baseSurface(u,v);
 if(mm===0||u===0||u===1||v===0||v===1)return p;
 p[1]+=mm/1000*Math.sin(Math.PI*u)*Math.sin(Math.PI*v);
 return p;
}
export function geometry(mm=0){
 if(mm===0)return originalGeometry();
 const data=[],N=48,M=16,T=.004;
 const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const grid=Array.from({length:N+1},(_,i)=>Array.from({length:M+1},(_,j)=>surface(i/N,j/M,mm)));
 const bottom=p=>[p[0],p[1]-T,p[2]];
 function tri(a,b,c){let n=cross(sub(b,a),sub(c,a)),l=Math.hypot(...n);if(l<1e-12)throw Error('degenerate facet');n=n.map(x=>x/l);for(let p of [a,b,c])data.push(...p,...n,.82);}
 function quad(a,b,c,d){tri(a,b,c);tri(a,c,d);}
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){let a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1];quad(d,c,b,a);quad(bottom(a),bottom(b),bottom(c),bottom(d));}
 for(let i=0;i<N;i++){let a=grid[i][0],b=grid[i+1][0];quad(b,bottom(b),bottom(a),a);a=grid[i][M];b=grid[i+1][M];quad(a,bottom(a),bottom(b),b);}
 for(let j=0;j<M;j++){let a=grid[0][j],b=grid[0][j+1];quad(a,bottom(a),bottom(b),b);a=grid[N][j];b=grid[N][j+1];quad(b,bottom(b),bottom(a),a);}
 return new Float32Array(data);
}
