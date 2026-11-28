// IF-10 R4: separate opt-in candidate; no production assignment.
export const material=Object.freeze({partId:'129',materialId:'black_paint',interfaceId:'IF-10',version:'0.1.0',status:'candidate-not-user-reviewed',colorSpace:'linear-sRGB',baseColor:Object.freeze([.025,.028,.032]),metallic:.25,roughness:.32,clearcoat:.80,clearcoatRoughness:.12,opacity:1,emissive:Object.freeze([0,0,0])});
export function resolveDraw(draw,binding,registry){
 const legacy=()=>({path:'legacy',draw});
 if(!draw||typeof draw!=='object'||!binding||!(registry instanceof WeakMap)||registry.get(draw)!==binding||binding.prevalidated!==true||binding.enabled!==true||binding.zone!=='black-paint'||binding.materialId!==material.materialId||binding.vertices!==draw.vertices||typeof binding.sourceId!=='string'||!binding.sourceId.trim()||draw.wire||draw.clay)return legacy();
 const a=draw.vertices;if(!(a instanceof Float32Array)||!a.length||a.length%21)return legacy();
 for(let i=0;i<a.length;i+=7){for(let j=0;j<7;j++)if(!Number.isFinite(a[i+j]))return legacy();if(a[i+6]<Math.fround(.82)||a[i+6]>1||Math.hypot(a[i+3],a[i+4],a[i+5])<1e-8)return legacy();}
 return {path:'candidate',draw,descriptor:material};
}
export function paintParams(tone){if(!Number.isFinite(tone)||tone<Math.fround(.82)||tone>1)throw RangeError('invalid paint tone');const baseColor=material.baseColor.map(v=>v*tone);return {...material,baseColor,f0:baseColor.map(v=>.04*(1-material.metallic)+v*material.metallic)};}
// Isolated test shader; only use for validated paint draws, never replace shared source.
export function studyShader(source){const replace=(s,a,b)=>{if(s.split(a).length!==2)throw Error('baseline anchor mismatch');return s.replace(a,b)};let s=replace(source,'vec3 base=vec3(.56,.58,.60);float metal=.40,rough=.29,coat=.70,alpha=1.;','vec3 base=vec3(.025,.028,.032);float metal=.25,rough=.32,coat=.80,alpha=1.;');return replace(s,'col+=env(r,.09)*fresnel(nv,vec3(.04))*coat*.70;','col*=1.-coat*fresnel(nv,vec3(.04));\n col+=env(r,.12)*fresnel(nv,vec3(.04))*coat*.70;');}
