import json,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
results=[]
with sync_playwright() as p:
 for angle in ['swiftshader','swiftshader-webgl']:
  with p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle='+angle,'--enable-unsafe-swiftshader']) as b:
   page=b.new_page();r=page.evaluate('''()=>{const c=document.createElement('canvas'),g=c.getContext('webgl');return {webgl:g?g.getParameter(g.VERSION):null}}''');results.append({'angle':angle,'chromium':b.version,**r})
(Path(sys.argv[1])/'browser.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))
