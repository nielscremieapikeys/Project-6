import assert from 'node:assert/strict';
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {createHash} from 'node:crypto';
const root=resolve(process.cwd()),dir=join(root,'rebuild/04-rear-and-spoiler');
const read=p=>JSON.parse(readFileSync(join(dir,p),'utf8'));
const matrix=read('evidence/evidence-matrix.json'),integrity=read('evidence/source-integrity.json');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++};
ok(matrix.phase==='P0','phase P0');ok(matrix.scope.count===38,'38 assigned parts');ok(matrix.parts.length===38,'38 part rows');
ok(matrix.parts[0].part_id===57&&matrix.parts.at(-1).part_id===94,'part ID bounds');
ok(matrix.atlas.v3_feature_ids===45,'45 V3 feature IDs');ok(matrix.atlas.v3_crop_count===247,'247 V3 crops');
ok(matrix.source_files.V2_V3_measurements_identical===true,'V2/V3 measurement JSON identical');
ok(matrix.original_photos.length===6&&matrix.original_photos.every(x=>x.blob_matches_atlas),'six original photo blobs match ATLAS');
ok(matrix.frame_metadata.length===16,'16 frame metadata rows');ok(matrix.frame_integrity.every(x=>x.manifest_matches),'16 frame hashes match both manifests');
ok(matrix.parts.filter(x=>x.part_id>=87).every(x=>x.visibility==='not_observed'&&x.feature_ids.length===0),'spoiler parts unobserved');
ok(matrix.parts.every(x=>x.production_geometry==='not_created'&&x.design_selection==='not_permitted'),'no geometry or selection');
let observationCount=0;for(const [id,arr] of Object.entries(matrix.feature_observations)){for(const x of arr){observationCount++;ok(x.points_px.every(([a,b])=>a>=0&&a<=354&&b>=0&&b<=257),'source pixel bounds '+id);ok(x.physical_angle_deg===null&&x.physical_radius_mm===null,'no physical angle/radius '+id);for(const s of x.segments)ok(Number.isFinite(s.length_px)&&Number.isFinite(s.slope_deg),'segment data '+id);}}
ok(matrix.feature_crop_audit.length===115,'115 department crop instances');
const files=integrity.files.filter(x=>x.sha256);let hashed=0;for(const f of files){const p=join(root,f.path);ok(statSync(p).isFile(),'source exists '+f.path);const actual=createHash('sha256').update(readFileSync(p)).digest('hex');ok(actual===f.sha256,'SHA-256 '+f.path);hashed++;}
const all=[];function walk(p){for(const x of readdirSync(p,{withFileTypes:true})){const q=join(p,x.name);if(x.isDirectory())walk(q);else all.push(q)}}walk(dir);ok(!all.some(p=>['.glb','.gltf','.obj','.stl','.fbx'].some(ext=>p.toLowerCase().endsWith(ext))),'no production geometry files');
console.log(JSON.stringify({status:'PASS',checks,sha256Files:hashed,parts:matrix.parts.length,featureIds:Object.keys(matrix.feature_observations).length,observations:observationCount,cropInstances:matrix.feature_crop_audit.length},null,2));
