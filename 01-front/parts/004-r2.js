import {part as left,surface as leftSurface,geometry as leftGeometry} from './003-r3.js';
import {mirrorPoint,mirrorMesh} from './mirror.js';
// Proposed matching right-hand corner, not applied to the approved group.
export const part=Object.freeze({...left,id:'004',revision:2,status:'awaiting-review',name:'Rechter diagonale motorkapplaat',innerFront:mirrorPoint(left.innerFront),innerRear:mirrorPoint(left.innerRear),outerFront:mirrorPoint(left.outerFront),outerRear:mirrorPoint(left.outerRear)});
export const surface=(u,v)=>mirrorPoint(leftSurface(u,v));
export const geometry=()=>mirrorMesh(leftGeometry());
