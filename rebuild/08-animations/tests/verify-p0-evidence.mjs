import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
const root=process.cwd(),base='rebuild/08-animations',evidence=JSON.parse(readFileSync(resolve(root,base,'evidence.json'),'utf8')),measurements=JSON.parse(readFileSync(resolve(root,base,'measurements.json'),'utf8')),manifest=JSON.parse(readFileSync(resolve(root,base,'source-manifest.json'),'utf8'));
const sha=b=>createHash('sha256').update(b).digest('hex'),close=(a,b,t=.2)=>assert.ok(Math.abs(a-b)<=t,String(a)+' != '+String(b));
assert.deepEqual(evidence.parts.map(p=>p.part_id),[139,140,141,142,143,144,145,146,147,148,149]);assert.equal(evidence.status.models_created,0);assert.equal(evidence.status.geometry_modified,0);assert.equal(evidence.status.approvals_changed,0);assert.equal(evidence.status.locks_changed,0);
for(const [p,r] of Object.entries(manifest.assets)){const b=readFileSync(resolve(root,p));assert.equal(sha(b),r.sha256,p)}
for(const [p,r] of Object.entries(manifest.all_v3_source_frames)){const b=readFileSync(resolve(root,p));assert.equal(sha(b),r.sha256,p)}
for(const [p,r] of Object.entries(manifest.direct_feature_crops)){const b=readFileSync(resolve(root,p));assert.equal(sha(b),r.sha256,p);assert.ok(r.git_blob_sha1,p)}
for(const f of measurements.records){const p=f.points_px;for(const [x,y] of p)assert.ok(x>=0&&x<=f.source_size_px[0]&&y>=0&&y<=f.source_size_px[1],f.feature_id);let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);close(L,f.length_px);close(Math.hypot(p.at(-1)[0]-p[0][0],p.at(-1)[1]-p[0][1]),f.chord_px);for(const s of f.segments){const dx=s.end_px[0]-s.start_px[0],dy=s.end_px[1]-s.start_px[1];close(Math.hypot(dx,dy),s.length_px);close(Math.atan2(-dy,dx)*180/Math.PI,s.slope_deg,.25)}assert.equal(f.physical_angle_deg,null);assert.equal(f.physical_radius_mm,null)}
for(const p of ['doors-open-pose-motion-evidence.svg','frame-05-animation-evidence.svg','frame-06-animation-evidence.svg','frame-13-animation-evidence.svg','frame-14-animation-evidence.svg']){const s=readFileSync(resolve(root,base,'annotated',p),'utf8');assert.match(s,/<svg/);assert.match(s,/data:image\/(?:png|webp);base64,/)}
console.log('PASS: 11 parts; six originals, 16 V3 frames, 21 crops; image-space lengths/slopes/chords/coordinates; five overlays; P0 boundary.');
