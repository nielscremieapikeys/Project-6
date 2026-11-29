import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
const root=process.cwd(),dept=resolve(root,'rebuild/02-side-and-doors');
const ev=JSON.parse(readFileSync(resolve(dept,'evidence/feature-evidence.json'),'utf8'));
const pins=JSON.parse(readFileSync(resolve(dept,'evidence/source-pins.json'),'utf8'));
const ann=JSON.parse(readFileSync(resolve(dept,'evidence/original-photo-annotations.json'),'utf8'));
const sha=b=>createHash('sha1').update(Buffer.concat([Buffer.from('blob '+b.length+'\\0'),b])).digest('hex');
let assertions=0;const ok=(v,m)=>{assertions++;assert.ok(v,m)};
for(const p of [...pins.canonical_files,...pins.original_photos,...pins.v3_selected_assets,...pins.v2_reference_images]){const b=readFileSync(resolve(root,p.path));ok(sha(b)===p.git_blob_sha1,'Git blob '+p.path)}
let segs=0,corners=0;for(const x of ev.instances){const f=x.feature;ok(f.points_px.length===f.segments.length+1,'point/segment count '+x.feature_id);for(let i=0;i<f.segments.length;i++){const s=f.segments[i],a=f.points_px[i],b=f.points_px[i+1],dx=b[0]-a[0],dy=b[1]-a[1];ok(Math.abs(Math.hypot(dx,dy)-s.length_px)<.16,'segment length '+x.feature_id);ok(Math.abs(Math.atan2(-dy,dx)*180/Math.PI-s.slope_deg)<.16,'segment slope '+x.feature_id);ok(JSON.stringify(s.start_px)===JSON.stringify(a)&&JSON.stringify(s.end_px)===JSON.stringify(b),'segment anchors '+x.feature_id);segs++}for(const c of f.corners){ok(Math.abs(c.interior_angle_deg-(180-Math.abs(c.turn_deg)))<1e-8,'corner angle '+x.feature_id);corners++}ok(f.physical_angle_deg===null&&f.physical_radius_mm===null,'physical values must remain null '+x.feature_id);const crop=readFileSync(resolve(root,x.crop_path));ok(sha(crop)===x.crop_blob_sha1,'crop blob '+x.crop_path)}
ok(ev.instances.length===101,'101 instances');ok(segs===365,'365 segments');ok(corners===264,'264 corners');ok(ann.images.length===6,'six original photos');
for(const im of ann.images){const b=readFileSync(resolve(root,'shared/references/original',im.file));ok(sha(b)===im.git_blob_sha1&&im.git_blob_sha1===im.expected_atlas_blob_sha1,'original photo '+im.file)}
console.log(JSON.stringify({status:'PASS',assertions,instances:ev.instances.length,segments:segs,corners,originalPhotos:ann.images.length},null,2));
