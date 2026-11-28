// 140 R1 | rear spin controller candidate; no production binding.
import * as spin from './139.mjs';
export const part = '140';
export const mock = Object.freeze({radiusM:.386,widthM:.290,left:Object.freeze([-.815,.386,1.478]),right:Object.freeze([.815,.386,1.478]),axis:Object.freeze([1,0,0])});
export const createState=spin.createState;
export const reset=spin.reset;
export const interpolateAngle=spin.interpolateAngle;
export const transformPoint=spin.transformPoint;
export const transformNormal=spin.transformNormal;
function withRearRadii(input){
 if(!input||typeof input!=='object'||Array.isArray(input))throw new TypeError('rear input required');
 return {...input,leftRadiusM:input.leftRadiusM===undefined?mock.radiusM:input.leftRadiusM,rightRadiusM:input.rightRadiusM===undefined?mock.radiusM:input.rightRadiusM};
}
export function deltaAngle(signedDistanceM,rollingRadiusM=mock.radiusM){return spin.deltaAngle(signedDistanceM,rollingRadiusM);}
export function advance(state,input){return spin.advance(state,withRearRadii(input));}
export function advanceVelocity(state,input){return spin.advanceVelocity(state,withRearRadii(input));}
export function bindings(state,pivots=mock){
 const base=spin.bindings(state,pivots),out={};
 for(const side of ['left','right'])out[side]=Object.freeze({spin:base[side].spin,caliper:Object.freeze({inherits:'rearSuspensionAndKnuckleOnly',spinAngleRad:0})});
 return Object.freeze(out);
}
