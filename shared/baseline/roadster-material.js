// Physically based direct illumination with analytic studio environment.
// No texture downloads or remote shader dependencies. Not ray tracing.
export const vertexShader=`attribute vec3 p,n;attribute float tone;uniform mat4 vp;uniform mat3 rotation;uniform vec3 pivot,translation;varying vec3 P,N,local;varying float T;
void main(){local=p;P=rotation*(p-pivot)+pivot+translation;N=rotation*n;T=tone;gl_Position=vp*vec4(P,1.);}`;
export const fragmentShader=`precision highp float;
varying vec3 P,N,local;varying float T;uniform vec3 eye;uniform float wire,clay,lighting;
const float PI=3.14159265;
vec3 env(vec3 d,float rough){
 float h=smoothstep(-.45,.65,d.y);
 vec3 c=mix(vec3(.14,.15,.16),vec3(.34,.36,.39),h);
 float blur=.035+rough*.50;
 float overhead=(1.-smoothstep(.20,.20+blur,abs(d.z+.15)))*(1.-smoothstep(.68,.68+blur,abs(d.x)))*smoothstep(.20,.50,d.y);
 float panel=(1.-smoothstep(.27,.27+blur,abs(d.z-.15)))*smoothstep(.65,.85,abs(d.x))*smoothstep(-.25,.15,d.y)*(1.-smoothstep(.62,.85,d.y));
 float strip=(1.-smoothstep(.04,.04+blur,abs(d.z+.77)))*smoothstep(.0,.60,d.y);
 c+=vec3(3.1,3.15,3.2)*overhead+vec3(1.65,1.7,1.8)*panel+vec3(1.5)*strip;
 if(lighting>.5)c=mix(c,vec3(.15,.30,.55)*h+vec3(.58,.64,.68)*pow(max(0.,d.y),.5)+vec3(3.8,3.5,2.8)*pow(max(0.,dot(d,normalize(vec3(-.5,.7,-.45)))),32.),.8);
 return c;
}
float Dggx(float nh,float r){float a=r*r,a2=a*a,q=nh*nh*(a2-1.)+1.;return a2/max(.00001,PI*q*q);}
float G1(float nx,float r){float k=(r+1.)*(r+1.)/8.;return nx/(nx*(1.-k)+k);}
vec3 fresnel(float cosv,vec3 f){return f+(1.-f)*pow(1.-cosv,5.);}
vec3 brdf(vec3 n,vec3 v,vec3 l,vec3 base,float metal,float rough,vec3 f0){
 vec3 h=normalize(v+l);float nv=max(.001,dot(n,v)),nl=max(0.,dot(n,l)),nh=max(0.,dot(n,h)),vh=max(0.,dot(v,h));
 vec3 F=fresnel(vh,f0);vec3 spec=F*Dggx(nh,rough)*G1(nv,rough)*G1(nl,rough)/max(.001,4.*nv*nl);
 return ((1.-F)*(1.-metal)*base/PI+spec)*nl;
}
vec3 tonemap(vec3 c){return pow(clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.),vec3(1./2.2));}
void main(){
 if(wire>.5){gl_FragColor=vec4(.12,.16,.20,1.);return;}
 vec3 n=normalize(N),v=normalize(eye-P);if(dot(n,v)<0.)n=-n;float nv=max(.001,dot(n,v));vec3 r=reflect(-v,n);
 if(T>3.){
  float q=pow(abs(P.x)/1.05,4.)+pow(abs(P.z)/2.33,6.);
  float shadow=exp(-1.1*q)*.68;
  float contact=0.;
  for(int a=0;a<2;a++)for(int b=0;b<2;b++){vec2 c=vec2((float(a)*2.-1.)*.84,(float(b)*2.-1.)*1.41);vec2 d=(P.xz-c)/vec2(.21,.28);contact+=exp(-dot(d,d)*2.)*.25;}
  vec3 col=mix(vec3(.105,.114,.125),vec3(.14,.151,.165),smoothstep(0.,8.,length(P.xz)));
  col*=1.-clamp(shadow+contact,0.,.87);gl_FragColor=vec4(tonemap(col),1.);return;
 }
 vec3 base=vec3(.56,.58,.60);float metal=.40,rough=.29,coat=.70,alpha=1.;
 if(T<-.65){gl_FragColor=vec4(tonemap(vec3(1.8,.012,.022)),1.);return;}
 else if(T<-.50){gl_FragColor=vec4(tonemap(vec3(2.1,2.35,2.65)),1.);return;}
 else if(T<-.435){base=vec3(.11,.13,.15);metal=.45;rough=.40;coat=0.;}
 else if(T<-.40){base=vec3(.48,.52,.57);metal=1.;rough=.23;coat=.12;}
 else if(T<-.32){base=vec3(.047,.052,.06);metal=.72;rough=.46;coat=0.;}
 else if(T<-.25){base=vec3(.012,.014,.017);metal=.0;rough=.75;coat=.04;float grain=.92+.08*sin(local.x*1700.)*sin(local.z*1300.+local.y*800.);base*=grain;}
 else if(T<-.10){
  vec3 F=fresnel(nv,vec3(.042));vec3 reflection=env(r,.055)*F*1.12;
  vec3 tint=vec3(.005,.010,.017);alpha=T<-.16?clamp(.955+F.r*.15,.955,.99):clamp(.88+F.r*.55,.88,.98);
  gl_FragColor=vec4(tonemap(tint+reflection),alpha);return;
 }else if(T<0.){base=vec3(.009,.011,.014);metal=0.;rough=.67;coat=0.;}
 else if(T>2.65){vec2 uv=vec2((local.x+.105)/.21,(local.y-.469)/.254);float band=1.-smoothstep(.012,.023,abs(fract(uv.y*8.)-.5));vec3 c=vec3(.012,.027,.05)+vec3(.03,.08,.12)*band;c=mix(c,vec3(.11,.26,.39),step(.80,uv.y));gl_FragColor=vec4(tonemap(c),1.);return;}
 else if(T>2.55){base=vec3(.015,.023,.034);metal=.0;rough=.19;coat=.4;}
 else if(T>2.45){base=vec3(.36,.40,.45);metal=1.;rough=.33;coat=0.;}
 else if(T>2.35){float dotmask=smoothstep(.15,.23,length(fract(local.xy*215.)-.5));base=vec3(.68,.66,.62)*mix(.50,1.,dotmask);metal=0.;rough=.72;coat=0.;}
 else if(T>2.25){base=vec3(.37,.35,.31);metal=0.;rough=.90;coat=0.;}
 else if(T>2.15){base=vec3(.025,.029,.036);metal=0.;rough=.65;coat=0.;}
 else if(T>2.05){base=vec3(.72,.69,.64);metal=0.;rough=.67;coat=0.;}
 else if(T>1.5){base=vec3(.62,.65,.68);metal=.12;rough=.45;}else{base*=T;}
 if(clay>.5){base=vec3(.48,.49,.50);metal=0.;rough=.62;coat=0.;}
 vec3 f0=mix(vec3(.04),base,metal);
 vec3 col=base*(1.-metal)*env(n,.85)*.52;
 col+=env(r,rough)*fresnel(nv,f0)*(.85-.38*rough);
 col+=brdf(n,v,normalize(vec3(-.58,.82,-.43)),base,metal,rough,f0)*vec3(3.0,2.95,2.85);
 col+=brdf(n,v,normalize(vec3(.80,.48,.24)),base,metal,rough,f0)*vec3(1.5,1.65,1.9);
 col+=env(r,.09)*fresnel(nv,vec3(.04))*coat*.70;
 float ao=mix(.58,1.,smoothstep(.03,.35,P.y));col*=ao;
 gl_FragColor=vec4(tonemap(col),alpha);
}`;
