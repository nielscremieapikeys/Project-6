// Part 139 | isolated prototype | IF-07/IF-11 R1; no renderer or source mesh mutation.
export const part = '139';
export const mock = Object.freeze({radiusM:0.359,left:Object.freeze([-0.815,0.359,-1.411]),right:Object.freeze([0.815,0.359,-1.411]),axis:Object.freeze([1,0,0])});
function finite(n,label){if(typeof n!=="number"||!Number.isFinite(n))throw new TypeError(label+" must be a finite number");return n;}

function radius(n){finite(n,"rollingRadiusM");if(n<=0)throw new RangeError("rollingRadiusM must be > 0");return n;}

function vector(v,label){if(!Array.isArray(v)||v.length!==3)throw new TypeError(label+" must be a 3-vector");v.forEach(x=>finite(x,label));return v;}

export function createState(leftAngleRad=0,rightAngleRad=0){return Object.freeze({leftAngleRad:finite(leftAngleRad,"leftAngleRad"),rightAngleRad:finite(rightAngleRad,"rightAngleRad")});}

export function deltaAngle(signedDistanceM,rollingRadiusM){const result=-finite(signedDistanceM,"signedDistanceM")/radius(rollingRadiusM);return finite(result,"deltaAngleRad")||0;}

export function advance(state,input){if(!state||!input)throw new TypeError("state and input required");const old=createState(state.leftAngleRad,state.rightAngleRad);if(state.leftAngleRad===undefined||state.rightAngleRad===undefined)throw new TypeError("both state angles required");return createState(old.leftAngleRad+deltaAngle(input.leftDistanceM,input.leftRadiusM),old.rightAngleRad+deltaAngle(input.rightDistanceM,input.rightRadiusM));}

export function advanceVelocity(state,input){if(!input)throw new TypeError("input required");const dt=finite(input.dtSeconds,"dtSeconds");if(dt<0)throw new RangeError("dtSeconds must be >= 0");return advance(state,{leftDistanceM:finite(input.leftSpeedMps,"leftSpeedMps")*dt,rightDistanceM:finite(input.rightSpeedMps,"rightSpeedMps")*dt,leftRadiusM:input.leftRadiusM,rightRadiusM:input.rightRadiusM});}

export function reset(){return createState();}

export function interpolateAngle(a,b,t){finite(a,"start");finite(b,"end");finite(t,"alpha");if(t<0||t>1)throw new RangeError("alpha outside [0,1]");return finite(a*(1-t)+b*t,"interpolated angle");}

function rotateX(v,theta){vector(v,"vector");finite(theta,"angleRad");const c=Math.cos(theta),s=Math.sin(theta);return [v[0],c*v[1]-s*v[2],s*v[1]+c*v[2]];}

export function transformPoint(point,pivot,angleRad,translation=[0,0,0]){vector(point,"point");vector(pivot,"pivot");vector(translation,"translation");const p=rotateX(point.map((x,i)=>x-pivot[i]),angleRad);return p.map((x,i)=>finite(x+pivot[i]+translation[i],"transformed point"));}

export function transformNormal(normal,angleRad){return rotateX(normal,angleRad);}

export function bindings(state,pivots){if(!state||!pivots)throw new TypeError("state and pivots required");const out={};for(const side of ["left","right"]){const pivot=Object.freeze([...vector(pivots[side],side+" pivot")]);const angleRad=finite(state[side+"AngleRad"],side+" angle");out[side]=Object.freeze({spin:Object.freeze({pivot,axis:Object.freeze([1,0,0]),angleRad,groups:Object.freeze(["rim","tire","rotatingHub","brakeDisc"])}),caliper:Object.freeze({inherits:"steeringAndSuspensionOnly",spinAngleRad:0})});}return Object.freeze(out);}
