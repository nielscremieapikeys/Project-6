import {readFileSync,writeFileSync} from 'node:fs';
import {build} from './front-core.mjs';
import {contact,png} from './render-core.mjs';
const datum=JSON.parse(readFileSync(new URL('../../../shared/p1/DATUM_CONTRACT.json',import.meta.url),'utf8'));
const result=contact(build(datum).meshes);writeFileSync(new URL('renders/contact.png',import.meta.url),png(result));console.log('Shaded pixels:',result.pixels);
