import assert from 'node:assert/strict';
import * as rear from '../parts/057-r2.js';
import * as tech from '../parts/057-r3-tessellation.js';
import * as fender from '../parts/059-r5.js';
// Per longitudinal cell, the plane x=X_outer(z) separates the two ruled triangulations.
// A strict interior overlap across that plane is excluded when all non-edge vertices have strict signed separation.
const results={};
for(const f of fender.part.families){const us=rear.gridU(f);for(const a of fender.part.archHypotheses){const rows={};for(const [name,sm,M] of [['reviewed-source',rear,32],['r3-technical',tech,f==='sharedR2'?12:8]]){let minRear=Infinity,minFender=Infinity,edgeExact=true;const rm=sm.geometry(f),fm=fender.geometry(f,a);for(let k=0;k<us.length-1;k++){const p=rear.surface(us[k],0,f).map(Math.fround),q=rear.surface(us[k+1],0,f).map(Math.fround),plane=v=>p[0]+(q[0]-p[0])*(v[2]-p[2])/(q[2]-p[2]);for(const [mesh,n,sign] of [[rm,M,1],[fm,24,-1]])for(let i=k*n*42;i<(k+1)*n*42;i+=7){const v=Array.from(mesh.slice(i,i+3)),s=sign*(v[0]-plane(v));assert.ok(s>=-1e-12,'opposite half-space');if(s>1e-12){if(sign>0)minRear=Math.min(minRear,s);else minFender=Math.min(minFender,s)}else{edgeExact&&=v[0]===p[0]&&v[2]===p[2]||v[0]===q[0]&&v[2]===q[2]}}}assert.ok(edgeExact&&minRear>0&&minFender>0);rows[name]={cells:125,minimumPositiveRearXSeparationM:minRear,minimumPositiveFenderXSeparationM:minFender,edgeExact,scope:'same-z cell open exterior skins only; no solid or wall clearance claim'};}results[f+'/'+a]=rows;}}
console.log(JSON.stringify({runtime:process.version,results},null,2));
