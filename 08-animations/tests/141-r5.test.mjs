import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {run} from './141-r5-core.mjs';
const pins=[
  {
    "path": "08-animations/parts/139.mjs",
    "ref": "eb0c12dabbdf090028be87822c25fd74ad2c95f5",
    "blob": "7c6447fe1fec885aae260977b2a3f449d59cf84c"
  },
  {
    "path": "05-wheels/parts/095.js",
    "ref": "8ede406e4649a6d9e3aefe27e3cf7f7bf948dfd3",
    "blob": "92ef1883562fcfbb90cadf9f9dea20f81b271392"
  },
  {
    "path": "05-wheels/parts/096-r4.js",
    "ref": "8ede406e4649a6d9e3aefe27e3cf7f7bf948dfd3",
    "blob": "ceb89fa5ea5ab6e00ccdbc0f4ec4fd47fa371cd4"
  },
  {
    "path": "01-front/parts/001.js",
    "ref": "46e0e1f5daf5e2ec07632f15e60e90468e2f36dd",
    "blob": "b03c9c17b9ecf543419674459a5bdc4c05e3335b"
  },
  {
    "path": "01-front/parts/002.js",
    "ref": "46e0e1f5daf5e2ec07632f15e60e90468e2f36dd",
    "blob": "9785e9adfc301ba801b337052e106eebf75518c5"
  },
  {
    "path": "01-front/parts/arch-envelope-r4.js",
    "ref": "46e0e1f5daf5e2ec07632f15e60e90468e2f36dd",
    "blob": "e4515ff0236c6afcc147546fe411c2b8eade73d7"
  }
];
const root=fileURLToPath(new URL('../../',import.meta.url)),tmp=mkdtempSync(resolve(tmpdir(),'141-r5-'));
const hash=b=>createHash('sha256').update(b).digest('hex');
try{
 writeFileSync(resolve(tmp,'package.json'),'{"type":"module"}');
 for(const p of pins){const raw=process.argv[2]?readFileSync(resolve(process.argv[2],p.path)):execFileSync('git',['show',p.ref+':'+p.path],{cwd:root});if(createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex')!==p.blob)throw Error('pin mismatch '+p.path);p.sha256=hash(raw);const out=resolve(tmp,p.path);mkdirSync(dirname(out),{recursive:true});writeFileSync(out,raw)}
 const src=readFileSync(new URL('../parts/141.mjs',import.meta.url));writeFileSync(resolve(tmp,'08-animations/parts/141.mjs'),src);
 const load=p=>import(pathToFileURL(resolve(tmp,p)).href),[A,W,H,N,F,Arch]=await Promise.all(pins.map(p=>load(p.path))),T=await load('08-animations/parts/141.mjs');
 const out={runtime:process.version,v8:process.versions.v8,source141SHA256:hash(src),pins,...run(T,A,W,H,F,Arch,hash)};console.log(JSON.stringify(out,null,2));if(out.rows.some(r=>r.status==='FAIL'))process.exitCode=1;
}finally{rmSync(tmp,{recursive:true,force:true})}
