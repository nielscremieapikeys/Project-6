import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const root=process.env.PROJECT6_ROOT||process.cwd(),file=p=>join(root,p),read=p=>readFileSync(file(p));
const sha=b=>createHash('sha256').update(b).digest('hex');
const gitBlob=b=>createHash('sha1').update(Buffer.concat([Buffer.from('blob '+b.length+'\0'),b])).digest('hex');
let checks=0,skipped=0;const eq=(a,b,m)=>{assert.deepEqual(a,b,m);checks++},ok=(v,m)=>{assert.ok(v,m);checks++},near=(a,b,e=.02)=>{assert.ok(Math.abs(a-b)<=e,String(a)+' != '+String(b));checks++};
const atlas=JSON.parse(read('shared/references/ATLAS.json').toString('utf8'));
const matrix=JSON.parse(read('06-interior/evidence/P0-EVIDENCE-MATRIX.json').toString('utf8'));
const v3=JSON.parse(read('06-interior/evidence/V3-CONTEXT.json').toString('utf8'));
const integrity=JSON.parse(read('06-interior/evidence/SOURCE-INTEGRITY.json').toString('utf8'));
const manifest=read('shared/references/original/SHA256SUMS').toString('utf8');
const sums=Object.fromEntries([...manifest.matchAll(/^([0-9a-f]{64})\s+(.+)$/gm)].map(m=>[m[2],m[1]]));
eq(atlas.images.length,6);eq(atlas.images.reduce((s,x)=>s+x.annotations.length,0),113);
for(const im of atlas.images){const p='shared/references/original/'+im.file;if(!existsSync(file(p))){skipped++;continue;}const bytes=read(p);eq(sha(bytes),sums[im.file],im.file+' SHA256');eq(gitBlob(bytes),im.sourceBlob,im.file+' Git blob');}
const doors=atlas.images.find(x=>x.key==='doors');eq(doors.w,658);eq(doors.h,465);
const region=id=>doors.annotations.find(x=>x.id===id);eq(region('DOORS-16').confidence,'low');
function polygon(a){const p=[...a.path.matchAll(/[ML]\s*(-?[\d.]+)\s+(-?[\d.]+)/g)].map(m=>[+m[1],+m[2]]);if(a.path.trim().endsWith('Z')&&p.length>1&&p[0].every((v,i)=>v===p.at(-1)[i]))p.pop();const closed=a.path.trim().endsWith('Z'),n=closed?p.length:p.length-1,seg=[];for(let i=0;i<n;i++){const s=p[i],e=p[(i+1)%p.length],dx=e[0]-s[0],dy=e[1]-s[1];seg.push({length:Math.hypot(dx,dy),dir:Math.atan2(-dy,dx)*180/Math.PI});}const xs=p.map(x=>x[0]),ys=p.map(x=>x[1]),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);return {p,w,h,ratio:w/h,seg};}
const sh=polygon(region('DOORS-16'));eq(sh.p,[[223,180],[435,180],[476,247],[180,247]]);eq(sh.w,296);eq(sh.h,67);near(sh.ratio,4.4179,.0001);near(sh.seg[0].length,212);near(sh.seg[1].length,78.55);near(sh.seg[2].length,296);near(sh.seg[3].length,79.61);near(sh.seg[1].dir,-58.54);near(sh.seg[3].dir,57.31);
const left=polygon(region('DOORS-11')),right=polygon(region('DOORS-12'));eq([left.w,left.h],[114,174]);eq([right.w,right.h],[109,173]);near(left.ratio,.6552,.0001);near(right.ratio,.6301,.0001);
eq(matrix.parts.length,15);eq(matrix.parts.map(x=>x.partId),Array.from({length:15},(_,i)=>i+113));
for(const p of matrix.parts){eq(p.directV3FeatureIds.length,0);eq(p.physicalLengthMm,null);eq(p.physicalWidthMm,null);eq(p.physicalHeightMm,null);eq(p.physicalAnglesDeg,null);}
eq(v3.summary.frameCount,16);eq(v3.summary.featureIdCount,45);eq(v3.summary.individualCropCount,247);eq(v3.summary.interiorFeatureIds.length,0);eq(v3.summary.measurementRegister.features,263);eq(v3.summary.measurementRegister.segments,1220);eq(v3.summary.measurementRegister.corners,1001);eq(v3.summary.measurementRegister.crossViewKeys,46);
for(const c of integrity.annotatedOriginals)eq(c.matchesOriginal,true,c.path);for(const c of integrity.v3DoorCrops)eq(c.sha256Verified,true,c.path);
let svgChecked=0;for(let i=0;i<6;i++){const name=['front','side','quarter','doors','top','rear'][i],p='shared/references/annotated/'+name+'.svg';if(!existsSync(file(p))){skipped++;continue;}const m=read(p).toString('utf8').match(/data:image\/webp;base64,([^"]+)/);ok(!!m);eq(sha(Buffer.from(m[1],'base64')),sha(read('shared/references/original/'+atlas.images[i].file)));svgChecked++;}
let v3FilesChecked=0;for(const c of integrity.v3CoreFiles){if(!existsSync(file(c.path))){skipped++;continue;}eq(sha(read(c.path)),c.sha256);v3FilesChecked++;}
console.log(JSON.stringify({status:'PASS',checks,skipped,node:process.version,v8:process.versions.v8,platform:process.platform,svgEmbedsChecked:svgChecked,v3FilesChecked,parts:matrix.parts.length,v3Frames:v3.summary.frameCount,v3FeatureIds:v3.summary.featureIdCount,v3Crops:v3.summary.individualCropCount,physical3DClaims:0},null,2));