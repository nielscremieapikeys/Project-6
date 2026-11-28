# Isolated native GLES study; not browser WebGL or hardware performance evidence.
import hashlib
from pathlib import Path
helper=Path(__file__).with_name('128-r3-gles.py').read_bytes()
assert hashlib.sha1(f'blob {len(helper)}\0'.encode()+helper).hexdigest()=='ab8f2e917b72c13ce17a14eb20c24e50184bb16f'
prefix=helper.decode().split('report=[];images={}',1)[0]
prefix=prefix.replace("root/'inputs.json'","root/'r4-inputs.json'").replace("['fragmentShader','candidate']","['fragmentShader','candidate','black']").replace("int(candidate and lookup[k]['route']=='candidate' and mode is None)","int(candidate) if lookup[k]['route']=='candidate' and mode is None else 0")
exec(compile(prefix,str(Path(__file__).with_name('128-r3-gles.py')),'exec'))
from PIL import ImageFont
font=ImageFont.load_default(size=20);report=[];images={};regressions=0
# R3 reference is generated independently from the unchanged scripts in this same fixture.
ref=json.loads((root/'r3-results.json').read_text())
for group,ids in [('active',active),('review-study',study)]:
 for view,cam in views.items():
  for light in [0,1]:
   a,s,b=[render(ids,light,cam,i) for i in [0,1,2]]
   silver=compare(a,s,True);old=next(x for x in ref['comparisons'] if (x['group'],x['view'],x['light'])==(group,view,light));assert all(old[k]==v for k,v in silver.items()),'128 metrics regression';regressions+=1
   black=compare(a,b,True);both=compare(s,b,True);assert black['meanLumaCandidate']<silver['meanLumaCandidate'];report.append({'group':group,'view':view,'light':light,'blackVsLegacy':black,'blackVs128':both});images[group,view,light]=(a,s,b)
for light in [0,1]:
 a=render(['095'],light,wheel,0)
 for i in [1,2]:report.append({'group':'rim-fallback','light':light,'material':i,**compare(a,render(['095'],light,wheel,i),False)})
for mode in ['wire','clay']:
 a=render(active,0,views['oblique'],0,mode)
 for i in [1,2]:report.append({'group':mode+'-fallback','material':i,**compare(a,render(active,0,views['oblique'],i,mode),False)})
for group in ['active','review-study']:
 canvas=Image.new('RGB',(3*W+32,6*(H+38)+60),'#181b20');label=ImageDraw.Draw(canvas);label.text((12,12),group+' | GLES | Legacy / 128 silver / 129 black candidate',font=font,fill='white')
 for j,(view,light) in enumerate((v,l) for v in views for l in [0,1]):
  y=60+j*(H+38);label.text((12,y-29),view+' / '+('outdoor' if light else 'studio'),font=font,fill='#ddd')
  for i,a in enumerate(images[group,view,light]):canvas.paste(Image.fromarray(a[:,:,:3]),(8+i*(W+8),y))
 canvas.save(root/('129-'+group+'.png'))
result={'renderer':G('GetString',C.c_char_p,[U],0x1F01).decode(),'version':G('GetString',C.c_char_p,[U],0x1F02).decode(),'resolution':[W,H],'nodeChecks128':d['checks'],'nodeChecks129':d['blackChecks'],'silverMetricRegressions':regressions,'comparisons':report};(root/'r4-results.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({'regressions':regressions,'rows':len(report),'renderer':result['renderer']}))
