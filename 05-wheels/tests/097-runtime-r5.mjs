import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {geometry} from '../parts/097-r5.js';
const hash=b=>createHash('sha256').update(b).digest('hex');
const source=hash(readFileSync(new URL('../parts/097-r5.js',import.meta.url)));if(source!=='ac2c7b3948c33dc30675b31d727f417c198a571fa979dae99d36f5e6c6b858e8')throw Error('source changed');
const result={node:process.version,v8:process.versions.v8,platform:process.platform,arch:process.arch,sourceSHA256:source,mesh:{}};
for(const side of ['left','right']){const g=geometry({side}),b=Buffer.alloc(g.length*4);for(let i=0;i<g.length;i++)b.writeInt32LE(Math.round(g[i]*1e6),i*4);result.mesh[side]={raw:hash(Buffer.from(g.buffer)),canonical:hash(b)};}
console.log(JSON.stringify(result,null,2));
