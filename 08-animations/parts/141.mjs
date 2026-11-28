// 141 R1: opt-in steering controller study. No mechanical limits or production binding.
import * as spin from './139.mjs';
export const part='141';
const num=(x,n)=>{if(typeof x!=='number'||!Number.isFinite(x))throw new TypeError(n);return x};
const vec=(x,n)=>{if(!Array.isArray(x)||x.length!==3)throw new TypeError(n);return Object.freeze(x.map(v=>num(v,n)))};
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]);
export function config({axis,pivot,center,travelAxis,minAngleRad,maxAngleRad,minTravelM,maxTravelM,rateRadPerSecond}){
 const unit=(v,n)=>{v=vec(v,n);const d=Math.hypot(...v);if(!(d>1e-12))throw new RangeError(n);return Object.freeze(v.map(x=>x/d))};
 const c={axis:unit(axis,'steering axis'),pivot:vec(pivot,'steering pivot'),center:vec(center,'wheel center'),travelAxis:unit(travelAxis,'travel axis'),minAngleRad:num(minAngleRad,'minAngle'),maxAngleRad:num(maxAngleRad,'maxAngle'),minTravelM:num(minTravelM,'minTravel'),maxTravelM:num(maxTravelM,'maxTravel'),rateRadPerSecond:num(rateRadPerSecond,'rate')};
 if(c.minAngleRad>0||c.maxAngleRad<0||c.minTravelM>0||c.maxTravelM<0||c.rateRadPerSecond<=0)throw new RangeError('explicit ranges must contain neutral, rate positive');
 return Object.freeze(c);
}
export function rotate(v,axis,a){v=vec(v,'vector');axis=vec(axis,'axis');num(a,'angle');if(Math.abs(Math.hypot(...axis)-1)>1e-12)throw new RangeError('unit axis required');const [x,y,z]=axis,[i,j,k]=v,c=Math.cos(a),s=Math.sin(a),d=(x*i+y*j+z*k)*(1-c);return [i*c+(y*k-z*j)*s+x*d,j*c+(z*i-x*k)*s+y*d,k*c+(x*j-y*i)*s+z*d].map(v=>num(v,'rotated'))}
const bounded=(v,lo,hi,n)=>{num(v,n);if(v<lo||v>hi)throw new RangeError(n);return v};
export function state(c,angleRad=0,travelM=0){return Object.freeze({angleRad:bounded(angleRad,c.minAngleRad,c.maxAngleRad,'angle'),travelM:bounded(travelM,c.minTravelM,c.maxTravelM,'travel')})}
export function advance(c,s,{targetAngleRad,travelM,dtSeconds}){const old=state(c,s.angleRad,s.travelM),t=bounded(targetAngleRad,c.minAngleRad,c.maxAngleRad,'target'),dt=num(dtSeconds,'dt');if(dt<0)throw new RangeError('dt');const d=num(c.rateRadPerSecond*dt,'step'),delta=t-old.angleRad;return state(c,old.angleRad+Math.sign(delta)*Math.min(d,Math.abs(delta)),travelM)}
export const reset=c=>state(c);
export function transform(c,s,p,{space,spinAngleRad,rotating}){s=state(c,s.angleRad,s.travelM);p=vec(p,'point');if(space!=='local'&&space!=='vehicle')throw new RangeError('space');if(typeof rotating!=='boolean')throw new TypeError('rotating');num(spinAngleRad,'spin');const v=space==='local'?p:sub(p,c.center);const q=rotating?spin.transformPoint(v,[0,0,0],spinAngleRad):v;return add(add(c.pivot,rotate(sub(add(c.center,q),c.pivot),c.axis,s.angleRad)),c.travelAxis.map(v=>v*s.travelM)).map(v=>num(v,'world point'))}
export function normal(c,s,n,{spinAngleRad,rotating}){s=state(c,s.angleRad,s.travelM);if(typeof rotating!=='boolean')throw new TypeError('rotating');num(spinAngleRad,'spin');return rotate(rotating?spin.transformNormal(vec(n,'normal'),spinAngleRad):vec(n,'normal'),c.axis,s.angleRad)}
export function bindings(c,s,spinAngleRad){s=state(c,s.angleRad,s.travelM);num(spinAngleRad,'spin');return Object.freeze({steer:Object.freeze({axis:c.axis,pivot:c.pivot,angleRad:s.angleRad,travelAxis:c.travelAxis,travelM:s.travelM}),spin:Object.freeze({axis:Object.freeze([1,0,0]),center:c.center,angleRad:spinAngleRad,groups:Object.freeze(['rim','tire','rotatingHub','brakeDisc'])}),caliper:Object.freeze({inherits:'steerAndTravelOnly',spinAngleRad:0})})}
