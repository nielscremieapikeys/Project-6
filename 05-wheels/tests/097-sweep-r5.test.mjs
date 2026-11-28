import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as spoke from '../parts/097-r5.js';
const root=resolve(process.argv[2]??'.');
const pins=[['rim','05-wheels/parts/095.js','92ef1883562fcfbb90cadf9f9dea20f81b271392'],['nose','01-front/parts/001.js','b03c9c17b9ecf543419674459a5bdc4c05e3335b'],['hood','01-front/parts/002.js','9785e9adfc301ba801b337052e106eebf75518c5'],['arch','01-front/parts/arch-envelope-r4.js','e4515ff0236c6afcc147546fe411c2b8eade73d7']];
const mods={};let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++;};
for(const [id,path,expected] of pins){const f=resolve(root,path),b=readFileSync(f),h=createHash('sha1').update(Buffer.from('blob '+b.length+'\0')).update(b).digest('hex');ok(h===expected,'pinned '+id);mods[id]=await import(pathToFileURL(f).href);}
const {rim,hood,arch}=mods,mesh=hood.geometry(),eps=2e-7;
const p=(g,i)=>Array.from(g.subarray(i,i+3)),lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
function clip(poly,x,keepGreater){const out=[];if(!poly.length)return out;const inside=p=>keepGreater?p[0]>=x:p[0]<=x;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],ia=inside(a),ib=inside(b);if(ia)out.push(a);if(ia!==ib)out.push(lerp(a,b,(x-a[0])/(b[0]-a[0])));}return out;}
function nearestRadial(poly){if(!poly.length)return Infinity;let best=Infinity,positive=false,negative=false,area=0;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],y=b[1]-a[1],z=b[2]-a[2],d=y*y+z*z,t=d?Math.max(0,Math.min(1,-(a[1]*y+a[2]*z)/d)):0;best=Math.min(best,Math.hypot(a[1]+t*y,a[2]+t*z));const c=a[1]*b[2]-a[2]*b[1];positive||=c>1e-15;negative||=c<-1e-15;area+=c;}return poly.length>=3&&Math.abs(area)>1e-15&&!(positive&&negative)?0:best;}
function narrow(local,lo,hi,r){const a=nearestRadial(clip(clip(local,lo,true),hi,false)),b=nearestRadial(clip(clip(local,lo+eps,true),hi-eps,false));return {intersects:a<=r+eps,strict:b<r-eps,radial:a};}
ok(narrow([[0,-2,0],[0,2,0],[0,0,2]],-.1,.1,1).strict,'triangle edge/face cross even vertices outside');
ok(!narrow([[.2,0,0],[.2,.1,0],[.2,0,.1]],-.1,.1,1).intersects,'axial slab negative');
ok(!narrow([[0,2,2],[0,3,2],[0,2,3]],-.1,.1,1).intersects,'radial negative');
const rows=[],spokeBox={};
for(const side of ['left','right']){const g=spoke.geometry({side});let lo=Infinity,hi=-Infinity,r=0;for(let i=0;i<g.length;i+=7){lo=Math.min(lo,g[i]);hi=Math.max(hi,g[i]);r=Math.max(r,Math.hypot(g[i+1],g[i+2]));}spokeBox[side]={lo,hi,r};for(const deg of arch.hypothesis.steerDeg)for(const dy of arch.hypothesis.heaveM){const q=arch.state(rim.frame,side,deg,dy),b=arch.probe(mesh,q);let tire=0,tireStrict=0,spokeSolid=0;for(let i=0;i<mesh.length;i+=21){const local=[0,7,14].map(k=>arch.toLocal(p(mesh,i+k),q)),t=narrow(local,-q.half,q.half,q.radius),s=narrow(local,lo,hi,r);tire+=Number(t.intersects);tireStrict+=Number(t.strict);spokeSolid+=Number(s.intersects);}ok(tire<=b.possibleTriangles,'narrow <= broad');rows.push({side,deg,dy,broad:b.possibleTriangles,vertices:b.insideVertexOccurrences,tireTriangleIntersections:tire,tireStrict,spokeConservativeSolidIntersections:spokeSolid});}}
ok(rows.filter(r=>r.vertices>0).length===4,'four prior vertex witness states');
ok(rows.every(r=>r.spokeConservativeSolidIntersections===0),'spoke spin-envelope conservative solid separate in all sampled states');
// Interval broad phase: conservative bounding cylinder swept through yaw/heave rectangles.
// Inflate midpoint AABB by a rotational displacement bound 2*max distance*sin(half angle / 2)
// and vertical half-cell. Disjoint triangles certified for full interval; candidates stay unresolved.
const bboxes=[];for(let i=0;i<mesh.length;i+=21){const ps=[p(mesh,i),p(mesh,i+7),p(mesh,i+14)];bboxes.push({min:ps[0].map((_,k)=>Math.min(...ps.map(v=>v[k]))),max:ps[0].map((_,k)=>Math.max(...ps.map(v=>v[k])))});}
const intersects=(a,b)=>a.min.every((x,k)=>x<=b.max[k]+eps&&a.max[k]>=b.min[k]-eps);
const cells=[];for(const side of ['left','right'])for(let a=-35;a<35;a+=5)for(let h=-.05;h<.05-1e-10;h+=.01){const q=arch.state(rim.frame,side,a+2.5,h+.005),d=2*Math.hypot(q.radius,q.half)*Math.sin(2.5*Math.PI/360),box={min:q.min.map((x,k)=>x-(k===1?.005:d)),max:q.max.map((x,k)=>x+(k===1?.005:d))};cells.push({side,yaw:[a,a+5],heave:[h,h+.01],candidates:bboxes.filter(b=>intersects(box,b)).length});}
ok(cells.length===280,'full interval cell grid accounting');
console.log(JSON.stringify({runtime:{node:process.version,v8:process.versions.v8},checks,states:rows.length,rows,spokeBox,cells:{count:cells.length,provenDisjoint:cells.filter(c=>!c.candidates).length,unresolved:cells.filter(c=>c.candidates).length,maxCandidates:Math.max(...cells.map(c=>c.candidates)),details:cells},limitations:'Triangle clipped to local axial slab, minimum radial distance on convex projected polygon; strict inner slab/radius tolerance. Exact mathematical solid-cylinder proxy only, floating-point diagnostic. Interval AABB excludes disjoint cells conservatively for nominal centered yaw/heave; unresolved cells not a collision proof. No physical tire contour, final kingpin, arch, camber or continuous actual tire narrow phase.'},null,2));
