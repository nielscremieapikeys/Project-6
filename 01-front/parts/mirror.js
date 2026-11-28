export const mirrorPoint=p=>[-p[0],p[1],p[2]];
export function mirrorMesh(src){
 const dst=new Float32Array(src.length);
 for(let i=0;i<src.length;i+=21)for(let j=0;j<3;j++){
  const a=i+[0,14,7][j],b=i+j*7;
  dst.set(src.subarray(a,a+7),b);dst[b]=-dst[b];dst[b+3]=-dst[b+3];
 }
 return dst;
}
