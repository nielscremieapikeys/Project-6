// IF-10 R1, opt-in candidate only; no renderer integration.
const api=(function materialModule(){
 const material=Object.freeze({partId:"128",materialId:"silver_metallic",interfaceId:"IF-10",version:"0.1.0",status:"candidate",colorSpace:"linear-sRGB",baseColor:Object.freeze([.58,.60,.62]),metallic:.65,roughness:.28,clearcoat:.75,clearcoatRoughness:.12,opacity:1,emissive:Object.freeze([0,0,0])});
 const baseline=Object.freeze({...material,materialId:"legacy_silver",baseColor:Object.freeze([.56,.58,.60]),metallic:.40,roughness:.29,clearcoat:.70,clearcoatRoughness:.09});
 const validTone=t=>Number.isFinite(t)&&t>=Math.fround(.82)&&t<=1;
 function resolveDraw(draw,binding){
  // Only explicit, homogeneous, prevalidated paint draws; otherwise keep original draw and renderer.
  const legacy=()=>({path:"legacy",draw});
  if(!draw||binding?.enabled!==true||binding?.materialId!==material.materialId||binding?.zone!=="silver-paint"||draw.clay||draw.wire)return legacy();
  const a=draw.vertices;
  if(!(a instanceof Float32Array)||!a.length||a.length%21!==0)return legacy();
  for(let i=0;i<a.length;i+=7){
   for(let j=0;j<7;j++)if(!Number.isFinite(a[i+j]))return legacy();
   if(!validTone(a[i+6])||Math.hypot(a[i+3],a[i+4],a[i+5])<1e-8)return legacy();
  }
  return {path:"candidate",draw,descriptor:material};
 }
 function paintParams(tone,descriptor=material){
  if(!validTone(tone))throw new RangeError("not a validated silver tone");
  const base=descriptor.baseColor.map(x=>x*tone);
  return {...descriptor,baseColor:base,f0:base.map(x=>.04*(1-descriptor.metallic)+x*descriptor.metallic)};
 }
 return {material,baseline,resolveDraw,paintParams,validTone};
})();
export const {material,baseline,resolveDraw,paintParams,validTone}=api;
