# Native software GLES; use the verified R2 EGL helper prefix, not its R2 runner.
import hashlib
from pathlib import Path
helper=Path(__file__).with_name('128-gles-r2.py').read_bytes()
assert hashlib.sha1(f'blob {len(helper)}\0'.encode()+helper).hexdigest()=='2f3965d0a29bfb07c48e946de36b455ffa1c7884'
prefix=helper.decode().split('root=Path(sys.argv[1]);d=json.loads',1)[0]
assert 'W,H=160,112' in prefix and '0x3025,24,0x3038' in prefix
exec(compile(prefix.replace('W,H=160,112','W,H=640,400').replace('0x3025,24,0x3038','0x3021,8,0x3025,24,0x3038'),str(Path(__file__).with_name('128-gles-r2.py')),'exec'))
import numpy as np
root=Path(sys.argv[1]);d=json.loads((root/'inputs.json').read_text());p=[prog(d['vertexShader'],d[k]) for k in ['fragmentShader','candidate']];lookup={m['id']:m for m in d['meshes']};data={k:(root/(k+'.bin')).read_bytes() for k in lookup}
for k,b in data.items():assert hashlib.sha256(b).hexdigest()==lookup[k]['sha256']
def norm(a):return a/np.linalg.norm(a)
def matrix(c,direction,s):
 z=norm(np.array(direction,dtype=float));x=norm(np.cross([0,1,0],z));y=np.cross(z,x);c=np.array(c);rows=[[*x/s,-np.dot(x,c)/s],[*y/s*W/H,-np.dot(y,c)/s*W/H],[*(-z/4),np.dot(z,c)/4],[0,0,0,1]];return np.array(rows).T.flatten().tolist(),(c+z*4).tolist()
def render(ids,light,camera,candidate,mode=None):
 c,direction,s=camera;vp,eye=matrix(c,direction,s);G('Enable',None,[U],0x0B71);G('ClearColor',None,[F,F,F,F],.08,.10,.13,0);G('Clear',None,[U],0x4100|0x0100)
 for k in ids:
  q=p[int(candidate and lookup[k]['route']=='candidate' and mode is None)];setup(q,light,eye);f(q,'wire',int(mode=='wire'));f(q,'clay',int(mode=='clay'));mat(q,'vp',vp,4);mat(q,'rotation',[1,0,0,0,1,0,0,0,1],3);v3(q,'pivot',[0,0,0]);v3(q,'translation',[0,0,0]);upload(data[k]);draw(len(data[k])//28,[attr(q,'p',3,28,0),attr(q,'n',3,28,12),attr(q,'tone',1,28,24)])
 return np.frombuffer(pixels(0,0,W,H),dtype=np.uint8).reshape(H,W,4)[::-1].copy()
def compare(a,b,expected):
 mask=a[:,:,3]==255;assert np.array_equal(a[:,:,3],b[:,:,3]);assert mask.sum()>100
 x=a[mask,:3].astype(float);y=b[mask,:3].astype(float);delta=y-x;changed=int(np.any(delta!=0,axis=1).sum());assert (changed>0 if expected else changed==0)
 l=np.array([.2126,.7152,.0722]);return {'covered':int(mask.sum()),'changed':changed,'meanAbsRGB':round(float(np.abs(delta).mean()),4),'meanLumaLegacy':round(float((x@l).mean()),4),'meanLumaCandidate':round(float((y@l).mean()),4),'maxChannelDelta':int(np.abs(delta).max()),'nearWhiteLegacy':int(np.any(x>=254,axis=1).sum()),'nearWhiteCandidate':int(np.any(y>=254,axis=1).sum())}
active=['001','002','003','004','005'];study=['001','002','003','004-r2','005','006'];c=[0,.48,-1.85];views={'oblique':(c,[-.75,.85,-1],1.18),'top':(c,[0,1,-.12],1.12),'grazing':(c,[.28,.16,-1],1.14)};wheel=([-.91,.359,-1.411],[-1,.3,-.3],.52)
report=[];images={}
for group,ids in [('active',active),('review-study',study)]:
 for view,cam in views.items():
  for light in [0,1]:
   a=render(ids,light,cam,False);b=render(ids,light,cam,True);metrics=compare(a,b,True);report.append({'group':group,'view':view,'light':light,**metrics});images[group,view,light]=(a,b)
for light in [0,1]:
 a=render(['095'],light,wheel,False);b=render(['095'],light,wheel,True);report.append({'group':'rim-fallback','view':'oblique','light':light,**compare(a,b,False)})
for mode in ['wire','clay']:
 a=render(active,0,views['oblique'],False,mode);b=render(active,0,views['oblique'],True,mode);report.append({'group':mode+'-fallback','view':'oblique','light':0,**compare(a,b,False)})
# Contact sheet: 12 comparisons, full 640x400 panels. Never describes candidate study as active.
from PIL import ImageFont
font=ImageFont.load_default(size=20);canvas=Image.new('RGB',(2*W+24,6*(H+38)+60),'#181b20');label=ImageDraw.Draw(canvas)
for group in ['active','review-study']:
 label.rectangle((0,0,canvas.width,canvas.height),fill='#181b20');label.text((12,12),group+' | native GLES | legacy left / candidate right',font=font,fill='white')
 for j,(view,light) in enumerate((v,l) for v in views for l in [0,1]):
  y=60+j*(H+38);label.text((12,y-29),view+' / '+('outdoor' if light else 'studio'),font=font,fill='#ddd')
  for i,a in enumerate(images[group,view,light]):canvas.paste(Image.fromarray(a[:,:,:3]),(8+i*(W+8),y))
 canvas.save(root/(group+'.png'))
result={'renderer':G('GetString',C.c_char_p,[U],0x1F01).decode(),'version':G('GetString',C.c_char_p,[U],0x1F02).decode(),'resolution':[W,H],'camera':views,'wheelCamera':wheel,'nodeChecks':d['checks'],'sourceCount':d['sourceCount'],'meshes':d['meshes'],'seams':d['seams'],'comparisons':report,'limitations':'Exact baseline + isolated R2 test shader; not production WebGL, photo calibration or hardware performance; no full shell collision claim.'};(root/'r3-results.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({k:result[k] for k in ['renderer','version','nodeChecks','sourceCount','comparisons']},indent=2))
