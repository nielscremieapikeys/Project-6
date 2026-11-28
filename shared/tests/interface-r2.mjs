import {readFileSync} from 'node:fs';
import {validate} from '../prototypes/interface-r2.mjs';
const d=JSON.parse(readFileSync(new URL('../INTERFACE_PROPOSALS_R2.json',import.meta.url),'utf8'));
console.log(JSON.stringify(validate(d),null,2));
