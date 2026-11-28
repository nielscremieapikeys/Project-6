// R2 wrapper; R1 remains archived. Caller owns validation and must supply trusted registry.
import {resolveDraw as resolveR1} from './128-silver.mjs';
export function resolveDraw(draw,binding,registry){
 const legacy=()=>({path:'legacy',draw});
 if(!draw||!binding||!(registry instanceof WeakMap)||typeof draw!=='object')return legacy();
 const entry=registry.get(draw);
 if(!entry||entry!==binding||entry.prevalidated!==true||entry.enabled!==true||entry.zone!=='silver-paint'||entry.materialId!=='silver_metallic'||entry.vertices!==draw.vertices||typeof entry.sourceId!=='string'||!entry.sourceId.trim())return legacy();
 return resolveR1(draw,binding);
}
