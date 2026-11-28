import {mkdirSync,writeFileSync} from 'node:fs';
import * as a from '../parts/007-r1.js';
import * as m from '../parts/if01-miter-r4.js';
const dir=process.argv[2];if(!dir)throw Error('output directory required');mkdirSync(dir,{recursive:true});const write=(id,g)=>writeFileSync(dir+'/'+id+'.bin',Buffer.from(g.buffer));
for(const id of ['001','002','003-r3','004','004-r2','005-r2','006'])write(id,(await import('../parts/'+id+'.js')).geometry());
for(const v of ['A','B'])write('007-'+v,a.geometry(v));
for(const id of ['005-r2','006'])write('miter-'+id,m.geometry(id));
