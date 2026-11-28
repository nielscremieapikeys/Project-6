import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {run140,runClear} from './140-r4-core.mjs';
const pins=[
  {
    "path": "08-animations/parts/139.mjs",
    "ref": "0da653db7a63cc5ea460b3d0e40016699e2a56b6",
    "blob": "7c6447fe1fec885aae260977b2a3f449d59cf84c"
  },
  {
    "path": "01-front/parts/001.js",
    "ref": "991b06ebe39546166e5e10a76c296e9538bf9941",
    "blob": "b03c9c17b9ecf543419674459a5bdc4c05e3335b"
  },
  {
    "path": "01-front/parts/002.js",
    "ref": "991b06ebe39546166e5e10a76c296e9538bf9941",
    "blob": "9785e9adfc301ba801b337052e106eebf75518c5"
  },
  {
    "path": "05-wheels/parts/095.js",
    "ref": "3237d31e56ab947e9d306ea9d70cea62ad7a9955",
    "blob": "92ef1883562fcfbb90cadf9f9dea20f81b271392"
  },
  {
    "path": "04-rear-and-spoiler/parts/057-r2.js",
    "ref": "85fac01c8d3984da2cb7081d79c8901047a75c07",
    "blob": "328158654d4f4f4e529e3b5e5afc069dc277cf71"
  },
  {
    "path": "04-rear-and-spoiler/parts/057-r3-tessellation.js",
    "ref": "85fac01c8d3984da2cb7081d79c8901047a75c07",
    "blob": "feea6172d018d2e18aed8bd15727a4e45461edbc"
  },
  {
    "path": "05-wheels/parts/095-interface-r3.json",
    "ref": "3237d31e56ab947e9d306ea9d70cea62ad7a9955",
    "blob": "37c6a709ecc731030d7a1ae01d4af62850b28d4b"
  },
  {
    "path": "shared/INTERFACE_PROPOSALS_R3.json",
    "ref": "aa4ea804591690a0f5ea6941f809ddb605c409ca",
    "blob": "c1e3293198d8d7307596e87ffe01d0eaffd2df1c"
  }
];
const root=fileURLToPath(new URL('../../',import.meta.url)),tmp=mkdtempSync(resolve(tmpdir(),'140-r4-'));
try{
 writeFileSync(resolve(tmp,'package.json'),'{"type":"module"}');
 for(const p of pins){const raw=process.argv[2]?readFileSync(resolve(process.argv[2],p.path)):execFileSync('git',['show',p.ref+':'+p.path],{cwd:root});const sha=createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex');if(sha!==p.blob)throw Error('pin mismatch '+p.path);const dest=resolve(tmp,p.path);mkdirSync(dirname(dest),{recursive:true});writeFileSync(dest,raw);}
 // Test 140 against the pinned copy of approved 139, not a later working-tree revision.
 writeFileSync(resolve(tmp,'08-animations/parts/140.mjs'),readFileSync(new URL('../parts/140.mjs',import.meta.url)));
 const load=i=>import(pathToFileURL(resolve(tmp,pins[i].path)).href),json=i=>JSON.parse(readFileSync(resolve(tmp,pins[i].path),'utf8'));
 const A=await load(0),R=await import(pathToFileURL(resolve(tmp,'08-animations/parts/140.mjs')).href),H=await load(2),W=await load(3),B=await load(4),C=await load(5),WM=json(6),S=json(7);
 const result={unit:run140(R,A),clearance:runClear(A,R,H,W,B,C,WM,S)};
 console.log(JSON.stringify(result,null,2));if([...result.unit.tests,...result.clearance.tests].some(x=>x.status==='FAIL'))process.exitCode=1;
}finally{rmSync(tmp,{recursive:true,force:true});}
