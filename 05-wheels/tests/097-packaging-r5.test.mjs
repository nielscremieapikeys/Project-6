import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as spoke from '../parts/097-r5.js';
const root=resolve(process.argv[2]??'.'),path=resolve(root,'05-wheels/parts/096-r4.js'),bytes=readFileSync(path);
assert.equal(createHash('sha1').update(Buffer.from('blob '+bytes.length+'\0')).update(bytes).digest('hex'),'ceb89fa5ea5ab6e00ccdbc0f4ec4fd47fa371cd4');
const hub=await import(pathToFileURL(path).href),eps=2e-7;
const variants=[
 {label:'R3 disc full bounding solid',x:[-.055,-.025],inner:0,outer:.170},
 {label:'R3 caliper full bounding solid',x:[-.075,.005],inner:0,outer:.205},
 {label:'disc with hypothetical 95 mm radial bore',x:[-.055,-.025],inner:.095,outer:.170},
 {label:'caliper annular sensitivity, hypothetical 145 mm inner radius',x:[-.075,.005],inner:.145,outer:.205}
];
function clip(poly,x,greater){const out=[];if(!poly.length)return out;const inside=p=>greater?p[0]>=x:p[0]<=x;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],ia=inside(a),ib=inside(b);if(ia)out.push(a);if(ia!==ib){const t=(x-a[0])/(b[0]-a[0]);out.push(a.map((v,k)=>v+(b[k]-v)*t));}}return out;}
function radialRange(poly){if(!poly.length)return [Infinity,-Infinity];let lo=Infinity,hi=0,pos=false,neg=false,area=0;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],y=b[1]-a[1],z=b[2]-a[2],l=y*y+z*z,t=l?Math.max(0,Math.min(1,-(a[1]*y+a[2]*z)/l)):0;lo=Math.min(lo,Math.hypot(a[1]+t*y,a[2]+t*z));hi=Math.max(hi,Math.hypot(a[1],a[2]));const c=a[1]*b[2]-a[2]*b[1];pos||=c>1e-15;neg||=c<-1e-15;area+=c;}if(poly.length>=3&&Math.abs(area)>1e-15&&!(pos&&neg))lo=0;return [lo,hi];}
const rows=[];for(const side of ['left','right']){const s=side==='left'?-1:1;for(const [id,g] of [['096',hub.geometry({side})],['097',spoke.geometry({side})]])for(const v of variants){let strict=0,touch=0,maxRInSlab=0,minRInSlab=Infinity;for(let i=0;i<g.length;i+=21){const p=[0,7,14].map(k=>[s*g[i+k],g[i+k+1],g[i+k+2]]),a=radialRange(clip(clip(p,v.x[0],true),v.x[1],false)),b=radialRange(clip(clip(p,v.x[0]+eps,true),v.x[1]-eps,false));if(Number.isFinite(a[0])){minRInSlab=Math.min(minRInSlab,a[0]);maxRInSlab=Math.max(maxRInSlab,a[1]);}touch+=Number(a[0]<=v.outer+eps&&a[1]>=v.inner-eps);strict+=Number(b[0]<v.outer-eps&&b[1]>v.inner+eps);}rows.push({side,id,label:v.label,touch,strict,minRInSlab:Number.isFinite(minRInSlab)?minRInSlab:null,maxRInSlab});}}
for(const v of variants)for(const id of ['096','097']){const l=rows.find(r=>r.side==='left'&&r.id===id&&r.label===v.label),r=rows.find(r=>r.side==='right'&&r.id===id&&r.label===v.label);assert.equal(l.strict,r.strict);assert.equal(l.touch,r.touch);}
assert.ok(rows.filter(r=>r.id==='097'&&r.label.includes('disc')).every(r=>r.touch===0),'disc axial separation');
console.log(JSON.stringify({runtime:{node:process.version,v8:process.versions.v8},variants,rows,checks:18,limitations:'All brake packages are hypothetical axisymmetric solids or annuli, not physical brake meshes. No mounting, hat, central bore, caliper angular coverage, hub support, production fit or chosen dimensions. Triangle surface intersection only, not general solid containment. An annulus can only be a sensitivity proposal, not a brake clearance guarantee.'},null,2));
