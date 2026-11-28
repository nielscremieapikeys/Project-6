import {cheekPart,cheekSurface,mesh} from './corner-revision.js';
export const part=cheekPart,surface=cheekSurface;
export const geometry=()=>mesh(surface,'cheek');
