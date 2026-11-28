// Local review candidate: mirror 114 as a design hypothesis only.
import * as driver from './114-r4.js';
export const part=Object.freeze({id:'115',revision:1,round:'R5',status:'candidate-not-approved',activatable:false,units:'m',stride:7,coordinateSpace:'seat-local',source114Head:'cd868f2c75a63de5124f1ef58316c0b5a7b523f6',source114Blob:'bbe1e72537d33a11eee8569353cf47b45446e4ec',designHypothesis:'reflection in local X=0; no approval transfer',vehiclePlacement:null,rails:null,headrest:null,variantSelected:null});
export function reflect(buffer){
 if(!(buffer instanceof Float32Array)||!buffer.length||buffer.length%21||!buffer.every(Number.isFinite))throw new TypeError('finite nonempty triangle buffer required');
 const out=new Float32Array(buffer.length);
 for(let i=0;i<buffer.length;i+=21)for(let j=0;j<3;j++){const s=i+[0,2,1][j]*7,d=i+j*7;for(let k=0;k<7;k++)out[d+k]=(k===0||k===3)?-buffer[s+k]:buffer[s+k];}
 return out;
}
export function components(){const c=driver.components();return {cushion:reflect(c.cushion),back:reflect(c.back)};}
export function geometry(){const c=components(),g=new Float32Array(c.cushion.length+c.back.length);g.set(c.cushion);g.set(c.back,c.cushion.length);return g;}
