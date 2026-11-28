// Exact mirror of reviewed 007; review-only ribbon, not a panel cut.
import * as left from './007-r1.js';
import * as diag from './004-r2.js';
import * as cheek from './006.js';
import {mirrorPoint,mirrorMesh} from './mirror.js';
export const part=Object.freeze({id:'008',revision:1,status:'candidate-study',activatable:false,userApproval:false,interface:'IF-01/R5',units:'m',name:'Rechter koplampuitsparing',variants:['A','B'],geometryType:'open debug aperture ribbon',sourceParts:['007-r1','004-r2','006'],diagnosticOffsetM:.0015,finalCut:null,finalDepth:null,finalLampDimensions:null});
export const contour=(variant,t)=>mirrorPoint(left.contour(variant,t));
export const surface=(u,v,variant)=>mirrorPoint(left.surface(u,v,variant));
export const geometry=variant=>mirrorMesh(left.geometry(variant));
export function datums(){const d=left.datums();return {noseRight:mirrorPoint(d.noseLeft),hoodRight:mirrorPoint(d.hoodLeft),diagCheekTip:diag.surface(0,1),cheekTip:cheek.surface(0,0)};}
