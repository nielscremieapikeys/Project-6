import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {geometry,components,part} from '../parts/114-r4.js';
const digest=b=>createHash('sha256').update(b).digest('hex');
const canonical=g=>{const b=Buffer.alloc(g.length*4);for(let i=0;i<g.length;i++)b.writeInt32LE(Math.round(g[i]*1e6),i*4);return digest(b);};
let checks=0;const eq=(a,b)=>{assert.equal(a,b);checks++;};const ok=x=>{assert(x);checks++;};
eq(digest(readFileSync(new URL('../parts/114-r4.js',import.meta.url))),'f42685ba6bf0cb75f3c0070937e44ba5ff31ded15fe8d51bdfcc4fcb5ba48ebf');
eq(part.vehiclePlacement,null);eq(part.seatRails,null);eq(part.activatable,false);
const expected={cushion:'62511d550eeccd6896d52afc97fc711ca3d05771aa7da85faa6db23fc6c1cb24',back:'8751443f7dd6439a81cefec99253e00d1852a271f06041a7904dface8fae4b6a',all:'ac392ff5ee93083914db7d827abc88e5ee6f684fe69c0b5f6065eb1b94dd8f96'};
const output={};for(const [k,g] of Object.entries({...components(),all:geometry()})){eq(g.length/21,k==='all'?4640:2320);ok(g instanceof Float32Array&&g.every(Number.isFinite));eq(canonical(g),expected[k]);let max=0;for(let i=0;i<g.length;i+=7)max=Math.max(max,Math.abs(Math.hypot(g[i+3],g[i+4],g[i+5])-1));ok(max<1e-6);output[k]={triangles:g.length/21,rawSha256:digest(new Uint8Array(g.buffer,g.byteOffset,g.byteLength)),canonicalSha256:canonical(g),maxNormalError:max};}
console.log(JSON.stringify({node:process.version,checks,output},null,2));
