// node 09-assembly/tests/exterior-r4.test.mjs <snapshot-root>
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {inspectExterior} from '../parts/exterior-review-r4.js';
const root=process.argv[2];if(!root)throw Error('snapshot root required');const pin=JSON.parse(readFileSync(new URL('./exterior-r4-evidence.json',import.meta.url),'utf8'));const digest=x=>createHash('sha256').update(x).digest('hex');for(const [p,v] of Object.entries(pin.sources))if(digest(readFileSync(resolve(root,pin.front,p)))!==v.sha256)throw Error('source hash '+p);const mods={};for(const id of Object.keys(pin.measurements.meshes))mods[id]=await import(pathToFileURL(resolve(root,pin.front,'01-front/parts/'+id+'.js')).href);const result=inspectExterior(mods,pin.expectedGeometry,digest);for(const n of result.checks)console.log('PASS '+n);console.log(JSON.stringify(result.report,null,2));
