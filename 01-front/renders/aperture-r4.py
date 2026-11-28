"""Actual mesh CPU review, with guide ribbon rendered in amber (not a lamp)."""
import sys,runpy,tempfile,json
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageFont
root,out,photo=map(Path,sys.argv[1:4]);base=Path(__file__).with_name('review-r2-cpu.py')
# Reuse the existing rasterizer and shader; R2's initial sheet is temporary.
with tempfile.TemporaryDirectory() as t:
    old=sys.argv;sys.argv=[str(base),str(root),str(Path(t)/'r2.png'),str(photo)];r=runpy.run_path(str(base));sys.argv=old
W,H=550,300;ids=['001','002','003-r3','004-r2','005-r2','006'];g=np.concatenate([r['meshes'][i] for i in ids]).astype(np.float64);mat=r['data']['material']
font=ImageFont.truetype('DejaVuSans.ttf',19);small=ImageFont.truetype('DejaVuSans.ttf',14)
def render(variant,cam):
    v=r['unit'](np.array(cam));right=r['unit'](np.cross(v,[0,1,0]));up=np.cross(right,v)
    def project(g):
        p=g[:,:,:3]-[0,.47,-1.87];xy=np.stack([p@right,p@up],axis=-1);xy[:,:,0]=W/2+xy[:,:,0]*W/2.2;xy[:,:,1]=H/2-xy[:,:,1]*W/2.2;return r['raster'](xy,p@v,g[:,:,3:6],g[:,:,6],W,H)
    dep,n,t=project(g);mask=dep>-1e19;rgb=np.full((H,W,3),[17,21,27],dtype=np.uint8);N=r['unit'](n[mask]);N=np.where(r['dot'](N,v)<0,-N,N);rgb[mask]=np.round(255*r['shade'](N,v,t[mask,None],mat)).astype('uint8')
    guide=np.fromfile(root/('007-'+variant+'.bin'),dtype='<f4').reshape(-1,3,7).astype(np.float64);d,_,_=project(guide);visible=(d>-1e19)&(d>=dep-.0002);rgb[visible]=[255,174,64];return Image.fromarray(rgb),int(visible.sum())
canvas=Image.new('RGB',(1140,1025),(20,27,36));d=ImageDraw.Draw(canvas);d.text((18,14),'007 | Left headlamp aperture — R4',font=font,fill='white');d.text((18,43),'Actual front meshes • two independent contour options • amber = guide only',font=small,fill='#bfccd9')
metrics={}
for j,variant in enumerate(['A','B']):
    for i,(name,cam) in enumerate([('Front',[0,.16,-1]),('Three-quarter',[-.55,.65,-1])]):
        x=12+j*566;y=78+i*334;d.text((x,y),variant+' / '+name,font=font,fill='white');im,pixels=render(variant,cam);canvas.paste(im,(x,y+27));metrics[variant+'/'+name]=pixels
ref=Image.open(photo).convert('RGB');canvas.paste(ref,(18,760));d.text((18,735),'Original front image (uncalibrated)',font=small,fill='white');d.text((320,782),'No hole has been cut into the approved panels.',font=font,fill='#ffd18b');d.text((320,817),'No final aperture width, depth, lamp, or material selected.',font=small,fill='#c6d2dc');d.text((320,845),'CPU GGX studio preview, not production WebGL.',font=small,fill='#c6d2dc');canvas.save(out);print(json.dumps(metrics))
