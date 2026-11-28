from PIL import Image,ImageDraw,ImageFont
import numpy as np, pathlib,sys,hashlib
root=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.')
W,H=1200,850
im=Image.new('RGB',(W,H),(243,246,249));d=ImageDraw.Draw(im)
try:
    title=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',28)
    label=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',19)
    small=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15)
except OSError: title=label=small=ImageFont.load_default()
d.text((34,24),'PROJECT-6  /  R5  GEOMETRY REVIEW',font=title,fill=(24,39,55))
d.text((36,66),'Pinned native meshes | 029 door skin and 045 left A-pillar | independent views; no selection',font=small,fill=(70,88,106))
for idx,(name,subtitle) in enumerate([('029-A','Open door skin / A'),('029-B','Open door skin / B'),('045-A','Left A-pillar / A'),('045-B','Left A-pillar / B')]):
    x=30+(idx%2)*585;y=110+(idx//2)*340
    d.rounded_rectangle((x,y,x+555,y+320),radius=12,fill=(253,254,255),outline=(210,220,228),width=1)
    raw=(root/(name+'.bin')).read_bytes();a=np.frombuffer(raw,dtype='<f4').reshape(-1,3,7)
    p=a[:,:,:3].astype('float64');n=a[:,:,3:6].mean(axis=1).astype('float64')
    cam=np.array([-1.2,.65,-.8]);cam/=np.linalg.norm(cam);up=np.array([0.,1.,0.]);right=np.cross(up,cam);right/=np.linalg.norm(right);vertical=np.cross(cam,right)
    v=np.stack([p@right,-p@vertical,p@cam],axis=-1);q=v[:,:,:2];lo=q.min(axis=(0,1));hi=q.max(axis=(0,1));sc=min(480/max(hi[0]-lo[0],1e-6),225/max(hi[1]-lo[1],1e-6));q=(q-(lo+hi)/2)*sc+np.array([x+277,y+170])
    light=np.array([-.5,.85,-.2]);light/=np.linalg.norm(light);lum=np.clip(n@light,-.6,1);base=np.array([115.,154.,184.]) if name.startswith('029') else np.array([149.,169.,190.]);colors=np.clip(base[None,:]*(.80+.38*lum[:,None])+24,0,255).astype('uint8')
    for j in np.argsort(v[:,:,2].mean(axis=1)):d.polygon([tuple(t) for t in q[j]],fill=tuple(int(t) for t in colors[j]))
    d.text((x+18,y+15),subtitle,font=label,fill=(24,39,55));d.text((x+18,y+293),f'{len(a):,} triangles | raw {hashlib.sha256(raw).hexdigest()[:12]}',font=small,fill=(70,88,106))
d.text((36,803),'CPU orthographic projection of source triangles; not photorealistic or production-ready.',font=small,fill=(70,88,106))
im.save(root/'r5-geometry-review.png',optimize=True)
