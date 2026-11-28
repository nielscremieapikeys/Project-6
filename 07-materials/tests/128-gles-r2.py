# Linux headless OpenGL ES reference test; not a browser WebGL conformance test.
import ctypes as C, os, json, sys, math
from pathlib import Path
from PIL import Image, ImageDraw
os.environ.setdefault('EGL_PLATFORM','surfaceless');os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE','1')
e=C.CDLL('libEGL.so.1');g=C.CDLL('libGL.so.1');I=C.c_int;P=C.c_void_p;F=C.c_float;U=C.c_uint

def call(lib,name,ret,args,*v):
 f=getattr(lib,name);f.restype=ret;f.argtypes=args;return f(*v)
def E(n,r,a,*v):return call(e,'egl'+n,r,a,*v)
def G(n,r,a,*v):return call(g,'gl'+n,r,a,*v)
def arr(t,v):return (t*len(v))(*v)
def require(x,msg):
 if not x:raise RuntimeError(msg)
D=E('GetDisplay',P,[P],None);a=I();b=I();require(E('Initialize',I,[P,P,P],D,C.byref(a),C.byref(b)),'EGL init');require(E('BindAPI',I,[I],0x30A0),'ES bind');cfg=P();n=I();attrs=arr(I,[0x3033,1,0x3040,4,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3025,24,0x3038]);require(E('ChooseConfig',I,[P,P,P,I,P],D,attrs,C.byref(cfg),1,C.byref(n)) and n.value,'config');ctx=E('CreateContext',P,[P,P,P,P],D,cfg,None,arr(I,[0x3098,2,0x3038]));W,H=160,112;surf=E('CreatePbufferSurface',P,[P,P,P],D,cfg,arr(I,[0x3057,W,0x3056,H,0x3038]));require(E('MakeCurrent',I,[P,P,P,P],D,surf,surf,ctx),'context')
def shader(kind,src):
 s=G('CreateShader',U,[U],kind);data=C.c_char_p(src.encode());G('ShaderSource',None,[U,I,P,P],s,1,C.byref(data),None);G('CompileShader',None,[U],s);ok=I();G('GetShaderiv',None,[U,U,P],s,0x8B81,C.byref(ok));log=C.create_string_buffer(8192);G('GetShaderInfoLog',None,[U,I,P,P],s,len(log),None,log);require(ok.value,log.value.decode());return s
def prog(v,f):
 p=G('CreateProgram',U,[]);G('AttachShader',None,[U,U],p,shader(0x8B31,v));G('AttachShader',None,[U,U],p,shader(0x8B30,f));G('LinkProgram',None,[U],p);ok=I();G('GetProgramiv',None,[U,U,P],p,0x8B82,C.byref(ok));log=C.create_string_buffer(8192);G('GetProgramInfoLog',None,[U,I,P,P],p,len(log),None,log);require(ok.value,log.value.decode());return p
def loc(p,n,kind='Uniform'):return G('Get'+kind+'Location',I,[U,C.c_char_p],p,n.encode())
def f(p,n,x):G('Uniform1f',None,[I,F],loc(p,n),x)
def v3(p,n,x):G('Uniform3fv',None,[I,I,P],loc(p,n),1,arr(F,x))
def mat(p,n,x,size):G('UniformMatrix'+str(size)+'fv',None,[I,I,U,P],loc(p,n),1,0,arr(F,x))
def setup(p,light,eye):
 G('UseProgram',None,[U],p);f(p,'wire',0);f(p,'clay',0);f(p,'lighting',light);v3(p,'eye',eye);G('Disable',None,[U],0x0BD0);G('Viewport',None,[I,I,I,I],0,0,W,H)
buf=U();G('GenBuffers',None,[I,P],1,C.byref(buf));G('BindBuffer',None,[U,U],0x8892,buf.value)
def upload(data):
 G('BufferData',None,[U,C.c_ssize_t,P,U],0x8892,len(data),data,0x88E4)
def attr(p,n,size,stride,offset):
 i=loc(p,n,'Attrib');G('EnableVertexAttribArray',None,[U],i);G('VertexAttribPointer',None,[U,I,U,U,I,P],i,size,0x1406,0,stride,offset);return i
def draw(count,attrs):
 G('DrawArrays',None,[U,I,I],4,0,count)
 for i in attrs:G('DisableVertexAttribArray',None,[U],i)
 require(G('GetError',U,[])==0,'GL error')
def pixels(x,y,w,h):
 data=(C.c_ubyte*(w*h*4))();G('ReadPixels',None,[I,I,I,I,U,U,P],x,y,w,h,0x1908,0x1401,data);return bytes(data)
root=Path(sys.argv[1]);d=json.loads((root/'inputs.json').read_text());point='attribute vec2 pos;uniform vec3 pn;uniform float pt;varying vec3 P,N,local;varying float T;void main(){P=vec3(0.,.5,0.);local=P;N=pn;T=pt;gl_Position=vec4(pos,0.,1.);}';ps=[prog(point,d[k]) for k in ['fragmentShader','candidate']];ms=[prog(d['vertexShader'],d[k]) for k in ['fragmentShader','candidate']];maximum=[0,0]
for s in d['samples']:
 i=int(s['candidate']);p=ps[i];setup(p,s['lighting'],[0,.5,1]);G('Disable',None,[U],0x0B71);upload(bytes(arr(F,[-1,-1,3,-1,-1,3])));v3(p,'pn',s['n']);f(p,'pt',s['tone']);draw(3,[attr(p,'pos',2,0,0)]);rgb=pixels(80,56,1,1);maximum[i]=max(maximum[i],*(abs(a-b) for a,b in zip(rgb,s['rgb'])))
require(max(maximum)<=2,'CPU vs GLES tolerance: '+str(maximum))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return [x/math.sqrt(dot(a,a)) for x in a]
def cross(a,b):return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
def matrix(c,s):
 z=norm([-.75,.85,-1]);x=norm(cross([0,1,0],z));y=cross(z,x);rows=[[t/s for t in x]+[-dot(x,c)/s],[t/s*W/H for t in y]+[-dot(y,c)/s*W/H],[-t/4 for t in z]+[dot(z,c)/4],[0,0,0,1]];return [rows[i%4][i//4] for i in range(16)]
centers={'001':([0,.48,-2.21],.75),'002':([0,.57,-1.83],.75),'057':([-.82,.86,1.4],.85),'095':([-.91,.359,-1.411],.42)}
def mesh(p,data,light,id):
 c,s=centers[id];setup(p,light,[a+b for a,b in zip(c,[-3,3.4,-4])]);G('Enable',None,[U],0x0B71);G('ClearColor',None,[F,F,F,F],.08,.10,.13,1);G('Clear',None,[U],0x4100);mat(p,'vp',matrix(c,s),4);mat(p,'rotation',[1,0,0,0,1,0,0,0,1],3);v3(p,'pivot',[0,0,0]);v3(p,'translation',[0,0,0]);upload(data);draw(len(data)//28,[attr(p,'p',3,28,0),attr(p,'n',3,28,12),attr(p,'tone',1,28,24)]);return pixels(0,0,W,H)
canvas=Image.new('RGB',(2*W+120,len(d['meshes'])*2*H+28),'#222222');label=ImageDraw.Draw(canvas);label.text((120,6),'Legacy                 Candidate / fallback',fill='white');report=[]
for j,m in enumerate(d['meshes']):
 id=m['id'];data=(root/(id+'.bin')).read_bytes();rows=[]
 for light in [0,1]:
  a=mesh(ms[0],data,light,id);b=mesh(ms[int(m['paint'])],data,light,id);changed=sum(a[i:i+4]!=b[i:i+4] for i in range(0,len(a),4));covered=sum(a[i:i+3]!=bytes([20,26,33]) for i in range(0,len(a),4));require(covered>0 and (changed>0 if m['paint'] else changed==0),'mesh comparison '+id);rows.append({'lighting':light,'covered':covered,'changed':changed});y=28+(j*2+light)*H;label.text((6,y+15),id+' '+('outdoor' if light else 'studio'),fill='white');
  for k,raw in enumerate([a,b]):canvas.paste(Image.frombytes('RGBA',(W,H),raw).transpose(Image.Transpose.FLIP_TOP_BOTTOM).convert('RGB'),(120+k*W,y))
 report.append({**m,'rows':rows})
result={'renderer':G('GetString',C.c_char_p,[U],0x1F01).decode(),'version':G('GetString',C.c_char_p,[U],0x1F02).decode(),'checks':d['checks'],'samples':len(d['samples']),'max8bitError':maximum,'tolerance':2,'meshes':report};(root/'report.json').write_text(json.dumps(result,indent=2)+'\n');canvas.save(root/'comparison.png');print(json.dumps(result))
