// Optional cross-PR test. Run with path to read-only source from PR #17 reviewed head a6340d8.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {surface} from '../parts/002.js';
const p=resolve(process.argv[2]||'03-roof-and-glass/parts/043-study-r2.mjs'),bytes=readFileSync(p);
const blob=createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');assert.equal(blob,'fc583a035254fa119f18e1f7b203d2903d312fd8');
const roof=await import(pathToFileURL(p));const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));let a=0,bmin=Infinity,bmax=0;
for(let i=0;i<=1000;i++){const t=i/1000,q=surface(1,t);a=Math.max(a,dist(q,roof.lower('A',t)));const b=dist(q,roof.lower('B',t));bmin=Math.min(bmin,b);bmax=Math.max(bmax,b);}
assert.ok(a<=1e-9);assert.ok(Math.abs(bmin-Math.hypot(.025,.1))<1e-12);assert.ok(bmax-bmin<1e-12);
console.log(JSON.stringify({pin:'a6340d856e7b30f5823a80852fa952b7a5b90c82',blob,samples:1001,AmaxM:a,BminM:bmin,BmaxM:bmax,debugRibbonTriangles:['A','B'].map(v=>roof.geometry(v).length/21),note:'A datum matches; B cowl offset is intentional study, no physical glass shell'},null,2));
