import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root=process.cwd();
function verify(manifestPath,base){const text=readFileSync(join(root,manifestPath),'utf8').replace(/\\n/g,'\n');let checked=0,failed=[];for(const line of text.split(/\r?\n/)){const m=line.trim().match(/^([a-f0-9]{64})\s+(.+)$/);if(!m)continue;const path=join(root,base,m[2]);try{const actual=createHash('sha256').update(readFileSync(path)).digest('hex');checked++;if(actual!==m[1])failed.push({path:m[2],expected:m[1],actual});}catch(e){failed.push({path:m[2],error:String(e)});}}return {manifestPath,checked,failed};}
const results=[verify('shared/references/original/SHA256SUMS','shared/references/original'),verify('shared/references/component-visibility-v3/SHA256SUMS.txt','shared/references/component-visibility-v3')];console.log(JSON.stringify(results,null,2));if(results.some(x=>x.failed.length))process.exitCode=1;
