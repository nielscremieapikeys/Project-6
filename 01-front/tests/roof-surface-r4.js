// Optional read-only cross-PR check: use the reviewed 044 and its exact 043 dependency.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import * as hood from '../parts/002.js';
const p=resolve(process.argv[2]||'03-roof-and-glass/parts/044-r4.mjs');
const blob=bytes=>createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
const pins=[[p,'81ed42535e96be58665b22d750ce294ae757dadf'],[join(dirname(p),'043-study-r2.mjs'),'fc583a035254fa119f18e1f7b203d2903d312fd8'],[new URL('../parts/002.js',import.meta.url),'9785e9adfc301ba801b337052e106eebf75518c5'],[new URL('../parts/001.js',import.meta.url),'b03c9c17b9ecf543419674459a5bdc4c05e3335b']];
for(const [file,sha] of pins)assert.equal(blob(readFileSync(file)),sha);
const glass=await import(pathToFileURL(p));
const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const key=p=>Array.from(Float32Array.from(p)).join(',');
const positions=g=>{const s=new Set();for(let i=0;i<g.length;i+=7)s.add(key(g.subarray(i,i+3)));return s;};
const hg=hood.geometry(),hs=positions(hg),hash=g=>createHash('sha256').update(Buffer.from(g.buffer)).digest('hex');
const results={roofHead:'cb839cc1feb996cf746cb0bda6f58342464413a9',hoodHash:hash(hg),samples:1001,variants:{}};
for(const v of ['A','B']){let min=Infinity,max=0;for(let i=0;i<=1000;i++){const t=i/1000,d=dist(hood.surface(1,t),glass.surface(0,t,v));min=Math.min(min,d);max=Math.max(max,d);}
 const gg=glass.geometry(v),gs=positions(gg);assert.ok(gg.every(Number.isFinite));assert.equal(gg.length/21,40960);
 let hoodEdgePresent=0,glassEdgePresent=0,sharedHoodStations=0;
 for(let i=0;i<=40;i++){const k=key(hood.surface(1,i/40));assert.ok(hs.has(k));hoodEdgePresent++;if(gs.has(k))sharedHoodStations++;}
 for(let i=0;i<=320;i++){assert.ok(gs.has(key(glass.surface(0,i/320,v))));glassEdgePresent++;}
 if(v==='A'){assert.ok(max<=1e-9);assert.equal(sharedHoodStations,41);}else{assert.ok(Math.abs(min-Math.hypot(.025,.1))<1e-12);assert.ok(max-min<1e-12);assert.equal(sharedHoodStations,0);}
 results.variants[v]={minGapM:min,maxGapM:max,hoodEdgePresent,glassEdgePresent,sharedHoodStations,glassTriangles:gg.length/21,glassHash:hash(gg)};
}
assert.equal(hash(hood.geometry()),results.hoodHash);
console.log(JSON.stringify(results,null,2));
