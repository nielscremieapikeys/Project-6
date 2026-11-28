// Review-only prototype. All dimensions except datum are design hypotheses, not calibrated measurements.
const part=Object.freeze({
  "id": "043",
  "revision": 1,
  "status": "candidate-study",
  "activatable": false,
  "name": "Voorruitcontour A/B",
  "sourceCommit": "ef9b4f5f277a0f40941997a4d655317e0bd47212",
  "interface": "IF-03/R1",
  "units": "m",
  "variants": [
    "A",
    "B"
  ],
  "geometryType": "debug contour ribbon; no glass or cowl surface",
  "debugRibbonWidth": 0.004
});
function checkT(t){if(!Number.isFinite(t)||t<0||t>1)throw new RangeError("parameter must be in [0,1]")}

function checkVariant(v){if(v!=="A"&&v!=="B")throw new RangeError("explicit variant A or B required")}

function datum(t){checkT(t);return [-.58+1.16*t,.657,-1.48]}

function lower(v,t){checkVariant(v);const p=datum(t),q=2*t-1;if(v==="B"){p[1]+=.022+.008*(1-q*q);p[2]+=.070+.010*(1-q*q)}return p}

function upper(t){checkT(t);const q=2*t-1;return [.46*q,1.10+.045*(1-q*q),-.45-.06*(1-q*q)]}

function pillar(v,side,t){checkVariant(v);checkT(t);if(side!=="L"&&side!=="R")throw new RangeError("side L/R required");const k=side==="L"?0:1,sign=side==="L"?-1:1,a=lower(v,k),b=upper(k),w=4*t*(1-t);return a.map((x,i)=>x+(b[i]-x)*t+[sign*.012,.010,.015][i]*w)}

function anchors(v){return {lowerLeft:lower(v,0),lowerRight:lower(v,1),upperLeft:upper(0),upperRight:upper(1),upperCenter:upper(.5)}}

function contour(v,n=64){checkVariant(v);if(!Number.isInteger(n)||n<2||n>4096)throw new RangeError("segments 2..4096");const p=[];for(let i=0;i<n;i++)p.push(lower(v,i/n));for(let i=0;i<n;i++)p.push(pillar(v,"R",i/n));for(let i=0;i<n;i++)p.push(upper(1-i/n));for(let i=0;i<n;i++)p.push(pillar(v,"L",1-i/n));p.push(p[0].slice());return p}

function sub(a,b){return a.map((x,i)=>x-b[i])}

function add(a,b){return a.map((x,i)=>x+b[i])}

function mul(a,k){return a.map(x=>x*k)}

function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}

function unit(a){const n=Math.hypot(...a);if(n<1e-12)throw new Error("degenerate vector");return mul(a,1/n)}

function geometry(v,n=64){const closed=contour(v,n),p=closed.slice(0,-1),N=p.length,guide=unit([0,1,-.45]),half=part.debugRibbonWidth/2;const rail=p.map((x,i)=>{const tangent=unit(sub(p[(i+1)%N],p[(i+N-1)%N])),d=mul(unit(cross(guide,tangent)),half);return [add(x,d),sub(x,d)]});const out=[];function tri(a,b,c){let normal=unit(cross(sub(b,a),sub(c,a)));if(normal.reduce((s,x,i)=>s+x*guide[i],0)<0){[b,c]=[c,b];normal=mul(normal,-1)}for(const x of [a,b,c])out.push(...x,...normal,1)}for(let i=0;i<N;i++){const j=(i+1)%N;tri(rail[i][0],rail[i][1],rail[j][1]);tri(rail[i][0],rail[j][1],rail[j][0])}return new Float32Array(out)}
export {part,datum,lower,upper,pillar,anchors,contour,geometry};
