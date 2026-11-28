// Node 22+: supply four read-only checkouts at pinned commits.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as r2 from '../prototypes/interface-r2.mjs';
import {audit} from '../prototypes/interface-r2.1.mjs';
const read=n=>JSON.parse(readFileSync(new URL('../'+n,import.meta.url),'utf8'));
const d=read('INTERFACE_PROPOSALS_R2_1.json'),old=read('INTERFACE_PROPOSALS_R2.json');
const roots=process.argv.slice(2);if(roots.length!==4)throw Error('Usage: node shared/tests/interface-r2.1.mjs <side> <rear> <roof> <interior>');
const mods={};
for(const [i,[k,s]] of Object.entries(d.inputs).entries()){const f=resolve(i<4?roots[i]:'.',s.path),b=readFileSync(f),hash=createHash('sha1').update('blob '+b.length+String.fromCharCode(0)).update(b).digest('hex');if(hash!==s.blob)throw Error('Source blob mismatch '+k+' '+hash);mods[k]=await import(pathToFileURL(f).href);}
mods.hood=mods.hood.surface;
console.log(JSON.stringify(audit(d,old,r2,mods),null,2));
