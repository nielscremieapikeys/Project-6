import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {runR3} from './139-r3-clearance-core.mjs';
const pins=[
  {
    "path": "08-animations/parts/139.mjs",
    "ref": "1e24c403cae94239d6567f372b40d88e8f84d834",
    "blob": "7c6447fe1fec885aae260977b2a3f449d59cf84c"
  },
  {
    "path": "05-wheels/parts/095.js",
    "ref": "fe016753fdedd7a8a1da264e36050325280cf6bd",
    "blob": "92ef1883562fcfbb90cadf9f9dea20f81b271392"
  },
  {
    "path": "02-side-and-doors/parts/027-r21.js",
    "ref": "830f3043eba0837571bb98a3441d3dbe08eb7f1d",
    "blob": "d4ba3c80f693295a901a0432cbdd88b1327fb725"
  },
  {
    "path": "02-side-and-doors/parts/027-candidate.js",
    "ref": "830f3043eba0837571bb98a3441d3dbe08eb7f1d",
    "blob": "6b6fd4b97521603c518066549df7a38ef6a81a18"
  },
  {
    "path": "01-front/parts/001.js",
    "ref": "e432fcce3ea7633d3fb44773670ce21a5a65ac0f",
    "blob": "b03c9c17b9ecf543419674459a5bdc4c05e3335b"
  },
  {
    "path": "01-front/parts/002.js",
    "ref": "e432fcce3ea7633d3fb44773670ce21a5a65ac0f",
    "blob": "9785e9adfc301ba801b337052e106eebf75518c5"
  },
  {
    "path": "01-front/parts/003.js",
    "ref": "e432fcce3ea7633d3fb44773670ce21a5a65ac0f",
    "blob": "6076a5bd53524b96e774fcdabb5d8973b69a95b9"
  },
  {
    "path": "01-front/parts/003-variants.js",
    "ref": "e432fcce3ea7633d3fb44773670ce21a5a65ac0f",
    "blob": "f7bb4145fb289cb3bc38294e70a82be27805d4c0"
  },
  {
    "path": "01-front/parts/003-approved.js",
    "ref": "e432fcce3ea7633d3fb44773670ce21a5a65ac0f",
    "blob": "7d0e3698d659bf4d5f93294be37071b2fba11111"
  },
  {
    "path": "01-front/parts/005.js",
    "ref": "e432fcce3ea7633d3fb44773670ce21a5a65ac0f",
    "blob": "2dd100e7bf7062b5a2ba9a74453631b45a1c6bab"
  },
  {
    "path": "01-front/parts/corner-revision.js",
    "ref": "e432fcce3ea7633d3fb44773670ce21a5a65ac0f",
    "blob": "0d5c667af2ddcaca0d50d6b0e5862501c88b90b2"
  },
  {
    "path": "01-front/parts/005-r2.js",
    "ref": "e432fcce3ea7633d3fb44773670ce21a5a65ac0f",
    "blob": "7f3b13f9c8bde77e4ab65c312d58aa81c1e2f0de"
  },
  {
    "path": "01-front/parts/mirror.js",
    "ref": "e432fcce3ea7633d3fb44773670ce21a5a65ac0f",
    "blob": "88e3562d0dae9b9d45ccb56f0f7a8e9b84ac55b9"
  },
  {
    "path": "01-front/parts/006.js",
    "ref": "e432fcce3ea7633d3fb44773670ce21a5a65ac0f",
    "blob": "94fcc6b151b844b32f962552b013eeb76775caee"
  }
];
const root=fileURLToPath(new URL('../../',import.meta.url));
// Optional argv[2] is a read-only snapshot root containing exact source files. Otherwise fetch Git objects beforehand.
const tmp=mkdtempSync(resolve(tmpdir(),'139-r3-'));
try {
writeFileSync(resolve(tmp,'package.json'),'{"type":"module"}');
for(const p of pins){const bytes=process.argv[2]?readFileSync(resolve(process.argv[2],p.path)):execFileSync('git',['show',p.ref+':'+p.path],{cwd:root});const blob=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');if(blob!==p.blob)throw Error('Pinned blob mismatch '+p.path);const out=resolve(tmp,p.path);mkdirSync(dirname(out),{recursive:true});writeFileSync(out,bytes);}
const load=p=>import(pathToFileURL(resolve(tmp,p)).href);
const A=await load(pins[0].path),W=await load(pins[1].path),S=await load(pins[2].path),S1=await load(pins[3].path),F=await load('01-front/parts/005-r2.js'),FR=await load('01-front/parts/006.js'),H=await load('01-front/parts/002.js');
const body=[{label:'005-r2',side:'left',mesh:F.geometry()},{label:'006',side:'right',mesh:FR.geometry()},{label:'002',side:'both',mesh:H.geometry()},...['A','B'].flatMap(v=>[{label:'027-r21-'+v,side:'left',mesh:S.geometry(v)},{label:'027-r1-'+v,side:'left',mesh:S1.geometry(v)}])];
const report=runR3(A,W,body);console.log(JSON.stringify(report,null,2));if(report.rows.some(r=>r.status==='FAIL'))process.exitCode=1;
}finally{rmSync(tmp,{recursive:true,force:true});}
