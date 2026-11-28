import {part as left,surface as leftSurface,geometry as leftGeometry} from './005-r2.js';
import {mirrorPoint,mirrorMesh} from './mirror.js';
export const part=Object.freeze({...left,id:'006',revision:1,status:'awaiting-review',name:'Rechter buitenste neusplaat',innerFront:mirrorPoint(left.innerFront),innerRear:mirrorPoint(left.innerRear),notes:'Exact mirror of the accepted left cheek revision A.'});
export const surface=(u,v)=>mirrorPoint(leftSurface(u,v));
export const geometry=()=>mirrorMesh(leftGeometry());
