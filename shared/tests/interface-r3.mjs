// Run from repo root: node shared/tests/interface-r3.mjs <02-root> <04-root> <03-root> <06-root> <05-root> <08-root>
// Roots must be separate read-only checkouts of the pinned commits.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {audit} from '../prototypes/interface-r3.mjs';
const d=JSON.parse(readFileSync(new URL('../INTERFACE_PROPOSALS_R3.json',import.meta.url),'utf8'));
const roots=process.argv.slice(2);if(roots.length!==6)throw Error('Six pinned read-only checkout roots required');
const m={};for(const [i,[k,s]] of Object.entries(d.pins).entries()){const f=resolve(i<6?roots[i]:'.',s.path),b=readFileSync(f);if(createHash('sha1').update('blob '+b.length+String.fromCharCode(0)).update(b).digest('hex')!==s.blob)throw Error('Git blob mismatch '+k);m[k]=await import(pathToFileURL(f).href);}
console.log(JSON.stringify(audit(d,m),null,2));
