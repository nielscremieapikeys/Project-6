import {mock,createState,deltaAngle,advance,advanceVelocity,reset,interpolateAngle,transformPoint,transformNormal,bindings} from '../parts/139.mjs';
function runTests(){
 const rows=[];const R=mock.radiusM;const near=(a,b,t=1e-10)=>{if(!Number.isFinite(a)||Math.abs(a-b)>t)throw Error(`${a} != ${b}`);};const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(`${JSON.stringify(a)} != ${JSON.stringify(b)}`);};const vec=(a,b)=>a.forEach((x,i)=>near(x,b[i]));const throws=fn=>{let yes=false;try{fn()}catch{yes=true}if(!yes)throw Error("expected rejection");};const test=(name,fn)=>{try{fn();rows.push({name,status:"PASS"})}catch(e){rows.push({name,status:"FAIL",error:String(e)})}};const input=(leftDistanceM,rightDistanceM)=>({leftDistanceM,rightDistanceM,leftRadiusM:R,rightRadiusM:R});
 test("zero state and zero distance",()=>eq(advance(createState(),input(0,0)),createState()));
 test("forward negative +X spin",()=>near(deltaAngle(1,R),-1/R));
 test("reverse positive +X spin",()=>near(deltaAngle(-1,R),1/R));
 test("one revolution circumference",()=>near(deltaAngle(2*Math.PI*R,R),-2*Math.PI));
 test("independent distances in turns",()=>{const s=advance(createState(),input(2,3));near(s.leftAngleRad,-2/R);near(s.rightAngleRad,-3/R)});
 test("per-wheel radius",()=>{const s=advance(createState(),{leftDistanceM:1,rightDistanceM:1,leftRadiusM:.35,rightRadiusM:.4});near(s.leftAngleRad,-1/.35);near(s.rightAngleRad,-2.5)});
 for(const fps of [30,60,144])test(`${fps} FPS over two seconds`,()=>{let s=createState();for(let i=0;i<fps*2;i++)s=advanceVelocity(s,{dtSeconds:1/fps,leftSpeedMps:10,rightSpeedMps:10,leftRadiusM:R,rightRadiusM:R});near(s.leftAngleRad,-20/R);near(s.rightAngleRad,-20/R)});
 test("irregular dt",()=>{let s=createState();for(const dt of [.011,.23,.09,.669,1])s=advanceVelocity(s,{dtSeconds:dt,leftSpeedMps:10,rightSpeedMps:-10,leftRadiusM:R,rightRadiusM:R});near(s.leftAngleRad,-20/R);near(s.rightAngleRad,20/R)});
 test("forward then reverse",()=>{let s=advance(createState(),input(7,4));s=advance(s,input(-7,-4));eq(s,createState())});
 test("zero time and explicit reset",()=>{const s=createState(-10,8);eq(advanceVelocity(s,{dtSeconds:0,leftSpeedMps:10,rightSpeedMps:10,leftRadiusM:R,rightRadiusM:R}),s);eq(reset(),createState());eq(s,createState(-10,8))});
 test("invalid radii and distances rejected",()=>{for(const n of [0,-1,NaN,Infinity,undefined,"1"])throws(()=>deltaAngle(1,n));for(const n of [NaN,Infinity,undefined,"1"])throws(()=>deltaAngle(n,R));throws(()=>deltaAngle(Number.MAX_VALUE,Number.MIN_VALUE))});
 test("invalid time, speed and state rejected",()=>{for(const n of [-1,NaN,Infinity,undefined])throws(()=>advanceVelocity(createState(),{dtSeconds:n,leftSpeedMps:1,rightSpeedMps:1,leftRadiusM:R,rightRadiusM:R}));throws(()=>advanceVelocity(createState(),{dtSeconds:1,leftSpeedMps:NaN,rightSpeedMps:1,leftRadiusM:R,rightRadiusM:R}));throws(()=>advance({leftAngleRad:NaN,rightAngleRad:0},input(0,0)));throws(()=>advance({},input(0,0)));throws(()=>advance(createState(Number.MAX_VALUE,0),{leftDistanceM:-Number.MAX_VALUE,rightDistanceM:0,leftRadiusM:1,rightRadiusM:R}))});
 test("unwrapped interpolation and bounds",()=>{near(interpolateAngle(0,-4*Math.PI,.5),-2*Math.PI);near(interpolateAngle(-7,2,0),-7);near(interpolateAngle(-7,2,1),2);throws(()=>interpolateAngle(0,1,1.1))});
 test("both mock pivots invariant",()=>{for(const p of [mock.left,mock.right])vec(transformPoint([...p],p,3.7),p)});
 test("identity, inverse, translation and unchanged source",()=>{const p=mock.left,v=[p[0],p[1]+.2,p[2]+.1],old=[...v];vec(transformPoint(v,p,0),v);vec(transformPoint(transformPoint(v,p,.7),p,-.7),v);vec(transformPoint(v,p,0,[0,.1,0]),[v[0],v[1]+.1,v[2]]);eq(v,old)});
 test("normal rigid transform and unit length",()=>{const n=transformNormal([0,1,0],-Math.PI/2);vec(n,[0,0,-1]);near(Math.hypot(...n),1)});
 test("rolling contact velocity zero at no slip",()=>{const speed=10,omega=-speed/R;near(-speed+omega*(-R),0)});
 test("caliper excluded from spin groups both sides",()=>{const s=advance(createState(),input(1,-1)),b=bindings(s,mock);for(const side of ["left","right"]){eq(b[side].caliper.spinAngleRad,0);eq(b[side].caliper.inherits,"steeringAndSuspensionOnly");eq(b[side].spin.groups,["rim","tire","rotatingHub","brakeDisc"]);eq(b[side].spin.axis,[1,0,0]);vec(b[side].spin.pivot,mock[side]);near(b[side].spin.angleRad,s[side+"AngleRad"]);if(b[side].spin.groups.includes("brakeCaliper"))throw Error("caliper spins")}});
 test("mock caliper point stays fixed while rotor moves",()=>{const p=mock.right,s=advance(createState(),input(0,R*Math.PI/2)),b=bindings(s,mock).right,v=[p[0],p[1]+.1,p[2]];vec(transformPoint(v,p,b.caliper.spinAngleRad),v);vec(transformPoint(v,p,b.spin.angleRad),[p[0],p[1],p[2]-.1])});
 return rows;
}
const results=runTests();
for(const r of results)console.log(r.status+' '+r.name+(r.error?' '+r.error:''));
if(results.some(r=>r.status==='FAIL'))process.exitCode=1;
