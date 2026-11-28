import {readdirSync} from 'node:fs';import {spawnSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
for(const f of readdirSync(root+'01-front/tests').filter(f=>f.endsWith('.mjs')).sort()){let r=spawnSync(process.execPath,[root+'01-front/tests/'+f],{stdio:'inherit',cwd:root});if(r.status!==0)process.exit(r.status||1);}
console.log('All imported front baseline checks passed');
