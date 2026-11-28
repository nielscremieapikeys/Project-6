import {part as original} from './003.js';
import {surface as variantSurface,geometry as variantGeometry} from './003-variants.js';
// User-approved variant B: immutable choice, exactly 3 mm extra vertical crown.
export const part=Object.freeze({...original,revision:2,status:'approved',variant:'B',crownMm:3});
export const surface=(u,v)=>variantSurface(u,v,3);
export const geometry=()=>variantGeometry(3);
