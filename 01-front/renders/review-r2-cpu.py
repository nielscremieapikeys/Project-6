"""Offline PBR study, actual triangle buffers; no production shader or calibrated camera."""
import sys,json
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw
from numba import njit
root=Path(sys.argv[1]); out=Path(sys.argv[2]); photo=Path(sys.argv[3]); data=json.loads((root/'descriptor.json').read_text()); meshes={k:np.fromfile(root/(k+'.bin'),dtype='<f4').reshape(-1,3,7) for k in data['hashes']}
W,H=275,169
@njit
def raster(p,z,n,t,w,h):
    depth=np.full((h,w),-1e20); normals=np.zeros((h,w,3)); tones=np.zeros((h,w))
    for i in range(len(p)):
        a,b,c=p[i]; den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(den)<1e-10: continue
        for y in range(max(0,int(np.floor(min(a[1],b[1],c[1])))),min(h,int(np.ceil(max(a[1],b[1],c[1])))+1)):
            for x in range(max(0,int(np.floor(min(a[0],b[0],c[0])))),min(w,int(np.ceil(max(a[0],b[0],c[0])))+1)):
                u=((b[1]-c[1])*(x+.5-c[0])+(c[0]-b[0])*(y+.5-c[1]))/den;v=((c[1]-a[1])*(x+.5-c[0])+(a[0]-c[0])*(y+.5-c[1]))/den;k=1-u-v
                if min(u,v,k)<-1e-8:continue
                d=u*z[i,0]+v*z[i,1]+k*z[i,2]
                if d<=depth[y,x]:continue
                depth[y,x]=d;normals[y,x]=u*n[i,0]+v*n[i,1]+k*n[i,2];tones[y,x]=u*t[i,0]+v*t[i,1]+k*t[i,2]
    return depth,normals,tones

def unit(x):return x/np.maximum(np.linalg.norm(x,axis=-1,keepdims=True),1e-12)
def dot(a,b):return np.sum(a*b,axis=-1,keepdims=True)
def smooth(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def env(d,r):
    h=smooth(-.45,.65,d[:,1:2]);blur=.035+r*.50;x,y,z=[d[:,i:i+1] for i in range(3)];c=np.array([.14,.15,.16])+h*np.array([.20,.21,.23]);o=(1-smooth(.20,.20+blur,abs(z+.15)))*(1-smooth(.68,.68+blur,abs(x)))*smooth(.20,.50,y);p=(1-smooth(.27,.27+blur,abs(z-.15)))*smooth(.65,.85,abs(x))*smooth(-.25,.15,y)*(1-smooth(.62,.85,y));s=(1-smooth(.04,.04+blur,abs(z+.77)))*smooth(0,.60,y);return c+o*np.array([3.1,3.15,3.2])+p*np.array([1.65,1.7,1.8])+s*1.5

def fresnel(x,f):return f+(1-f)*(1-np.clip(x,0,1))**5

def shade(n,v,t,desc):
    b=np.array(desc['baseColor'])*t;m,r,c,cr=[desc[k] for k in ['metallic','roughness','clearcoat','clearcoatRoughness']];f0=.04*(1-m)+b*m;nv=np.maximum(.001,dot(n,v));refl=2*dot(n,v)*n-v;col=b*env(n,.85)*(1-m)*.52+env(refl,r)*fresnel(nv,f0)*(.85-.38*r)
    for direction,light in [([-.58,.82,-.43],[3,2.95,2.85]),([.8,.48,.24],[1.5,1.65,1.9])]:
        l=unit(np.array(direction));h=unit(v+l);nl=np.maximum(0,dot(n,l));nh=np.maximum(0,dot(n,h));vh=np.maximum(0,dot(v,h));a2=r**4;q=nh*nh*(a2-1)+1;D=a2/np.maximum(1e-5,np.pi*q*q);k=(r+1)**2/8;G=nv/(nv*(1-k)+k)*nl/(nl*(1-k)+k);f=fresnel(vh,f0);col+=((1-f)*(1-m)*b/np.pi+f*D*G/np.maximum(.001,4*nv*nl))*nl*np.array(light)
    fc=fresnel(nv,.04);col=col*(1-c*fc)+env(refl,cr)*fc*c*.70;return np.clip((col*(2.51*col+.03))/(col*(2.43*col+.59)+.14),0,1)**(1/2.2)

def render(ids,direction,desc):
    g=np.concatenate([meshes[i] for i in ids]).astype(np.float64);v=unit(np.array(direction));right=unit(np.cross(v,[0,1,0]));up=np.cross(right,v);p=g[:,:,:3]-[0,.47,-1.87];xy=np.stack([p@right,p@up],axis=-1);xy[:,:,0]=W/2+xy[:,:,0]*W/2.36;xy[:,:,1]=H/2-xy[:,:,1]*W/2.36;dep,n,t=raster(xy,p@v,g[:,:,3:6],g[:,:,6],W,H);mask=dep>-1e19;rgb=np.full((H,W,3),[17,19,22],dtype=np.uint8);N=unit(n[mask]);N=np.where(dot(N,v)<0,-N,N);col=shade(N,v,t[mask,None],desc);assert np.isfinite(col).all() and mask.any();rgb[mask]=np.round(255*col).astype('uint8');return Image.fromarray(rgb),int(mask.sum()),len(g)

active=['001','002','003-r3','004','005-r2'];candidate=['001','002','003-r3','004-r2','005-r2','006'];front=[0,.16,-1];angled=[.60,.58,-1];mat=data['material'];base=data['baseline'];spec=[('Active 001-005 | front',active,front,mat),('Candidate 001-006 | front',candidate,front,mat),('Original front photo',None,None,None),('004-r2 | separate review',['004-r2'],angled,mat),('006 | separate review',['006'],angled,mat),('Candidate | three-quarter',candidate,angled,mat),('Active 001-005 | three-quarter',active,angled,mat),('Candidate | legacy material',candidate,angled,base),('Candidate | top',candidate,[0,1,-.01],mat)];sheet=Image.new('RGB',(W*3+32,(H+23)*3+49),(17,21,26));d=ImageDraw.Draw(sheet);d.text((8,5),'Front R2 | actual meshes, CPU PBR (GGX + approximate studio IBL)',fill='white');d.text((8,20),'Uncalibrated reference; no lamps, glass, fascia or remainder of car.',fill='#b9c4ce');results=[]
for i,(label,ids,cam,desc) in enumerate(spec):
    x=8+i%3*(W+8);y=36+i//3*(H+23);d.text((x,y),label,fill='white');im=Image.open(photo).convert('RGB') if ids is None else None
    if ids is not None:im,pixels,triangles=render(ids,cam,desc);results.append({'label':label,'triangles':triangles,'visiblePixels':pixels})
    sheet.paste(im.resize((W,H)),(x,y+16))
sheet.save(out);print(json.dumps(results,indent=2))
