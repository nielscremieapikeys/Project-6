"""Technical render of actual pinned 095/096/097 meshes, not production PBR."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import sys
root=Path(sys.argv[1] if len(sys.argv)>1 else '.')
meshes={k:np.fromfile(root/(k+'.f32'),dtype='<f4').reshape(-1,3,7) for k in ('095','096','097')}
S=2
im=Image.new('RGB',(1440*S,880*S),(15,23,32))
d=ImageDraw.Draw(im)
def font(n,b=False):
    p='/usr/share/fonts/truetype/dejavu/DejaVuSans'+('-Bold' if b else '')+'.ttf'
    return ImageFont.truetype(p,n*S)
def text(x,y,s,n=16,fill=(214,224,235),b=False):
    d.text((x*S,y*S),s,font=font(n,b),fill=fill)
def line(x1,y1,x2,y2,color=(64,83,104),width=1):
    d.line((x1*S,y1*S,x2*S,y2*S),fill=color,width=width*S)
def norm(v): return v/np.linalg.norm(v)
def render(keys,center,scale,view,up=(0,1,0),target=(0,0,0)):
    view=norm(np.array(view,float)); right=norm(np.cross(np.array(up,float),view)); up=norm(np.cross(view,right))
    transform=np.stack([right,up,view],axis=1)
    records=[]
    colors={'095':np.array([100,113,129]),'096':np.array([115,128,145]),'097':np.array([185,198,213])}
    for k in keys:
        m=meshes[k]; p=(m[:,:,:3]-np.array(target))@transform
        n=m[:,:,3:6].mean(axis=1); n/=np.maximum(np.linalg.norm(n,axis=1)[:,None],1e-10)
        light=norm(np.array([.72,.58,-.55])); diffuse=np.maximum(0,n@light)
        facing=np.maximum(0,n@view); h=norm(view+light); spec=np.maximum(0,n@h)**28
        shade=.39+.64*diffuse+.17*(1-facing)
        rgb=np.clip(colors[k][None,:]*shade[:,None]+spec[:,None]*72,0,255).astype(int)
        xy=np.stack([center[0]+p[:,:,0]*scale,center[1]-p[:,:,1]*scale],axis=-1)*S
        for i in range(len(m)):
            if n[i]@view>-.035: records.append((float(p[i,:,2].mean()),xy[i],tuple(rgb[i])))
    records.sort(key=lambda a:a[0])
    for _,p,c in records: d.polygon([tuple(q) for q in p],fill=c)
text(36,25,'097 / R5',34,b=True);text(36,70,'Front wheel spoke | local candidate, one spoke only',21)
text(36,101,'Actual 095 and 096 approved meshes shown as read-only context; no complete wheel or selected spoke count.',14,fill=(159,178,198))
line(36,135,1404,135)
render(('095','096','097'),(390,465),1010,(.89,.28,.37))
render(('097',),(1080,385),2450,(.85,.28,.45),target=(.045,.18,.028))
text(50,751,'A  /  host contact context',20,b=True)
text(50,783,'095 lip R276 mm  •  096 hub R90 mm  •  097 single curved spoke',13)
text(785,751,'B  /  isolated spoke',20,b=True)
text(785,783,'4,896 triangles per side  •  smooth face normals  •  closed endcaps',13)
line(36,824,1404,824)
text(36,839,'Software mesh visualization  /  shape study, not photometric material calibration or mechanical fit.',13,fill=(159,178,198))
im.resize((1440,880),Image.Resampling.LANCZOS).save(root/'097-r5-render.png',optimize=True)

