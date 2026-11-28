# Explicit browser capability probe. Null contexts are a blocker, not a passing shader test.
import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 for angle in ['swiftshader','swiftshader-webgl']:
  with p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle='+angle,'--enable-unsafe-swiftshader']) as b:
   page=b.new_page();result=page.evaluate("""()=>{const c=document.createElement('canvas');const gl=c.getContext('webgl',{preserveDrawingBuffer:true});return gl?{version:gl.getParameter(gl.VERSION),renderer:gl.getParameter(gl.RENDERER)}:null}""");print(json.dumps({'angle':angle,'webgl':result}))
