import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {geometry as hood} from '../parts/002.js';
import * as E from '../parts/arch-envelope-r4.js';
const p=resolve(process.argv[2]||'05-wheels/parts/095.js'),bytes=readFileSync(p),blob=createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');assert.equal(blob,'92ef1883562fcfbb90cadf9f9dea20f81b271392');const W=await import(pathToFileURL(p)),g=hood(),results={pin:'3237d31e56ab947e9d306ea9d70cea62ad7a9955',blob,proxy:'solid cylinder, not tire geometry',sides:{}};
for(const side of ['left','right']){const rim=W.geometry({side,space:'vehicle'}),q0=E.state(W.frame,side,0,0);assert.deepEqual(q0.center,W.part.pivots[side]);for(let i=0;i<rim.length;i+=7){const p=E.toLocal(Array.from(rim.subarray(i,i+3)),q0);assert.ok(Math.abs(p[0])<=q0.half+2e-7&&Math.hypot(p[1],p[2])<=q0.radius+2e-7);}const states=E.hypothesis.steerDeg.flatMap(deg=>E.hypothesis.heaveM.map(heave=>({deg,heave,...E.probe(g,E.state(W.frame,side,deg,heave))})));const r=states.find(x=>x.deg===(side==='left'?-30:30)&&x.heave===.05);assert.equal(r.insideVertexOccurrences,42);assert.equal(r.possibleTriangles,side==='left'?27:28);results.sides[side]={rimTriangles:rim.length/21,rimHash:createHash('sha256').update(Buffer.from(rim.buffer)).digest('hex'),bounds:E.bounds(W.frame,side),paddedBounds:E.bounds(W.frame,side,E.hypothesis.paddingM),states};}
console.log(JSON.stringify(results,null,2));
