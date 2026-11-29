// P1-A fresh implementation; guide-only. No vehicle mesh or production animation binding.
function finite(n,label){if(typeof n!=="number"||!Number.isFinite(n))throw new TypeError(label+" must be finite");return n}

function vector(p,label){if(!Array.isArray(p)||p.length!==3)throw new TypeError(label+" must be a 3-vector");return p.map((n,i)=>finite(n,label+"["+i+"]"))}

function near(a,b,t=1e-10){return Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b))}

function makeGuides(d){
 if(d.schema!=="project6-p1-datum-v1"||d.release!=="P1-A"||d.units!=="m"||d.axes.right!=="+X"||d.axes.up!=="+Y"||d.axes.forward!=="-Z"||d.physical_calibration!==null||d.hidden_geometry!==null)throw new Error("unsupported or nonprovisional datum");
 const g={};for(const k of ["front_left","front_right","rear_left","rear_right"]){const [axle,side]=k.split("_"),a=d.axles[axle],c=vector(d.wheel_centers[k],k),r=finite(a.radius,"radius"),width=finite(a.tire_width,"width"),track=finite(a.track,"track"),z=finite(a.z,"axle z");if(r<=0||width<=0||track<=0||!near(c[0],(side==="left"?-1:1)*track/2)||!near(c[1],r)||!near(c[2],z)||c[0]-width/2<d.envelope.x[0]-1e-10||c[0]+width/2>d.envelope.x[1]+1e-10||c[2]-r<d.envelope.z[0]||c[2]+r>d.envelope.z[1]||c[1]+r>d.envelope.y[1])throw new RangeError("inconsistent datum "+k);g[k]=Object.freeze({part:axle==="front"?139:140,name:"P1A_GUIDE_"+(axle==="front"?139:140)+"_"+side.toUpperCase()+"_R01",center:Object.freeze(c),axis:Object.freeze([1,0,0]),radius:r,width,production:false})}
 if(!near(d.axles.rear.z-d.axles.front.z,d.wheelbase))throw new RangeError("wheelbase mismatch");return Object.freeze(g)
}

function poseForTravel(guides,travel){const out={};for(const k of Object.keys(guides)){const s=finite(travel[k],k+" signed distance"),a=finite(-s/guides[k].radius,"angle");out[k]=Object.freeze({name:guides[k].name,center:guides[k].center,axis:guides[k].axis,angle:a===0?0:a,production:false})}return Object.freeze(out)}

function addTravel(state,speed,dt){finite(dt,"dt");if(dt<0)throw new RangeError("dt negative");const out={};for(const k of ["front_left","front_right","rear_left","rear_right"])out[k]=finite(finite(state[k],k+" distance")+finite(finite(speed[k],k+" speed")*dt,"delta"),"total distance");return Object.freeze(out)}

function zeroTravel(){return Object.freeze({front_left:0,front_right:0,rear_left:0,rear_right:0})}

function rotateGuideVector(v,a){const [x,y,z]=vector(v,"vector");finite(a,"angle");const c=Math.cos(a),s=Math.sin(a);return [x,finite(c*y-s*z,"rotated y"),finite(s*y+c*z,"rotated z")]}

function rotateGuidePoint(point,pose){const p=vector(point,"point"),c=vector(pose.center,"center"),v=rotateGuideVector(p.map((x,i)=>x-c[i]),pose.angle);return v.map((x,i)=>finite(x+c[i],"point"))}

function toBlender(p){const [x,y,z]=vector(p,"project point");return [x,-z,y]}

function guideRing(guide,segments=128){if(!Number.isInteger(segments)||segments<16||segments>2048)throw new RangeError("guide ring resolution");const [x,y,z]=guide.center,r=guide.radius;return Array.from({length:segments+1},(_,i)=>{const a=2*Math.PI*(i%segments)/segments;return [x,y+r*Math.cos(a),z+r*Math.sin(a)]})}
export { makeGuides, poseForTravel, addTravel, zeroTravel, rotateGuideVector, rotateGuidePoint, toBlender, guideRing, near };
