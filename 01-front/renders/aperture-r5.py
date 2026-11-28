"""Actual mesh CPU z-buffer preview; approximate studio lighting, no production shader."""
import sys,numpy as np
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
from numba import njit
root=Path(sys.argv[1]); dest=Path(sys.argv[2]); W,H=480,245
@njit
def raster(xy,z,norm,tone,debug,view):
    depth=np.full((H,W),-1e20); rgb=np.empty((H,W,3),np.uint8);rgb[:,:,:]=np.array([20,27,36],np.uint8)
    light=np.array([-.4,.8,-.45]);light/=np.linalg.norm(light)
    for i in range(len(xy)):
        a,b,c=xy[i];den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);
        if abs(den)<1e-12:continue
        for y in range(max(0,int(np.floor(min(a[1],b[1],c[1])))),min(H,int(np.ceil(max(a[1],b[1],c[1])))+1)):
            for x in range(max(0,int(np.floor(min(a[0],b[0],c[0])))),min(W,int(np.ceil(max(a[0],b[0],c[0])))+1)):
                u=((b[1]-c[1])*(x+.5-c[0])+(c[0]-b[0])*(y+.5-c[1]))/den;v=((c[1]-a[1])*(x+.5-c[0])+(a[0]-c[0])*(y+.5-c[1]))/den;w=1-u-v
                if min(u,v,w)<-1e-8:continue
                d=u*z[i,0]+v*z[i,1]+w*z[i,2]
                if d<=depth[y,x]:continue
                depth[y,x]=d
                if debug[i]:rgb[y,x]=np.array([244,176,68],np.uint8);continue
                n=u*norm[i,0]+v*norm[i,1]+w*norm[i,2];n/=max(1e-12,np.linalg.norm(n));n=n if np.dot(n,view)>=0 else -n
                refl=2*np.dot(n,view)*n-view;spec=max(0.,np.dot(refl,light))**12;v0=(.25+.43*max(0.,np.dot(n,light))+.24*spec+.12*max(0.,refl[1]))*tone[i,0];rgb[y,x]=np.array([min(255,int(255*v0)),min(255,int(263*v0)),min(255,int(275*v0))],np.uint8)
    return rgb

def read(name):return np.fromfile(root/(name+'.bin'),dtype='<f4').reshape(-1,3,7).astype(np.float64)
body=np.concatenate([read(i) for i in ['001','002','003-r3','004-r2','005-r2','006']]);sheet=Image.new('RGB',(W*2+30,(H+28)*2+48),(14,20,28));draw=ImageDraw.Draw(sheet);font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',16);draw.text((12,9),'R5 | Actual front meshes and mirrored 007/008 aperture guides',fill='white',font=font);draw.text((12,29),'Amber = contour study; no cuts, lamps, camera calibration or production rendering.',fill='#bac6d5')
for row,direction in enumerate([[0,.53,-1],[.57,.62,-1]]):
    view=np.array(direction,dtype=float);view/=np.linalg.norm(view);right=np.cross(view,[0,1,0]);right/=np.linalg.norm(right);up=np.cross(right,view)
    for col,v in enumerate(['A','B']):
        g=np.concatenate([body,read('007-'+v),read('008-'+v)]);p=g[:,:,:3]-[0,.48,-1.87];xy=np.stack([p@right,p@up],axis=-1);xy[:,:,0]=W/2+xy[:,:,0]*W/2.16;xy[:,:,1]=H/2-xy[:,:,1]*W/2.16;flag=np.arange(len(g))>=len(body);rgb=raster(xy,p@view,g[:,:,3:6],g[:,:,6],flag,view);assert (rgb[:,:,0]==244).any();x=10+col*(W+10);y=48+row*(H+28);draw.text((x,y),f'Variant {v} | '+('front' if row==0 else 'three-quarter'),fill='white',font=font);sheet.paste(Image.fromarray(rgb),(x,y+21))
sheet.save(dest);sheet.resize((495,297)).save(dest.with_suffix('.webp'),quality=60,method=6)
