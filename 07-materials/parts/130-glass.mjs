// R5 review-only, no production assignment. Alpha is a display blend, not measured transmission.
export const material=Object.freeze({partId:'130',materialId:'tinted_glass',status:'candidate-not-user-reviewed',interfaceId:'IF-10',version:'0.1.0',colorSpace:'linear-sRGB',tint:Object.freeze([.015,.025,.035]),roughness:.09,f0:.042,opacity:.34,grazingOpacity:.82,physicalTransmission:null,thicknessM:null,depthTest:true,depthWrite:false,blend:'straight-alpha',doubleSided:false});
const tone=Math.fround(-.14);
export function resolveDraw(draw,binding,registry){
 const legacy=()=>({path:'legacy',draw});
 if(!draw||draw.wire||draw.clay||binding?.sourceId!=='044'||!['A','B'].includes(binding.variant)||binding.zone!=='windshield-preview'||binding.materialId!==material.materialId||!registry?.verify(draw,binding))return legacy();
 const a=draw.vertices;for(let i=0;i<a.length;i+=7)if(a[i+6]!==tone||Math.hypot(a[i+3],a[i+4],a[i+5])<1e-8)return legacy();
 return {path:'candidate',draw,descriptor:material};
}
// Isolated shader with matching baseline vertex attributes, not shared-source replacement.
export const fragmentShader=`precision highp float;
varying vec3 P,N;varying float T;uniform vec3 eye;uniform float lighting;
vec3 tonemap(vec3 c){return pow(clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.),vec3(1./2.2));}
void main(){vec3 n=normalize(N),v=normalize(eye-P);float nv=clamp(dot(n,v),0.,1.);float edge=pow(1.-nv,5.);float f=.042+.958*edge;vec3 r=reflect(-v,n);float band=1.-smoothstep(.20,.29,abs(r.z+.15));vec3 e=mix(vec3(.15,.18,.23),vec3(.5,.65,.85),clamp(r.y*.5+.5,0.,1.))+vec3(2.2)*band; if(lighting>.5)e*=vec3(.85,1.,1.1);gl_FragColor=vec4(tonemap(vec3(.015,.025,.035)+f*e),mix(.34,.82,edge));}`;
