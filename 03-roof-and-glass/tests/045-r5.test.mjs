import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as pillar from '../parts/045-r5.mjs';
const root=resolve(process.argv[2]||'.');
const pins=JSON.parse(readFileSync(new URL('./045-r5-pins.json',import.meta.url)));
const m={pillar},sourceHashes={};
for(const [k,p] of Object.entries(pins)){const path=resolve(root,p.path),b=readFileSync(path),blob=createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),sha256=createHash('sha256').update(b).digest('hex');if(blob!==p.blob||(p.sha256&&sha256!==p.sha256))throw Error('pin mismatch '+k);sourceHashes[k]={blob,sha256};m[k]=path.endsWith('.json')?JSON.parse(b):await import(pathToFileURL(path).href)}
for(const k of ['roof','glass']){const b=readFileSync(new URL('../parts/'+(k==='roof'?'043-study-r2.mjs':'044-r4.mjs'),import.meta.url));if(createHash('sha256').update(b).digest('hex')!==sourceHashes[k].sha256)throw Error('local dependency mismatch '+k)}
function hash(g,kind){const b=Buffer.alloc(g.length*4);for(let i=0;i<g.length;i++){if(kind==='raw')b.writeFloatLE(g[i],i*4);else b.writeInt32LE(Math.round(g[i]*1e6),i*4)}return createHash('sha256').update(b).digest('hex')}
function audit(m,hash){const {pillar:p,roof,glass,hood,left,right,sideIF,sharedIF,oldResults}=m;const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i])),sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),key=a=>Array.from(new Float32Array(a)).join(','),set=g=>{const s=new Set();for(let i=0;i<g.length;i+=7)s.add(key(g.slice(i,i+3)));return s},max=f=>{let m=0;for(let i=0;i<=1000;i++)m=Math.max(m,f(i/1000));return m};let assertions=0;const ok=(x,s)=>{assertions++;if(!x)throw Error(s)};const out={status:'PASS_DIAGNOSTICS_ONLY',variants:{},physicalClearanceAccepted:false};ok(!p.part.activatable&&!p.part.userApproval&&p.part.variantSelected===null&&p.part.thicknessM===null&&p.part.sealGapM===null&&!p.material.glass,'gate');ok(!sharedIF.activation&&sideIF.IF04.glassThicknessM===null&&sideIF.IF04.sealGapM===null,'contract gate');
const hg=hood.geometry(),hs=set(hg);let hoodMaxZ=-Infinity;for(let i=2;i<hg.length;i+=7)hoodMaxZ=Math.max(hoodMaxZ,hg[i]);const sides={};for(const v of ['A','B']){const l=left.geometry(v),r=right.geometry(v);let lx=-Infinity,rx=Infinity;for(let i=0;i<l.length;i+=7)lx=Math.max(lx,l[i]);for(let i=0;i<r.length;i+=7)rx=Math.min(rx,r[i]);sides[v]={leftMaxX:lx,rightMinX:rx}}
for(const v of ['A','B']){const g=p.geometry(v),gs=set(g),w=glass.geometry(v),ws=set(w),pr=glass.geometry(v,{previewGlass:true}),n=p.part.segments.u,q=p.part.segments.v;ok(g.length===n*q*42&&g instanceof Float32Array,'buffer');const edge=max(t=>dist(p.surface(t,0,v),glass.surface(t,0,v))),datum=max(t=>dist(p.surface(t,0,v),roof.pillar(v,'L',t))),root=max(t=>dist(p.surface(0,t,v),roof.sideGuide(v,'L',t*p.part.rootGuideFraction))),guide=dist(p.rootGuide(v,1),left.glassBoundary(0));ok(edge===0&&datum===0&&root===0&&guide<1e-9,'exact interfaces');let common=0,hoodStations=0;for(let i=0;i<=n;i++)if(gs.has(key(glass.surface(i/n,0,v)))&&ws.has(key(glass.surface(i/n,0,v))))common++;for(let i=0;i<=40;i++)if(hs.has(key(hood.surface(1,i/40)))&&ws.has(key(hood.surface(1,i/40))))hoodStations++;ok(common===65&&hoodStations===(v==='A'?41:0),'real shared station points');
const l0=roof.pillar(v,'L',0),l1=roof.pillar(v,'L',1),signed=a=>a[0]-(l0[0]+(l1[0]-l0[0])*(a[2]-l0[2])/(l1[2]-l0[2]));
let pillarMax=-Infinity,glassMin=Infinity,area=0,minArea=Infinity,normalErr=0,minDot=1, minZ=Infinity,minX=Infinity,maxX=-Infinity;
const edges=new Map();
for(let i=0;
i<g.length;
i+=21){const a=Array.from(g.slice(i,i+3)),b=Array.from(g.slice(i+7,i+10)),c=Array.from(g.slice(i+14,i+17)),nn=cross(sub(b,a),sub(c,a)),len=Math.hypot(...nn);
ok(len>1e-10,'degenerate');
area+=len/2;
minArea=Math.min(minArea,len/2);
for(let j=0;
j<3;
j++){let o=i+j*7,pt=Array.from(g.slice(o,o+3)),norm=Array.from(g.slice(o+3,o+6));
ok(Array.from(g.slice(o,o+7)).every(Number.isFinite)&&dot(nn,norm)>0&&g[o+6]===1,'finite/winding/material');
normalErr=Math.max(normalErr,Math.abs(Math.hypot(...norm)-1));
minDot=Math.min(minDot,dot(nn,norm)/len);
pillarMax=Math.max(pillarMax,signed(pt));
minZ=Math.min(minZ,pt[2]);
minX=Math.min(minX,pt[0]);
maxX=Math.max(maxX,pt[0]);
const ka=key(pt),kb=key(g.slice(i+((j+1)%3)*7,i+((j+1)%3)*7+3)),e=ka<kb?ka+'|'+kb:kb+'|'+ka;
edges.set(e,(edges.get(e)||0)+1)}}let boundary=0,nonmanifold=0;
for(const n of edges.values()){if(n===1)boundary++;
if(n>2)nonmanifold++}for(let i=0;
i<w.length;
i+=7)glassMin=Math.min(glassMin,signed(Array.from(w.slice(i,i+3))));
ok(normalErr<1e-6&&minDot>.99&&nonmanifold===0&&boundary===2*(n+q)&&gs.size-edges.size+g.length/21===1,'topology/normals');
ok(pillarMax<2e-7&&glassMin>-2e-7,'linear XZ separator for triangles');
ok(minZ>=hoodMaxZ-2e-7,'hood z separation');
let sideGap=Math.min(...Object.values(sides).map(s=>minX-s.leftMaxX));
ok(sideGap>0,'side x separation');
const old=oldResults.variants[v],rawGlass=hash(w,'raw'),rawPreview=hash(pr,'raw');
const hoodOffset=dist(glass.surface(0,0,v),hood.surface(1,0));
ok(v==='A'?hoodOffset<1e-9:Math.abs(hoodOffset-.1030776406404416)<1e-9,'cowl separation');
out.variants[v]={triangles:g.length/21,uniqueVertices:gs.size,boundaryEdges:boundary,nonmanifoldEdges:nonmanifold,areaM2:area,minTriangleAreaM2:minArea,maxNormalError:normalErr,minNormalFaceDot:minDot,glassEdgeResidualM:edge,edge043ResidualM:datum,rootGuideResidualM:root,beltGuideEndpointM:guide,common044MeshStations:common,common002044Stations:hoodStations,hoodOffsetM:hoodOffset,pillarSignedXZMaxM:pillarMax,glassSignedXZMinM:glassMin,hoodZSeparationM:minZ-hoodMaxZ,sideXSeparationLowerBoundM:sideGap,rawSha256:hash(g,'raw'),quantizedFingerprint:hash(g,'quantized'),glassRawSha256:rawGlass,glassPreviewRawSha256:rawPreview,glassRawMatchesRecorded:rawGlass===old.clayGeometrySha256,glassPreviewRawMatchesRecorded:rawPreview===old.previewGeometrySha256}}
for(const fn of [()=>p.geometry(),()=>p.geometry('C'),()=>p.surface(-.1,.5,'A'),()=>p.normal(.2,NaN,'B'),()=>p.geometry('A',{uSegments:1}),()=>p.geometry('B',{vSegments:2.5})]){let r=false;try{fn()}catch{r=true}ok(r,'invalid input')}out.assertions=assertions;return out}
const report=audit(m,hash);
console.log(JSON.stringify({...report,runtime:{node:process.version,v8:process.versions.v8,arch:process.arch,platform:process.platform},sourceHashes,sourceSha256:createHash('sha256').update(readFileSync(new URL('../parts/045-r5.mjs',import.meta.url))).digest('hex'),testSha256:createHash('sha256').update(readFileSync(new URL(import.meta.url))).digest('hex'),hashEncoding:'raw little-endian Float32 stride 7; quantized signed Int32 little-endian round(component*1e6), supplementary only'}));
