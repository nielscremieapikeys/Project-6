import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../../..');
const dept=resolve(root,'rebuild/02-side-and-doors');
const pins=JSON.parse(readFileSync(resolve(dept,'evidence/source-pins.json'),'utf8'));
const data=JSON.parse(readFileSync(resolve(dept,'evidence/feature-evidence.json'),'utf8'));
const sha256=b=>createHash('sha256').update(b).digest('hex');
const gitBlob=b=>createHash('sha1').update(Buffer.from('blob '+b.length+'\0')).update(b).digest('hex');
const parseSums=s=>Object.fromEntries(s.replace(/\\n/g,'\n').split(/\r?\n/).filter(Boolean).map(l=>{const m=l.match(/^([a-f0-9]{64})\s+(.+)$/);return m?[m[2],m[1]]:[]}));
const v3s=parseSums(readFileSync(resolve(root,'shared/references/component-visibility-v3/SHA256SUMS.txt'),'utf8'));
const v2s=parseSums(readFileSync(resolve(root,'shared/references/angle-atlas-v2/SHA256SUMS.txt'),'utf8'));
const os=parseSums(readFileSync(resolve(root,'shared/references/original/SHA256SUMS'),'utf8'));
const all=[...pins.canonical_files,...pins.original_photos,...pins.v3_selected_assets,...pins.v2_reference_images];
let files=0,sha256Checked=0;
for(const p of all){
  const b=readFileSync(resolve(root,p.path));
  assert.ok(p.git_blob_sha1,p.path+' source blob pin missing');
  assert.equal(gitBlob(b),p.git_blob_sha1,p.path+' Git blob SHA-1');
  files++;
  let expected=null;
  if(p.path.startsWith('shared/references/original/')) expected=os[p.path.slice('shared/references/original/'.length)];
  if(p.path.startsWith('shared/references/component-visibility-v3/')) expected=v3s[p.path.slice('shared/references/component-visibility-v3/'.length)];
  if(p.path.startsWith('shared/references/angle-atlas-v2/')) expected=v2s[p.path.slice('shared/references/angle-atlas-v2/'.length)];
  if(expected){assert.equal(sha256(b),expected,p.path+' SHA-256');sha256Checked++}
}
let assertions=0;
const ok=(v,m)=>{assertions++;assert.ok(v,m)};
for(const x of data.instances){
  const f=x.feature;
  ok(f.points_px.length===f.segments.length+1,x.feature_id+' point/segment count');
  for(let i=0;i<f.segments.length;i++){
    const s=f.segments[i],a=f.points_px[i],b=f.points_px[i+1],dx=b[0]-a[0],dy=b[1]-a[1];
    ok(Math.abs(Math.hypot(dx,dy)-s.length_px)<.16,x.feature_id+' segment length');
    ok(Math.abs(Math.atan2(-dy,dx)*180/Math.PI-s.slope_deg)<.16,x.feature_id+' slope');
    assert.deepEqual(s.start_px,a);assert.deepEqual(s.end_px,b);
  }
  ok(f.physical_angle_deg===null&&f.physical_radius_mm===null,x.feature_id+' physical fields must remain null');
}
const rows=readFileSync(resolve(dept,'evidence/evidence-matrix.csv'),'utf8').trim().split(/\r?\n/).length-1;
assert.equal(rows,pins.expected_counts.department.evidence_rows);
console.log(JSON.stringify({status:'PASS',files_verified:files,sha256_checked:sha256Checked,feature_instances:data.instances.length,pixel_assertions:assertions,evidence_rows:rows},null,2));
