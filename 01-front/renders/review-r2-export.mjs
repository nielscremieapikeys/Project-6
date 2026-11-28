// Export read-only actual meshes and the pinned IF-10 prototype descriptor for CPU rasterization.
import {writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {material,baseline,resolveDraw} from '../../07-materials/parts/128-silver.mjs';
const dir=process.argv[2];if(!dir)throw Error('output directory required');
const ids=['001','002','003-r3','004','004-r2','005-r2','006'];const hashes={};
for(const id of ids){const g=(await import(`../parts/${id}.js`)).geometry();const r=resolveDraw({vertices:g},{enabled:true,materialId:material.materialId,zone:'silver-paint'});if(r.path!=='candidate')throw Error('rejected '+id);const buf=Buffer.from(g.buffer);writeFileSync(`${dir}/${id}.bin`,buf);hashes[id]=createHash('sha256').update(buf).digest('hex');}
writeFileSync(`${dir}/descriptor.json`,JSON.stringify({material,baseline,hashes},null,2));
