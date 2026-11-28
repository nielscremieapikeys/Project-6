import {part as left,surface as leftSurface,geometry as leftGeometry} from './003-approved.js';
const mirror=p=>[-p[0],p[1],p[2]];
export const part=Object.freeze({...left,id:'004',revision:1,status:'awaiting-review',name:'Rechter diagonale motorkapplaat',innerFront:mirror(left.innerFront),innerRear:mirror(left.innerRear),outerFront:mirror(left.outerFront),outerRear:mirror(left.outerRear),notes:'Exact mirror of approved 003 B; winding corrected. No additional parts.'});
export const surface=(u,v)=>mirror(leftSurface(u,v));
export function geometry(){
 const src=leftGeometry(),dst=new Float32Array(src.length);
 for(let i=0;i<src.length;i+=21){
  for(let j=0;j<3;j++){
   const a=i+[0,14,7][j],b=i+j*7;
   dst.set(src.subarray(a,a+7),b);
   dst[b]=-dst[b];dst[b+3]=-dst[b+3];
  }
 }
 return dst;
}
