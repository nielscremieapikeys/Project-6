# Native offscreen GLES, test-only; alpha blending is in displayed RGB, not physical transmission.
import ctypes as C, os, sys, json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
os.environ.setdefault('EGL_PLATFORM','surfaceless');os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE','1')
e=C.CDLL('libEGL.so.1');g=C.CDLL('libGL.so.1');I=C.c_int;P=C.c_void_p;F=C.c_float;U=C.c_uint
def call(lib,name,ret,args,*v):
 f=getattr(lib,name);f.restype=ret;f.argtypes=args;return f(*v)
def E(n,r,a,*v):return call(e,'egl'+n,r,a,*v)
def G(n,r,a,*v):return call(g,'gl'+n,r,a,*v)
def arr(t,v):return (t*len(v))(*v)
def req(x,m):
 if not x:raise RuntimeError(m)
D=E('GetDisplay',P,[P],None);a=I();b=I();req(E('Initialize',I,[P,P,P],D,C.byref(a),C.byref(b)),'EGL init');req(E('BindAPI',I,[I],0x30A0),'ES bind');cfg=P();n=I();attrs=arr(I,[0x3033,1,0x3040,4,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3025,24,0x3038]);req(E('ChooseConfig',I,[P,P,P,I,P],D,attrs,C.byref(cfg),1,C.byref(n)) and n.value,'config');ctx=E('CreateContext',P,[P,P,P,P],D,cfg,None,arr(I,[0x3098,2,0x3038]));W,H=480,320;surf=E('CreatePbufferSurface',P,[P,P,P],D,cfg,arr(I,[0x3057,W,0x3056,H,0x3038]));req(E('MakeCurrent',I,[P,P,P,P],D,surf,surf,ctx),'context')
def shader(kind,src):
 s=G('CreateShader',U,[U],kind);data=C.c_char_p(src.encode());G('ShaderSource',None,[U,I,P,P],s,1,C.byref(data),None);G('CompileShader',None,[U],s);ok=I();G('GetShaderiv',None,[U,U,P],s,0x8B81,C.byref(ok));log=C.create_string_buffer(8192);G('GetShaderInfoLog',None,[U,I,P,P],s,len(log),None,log);req(ok.value,log.value.decode());return s
def prog(v,f):
 p=G('CreateProgram',U,[]);G('AttachShader',None,[U,U],p,shader(0x8B31,v));G('AttachShader',None,[U,U],p,shader(0x8B30,f));G('LinkProgram',None,[U],p);ok=I();G('GetProgramiv',None,[U,U,P],p,0x8B82,C.byref(ok));log=C.create_string_buffer(8192);G('GetProgramInfoLog',None,[U,I,P,P],p,len(log),None,log);req(ok.value,log.value.decode());return p
def loc(p,n,k='Uniform'):return G('Get'+k+'Location',I,[U,C.c_char_p],p,n.encode())
def f(p,n,x):G('Uniform1f',None,[I,F],loc(p,n),x)
def v3(p,n,x):G('Uniform3fv',None,[I,I,P],loc(p,n),1,arr(F,x))
root=Path(sys.argv[1]);vert='attribute vec3 p,n;attribute float tone;uniform mat4 vp;varying vec3 P,N;varying float T;void main(){P=p;N=n;T=tone;gl_Position=vp*vec4(p,1.);}';opaque='precision highp float;varying vec3 N;void main(){gl_FragColor=vec4(vec3(.32,.36,.4)+.45*abs(normalize(N).y),1.);}';glass=prog(vert,(root/'glass.frag').read_text());clay=prog(vert,opaque);screen=prog('attribute vec3 p;void main(){gl_Position=vec4(p,1.);}','precision highp float;uniform float checker;uniform vec3 color;void main(){float v=mod(floor(gl_FragCoord.x/24.)+floor(gl_FragCoord.y/24.),2.);gl_FragColor=vec4(mix(color,mix(color*.45,color,v),checker),1.);}')
buf=U();G('GenBuffers',None,[I,P],1,C.byref(buf));G('BindBuffer',None,[U,U],0x8892,buf.value);G('Viewport',None,[I,I,I,I],0,0,W,H);G('Disable',None,[U],0x0BD0);G('Enable',None,[U],0x0B71);G('BlendFunc',None,[U,U],0x0302,0x0303)
def toggle(k,on):G('Enable' if on else 'Disable',None,[U],k)
def depthwrite(on):G('DepthMask',None,[U],int(on))
def draw(p,raw,stride,attributes):
 G('UseProgram',None,[U],p);G('BufferData',None,[U,C.c_ssize_t,P,U],0x8892,len(raw),raw,0x88E4);active=[]
 for name,offset in attributes:
  i=loc(p,name,'Attrib')
  if i<0:continue
  active.append(i);G('EnableVertexAttribArray',None,[U],i);G('VertexAttribPointer',None,[U,I,U,U,I,P],i,3,0x1406,0,stride,offset)
 G('DrawArrays',None,[U,I,I],4,0,len(raw)//stride)
 for i in active:G('DisableVertexAttribArray',None,[U],i)
 req(G('GetError',U,[])==0,'GL error')
def plane(z,color,checker=0,extent=1):
 G('UseProgram',None,[U],screen);v3(screen,'color',color);f(screen,'checker',checker);v=np.array([[-extent,-extent,z],[extent,-extent,z],[extent,extent,z],[-extent,-extent,z],[extent,extent,z],[-extent,extent,z]],dtype='float32');draw(screen,v.tobytes(),12,[('p',0)])
def norm(v):return v/np.linalg.norm(v)
def mesh(p,raw,direction):
 c=np.array([0,.77,-1.28]);z=norm(np.array(direction,dtype=float));x=norm(np.cross([0,1,0],z));y=np.cross(z,x);s=.99;rows=[[*x/s,-x@c/s],[*y/s*W/H,-y@c/s*W/H],[*(-z/4),z@c/4],[0,0,0,1]];vp=np.array(rows).T.flatten();G('UseProgram',None,[U],p);G('UniformMatrix4fv',None,[I,I,U,P],loc(p,'vp'),1,0,arr(F,vp));v3(p,'eye',c+4*z);f(p,'lighting',0);draw(p,raw,28,[('p',0),('n',12)])
def pixels():
 a=(C.c_ubyte*(W*H*4))();G('ReadPixels',None,[I,I,I,I,U,U,P],0,0,W,H,0x1908,0x1401,a);return np.frombuffer(bytes(a),dtype=np.uint8).reshape(H,W,4)[::-1].copy()
def start(bg,hood,direction):
 depthwrite(True);toggle(0x0BE2,False);toggle(0x0B44,False);G('ClearColor',None,[F,F,F,F],0,0,0,1);G('Clear',None,[U],0x4100|0x0100);plane(.9,bg,1);mesh(clay,hood,direction)
def pane(raw,direction,write=False):
 toggle(0x0BE2,True);toggle(0x0B44,True);depthwrite(write);mesh(glass,raw,direction);toggle(0x0BE2,False);toggle(0x0B44,False);depthwrite(True)
hood=(root/'hood.bin').read_bytes();report=[];sheet=Image.new('RGB',(W*3,H*2+52),'#20242a');label=ImageDraw.Draw(sheet);label.text((12,8),'044 A/B | background / 130 tinted preview / opaque clay',fill='white');views=[(-.4,.8,-1),(.2,.6,-1)]
for j,variant in enumerate(['A','B']):
 raw=(root/(variant+'.bin')).read_bytes();direction=views[0];start([.75,.70,.60],hood,direction);base=pixels();pane(raw,direction);tinted=pixels();mask=np.any(base[:,:,:3]!=tinted[:,:,:3],axis=2);req(mask.sum()>1000,'visible glass');start([.22,.42,.78],hood,direction);pane(raw,direction);other=pixels();req(np.any(other[mask,:3]!=tinted[mask,:3]),'background contributes');start([.75,.70,.60],hood,direction);mesh(clay,raw,direction);solid=pixels();req(np.any(tinted[mask,:3]!=solid[mask,:3]),'not opaque');
 # Opaque foreground depth must win regardless of glass draw order.
 start([.75,.70,.60],hood,direction);plane(-.9,[.7,.15,.1],extent=.23);front=pixels();pane(raw,direction);after=pixels();region=np.all(front[:,:,:3]==front[H//2,W//2,:3],axis=2);req(np.array_equal(front[region],after[region]),'foreground depth test');
 # Diagnostic late opaque plane at depth .7: glass should not write depth.
 start([.75,.70,.60],hood,direction);pane(raw,direction);plane(.7,[.2,.6,.2]);no_write=pixels();start([.75,.70,.60],hood,direction);pane(raw,direction,True);plane(.7,[.2,.6,.2]);with_write=pixels();delta=int(np.any(no_write!=with_write,axis=2).sum());req(delta>1000,'depth-write distinction');
 # Opposite view, cull the open one-sided surface.
 start([.75,.70,.60],hood,tuple(-x for x in direction));back=pixels();pane(raw,tuple(-x for x in direction));req(np.array_equal(back,pixels()),'back-face culled');
 report.append({'variant':variant,'visibleChangedPixels':int(mask.sum()),'foregroundPixelsPreserved':int(region.sum()),'depthWriteDifferencePixels':delta,'backgroundContributes':True,'backfaceCulled':True});
 for i,img in enumerate([base,tinted,solid]):sheet.paste(Image.fromarray(img[:,:,:3]),(i*W,32+j*(H+10)))
 label.text((8,22+j*(H+10)),variant,fill='white')
result={'renderer':G('GetString',C.c_char_p,[U],0x1F01).decode(),'version':G('GetString',C.c_char_p,[U],0x1F02).decode(),'rows':report,'resolution':[W,H],'limitations':'Diagnostic checker/foreground/background, real hood and 044; isolated shader; no calibrated or production render.'};(root/'gles.json').write_text(json.dumps(result,indent=2));sheet.save(root/'comparison.png');print(json.dumps(result,indent=2))
