import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),base=path.resolve(here,'..');
const ev=JSON.parse(fs.readFileSync(path.join(base,'evidence_matrix.json')));
const sm=JSON.parse(fs.readFileSync(path.join(base,'source_manifest.json')));
let checks=0;const ok=(v,m)=>{checks++;if(!v)throw Error(m)};
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const blob=b=>crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
const ids=['ROOF','COWL','GLASS-L','GLASS-R','WINDSHIELD','PILLAR-L','PILLAR-R','GLASS-SIDE-L','GLASS-SIDE-R','GLASS-TAIL-L','GLASS-TAIL-R','GLASS-REAR','SHOULDER-L','SHOULDER-R'];
ok(ev.parts.length===14,'14 parts');
ok(ev.parts.map(x=>x.part_id).join(',')==='043,044,045,046,047,048,049,050,051,052,053,054,055,056','part IDs');
ok(ev.v3.crop_count===96&&ev.v3.segment_count===341&&ev.v3.corner_count===245,'feature/segment/corner totals');
ok(ev.v3.feature_ids.join(',')===ids.join(','),'feature IDs');
ok(ev.frames.length===16&&ev.frames.every((x,i)=>x.azimuth_deg===i*22.5),'16 azimuth frames');
ok(ev.geometry_files.length===0,'no geometry');
for(const p of ev.parts){ok(p.physical_dimensions_mm===null&&p.physical_angles_deg===null&&p.physical_radii_mm===null,'physical values null '+p.part_id);ok(p.hidden_zones.length&&p.unknowns.length&&p.interfaces.length,'uncertainty/interface record '+p.part_id);ok(p.original_annotation_refs.length,'original refs '+p.part_id)}
const arg=process.argv.indexOf('--repo-root'),pre=process.argv.indexOf('--preview-root');
if(pre>=0){
 const root=path.resolve(process.argv[pre+1]),read=p=>fs.readFileSync(path.join(root,p));
 const atBytes=read('atlas.json'),mBytes=read('v3/measurements.json');
 const ref=p=>sm.files.find(x=>x.path===p);
 ok(blob(atBytes)===ref('shared/references/ATLAS.json').blob_sha1,'preview Atlas Git blob');
 ok(blob(mBytes)===ref('shared/references/component-visibility-v3/measurements.json').blob_sha1,'preview measurements Git blob');
 const at=JSON.parse(atBytes),mm=JSON.parse(mBytes),pi=JSON.parse(read('v3/component_visibility_index.json'));
 for(const p of sm.original_photos)ok(sha(read(path.basename(p.path)))===p.sha256,'original SHA256 '+p.photo_key);
 for(const p of ev.parts)for(const a of p.original_annotation_refs){const im=at.images.find(x=>x.key===a.photo_key);ok(!!im?.annotations.find(x=>x.id===a.annotation_id),'Atlas annotation '+a.annotation_id)}
 let count=0,segments=0,corners=0;
 for(const id of ids)for(const r of pi.feature_index[id]||[]){
  const f=mm.frames.find(x=>x.frame===r.frame)?.features.find(x=>x.feature_id===id);ok(!!f,'measurement '+id+' frame '+r.frame);
  ok(f.points_px.every(p=>p[0]>=0&&p[0]<354&&p[1]>=0&&p[1]<257),'pixel bounds '+id+' frame '+r.frame);
  ok(f.physical_angle_deg===null&&f.physical_radius_mm===null,'physical null '+id+' frame '+r.frame);
  ok(f.segments.length===r.segment_count&&f.corners.length===r.corner_count,'index counts '+id+' frame '+r.frame);
  ok(Math.abs(f.length_px-r.path_length_px)<0.02,'index length '+id+' frame '+r.frame);
  ok(read('v3/'+r.file).length>0,'preview crop '+id+' frame '+r.frame);
  count++;segments+=f.segments.length;corners+=f.corners.length;
 }
 ok(count===96&&segments===341&&corners===245,'preview evidence totals');
 for(const f of ev.frames){const n=String(f.frame).padStart(2,'0');for(const p of ['v3/source/frame_'+n+'.webp','v3/clean_source/clean_'+n+'.webp','v3/overview/frame_'+n+'_large.webp','v3/component_sheets/frame_'+n+'_component_visibility.webp'])ok(read(p).length>0,'preview asset '+p)}
 console.log(JSON.stringify({status:'PASS',mode:'preview',checks,parts:ev.parts.length,features:count,segments,corners,originalPhotos:sm.original_photos.length}));
} else {
 const vf=JSON.parse(fs.readFileSync(path.join(base,'v3_feature_measurements.json'))),oa=JSON.parse(fs.readFileSync(path.join(base,'original_annotation_measurements.json')));
 ok(vf.features.length===96&&oa.annotations.length===44,'full evidence files');
 for(const f of vf.features){ok(ids.includes(f.feature_id),'known feature');ok(f.measurement.physical_angle_deg===null&&f.measurement.physical_radius_mm===null,'physical null');ok(f.measurement.points_px.every(p=>p[0]>=0&&p[0]<354&&p[1]>=0&&p[1]<257),'V3 bounds');ok(f.measurement.segments.length===f.index.segment_count&&f.measurement.corners.length===f.index.corner_count,'measurement/index match')}
 for(const a of oa.annotations)ok(a.derived_image_space.anchors.every((p,i)=>p.n===i+1&&p.point_px[0]>=0&&p.point_px[0]<=a.photo_size_px[0]&&p.point_px[1]>=0&&p.point_px[1]<=a.photo_size_px[1]),'original anchors '+a.annotation_id);
 if(arg>=0){
  const root=path.resolve(process.argv[arg+1]),read=p=>fs.readFileSync(path.join(root,p)),ref=p=>sm.files.find(x=>x.path===p);
  for(const f of sm.files)ok(blob(read(f.path))===f.blob_sha1,'source blob '+f.path);
  const at=JSON.parse(read('shared/references/ATLAS.json')),mm=JSON.parse(read('shared/references/component-visibility-v3/measurements.json'));
  for(const p of sm.original_photos){const b=read(p.path);ok(sha(b)===p.sha256&&blob(b)===p.blob_sha1,'original hash '+p.photo_key)}
  for(const p of sm.v3_crops){const b=read(p.path);ok(sha(b)===p.sha256&&blob(b)===p.blob_sha1,'crop hash '+p.path)}
  for(const f of sm.v3_frames)for(const k of ['source','clean','overview','component_sheet']){const x=f[k],b=read(x.path);ok(sha(b)===x.sha256&&blob(b)===x.blob_sha1,'frame hash '+x.path)}
  for(const f of vf.features){const x=mm.frames.find(y=>y.frame===f.frame).features.find(y=>y.feature_id===f.feature_id);ok(JSON.stringify(x.points_px)===JSON.stringify(f.measurement.points_px)&&JSON.stringify(x.segments)===JSON.stringify(f.measurement.segments)&&JSON.stringify(x.corners)===JSON.stringify(f.measurement.corners),'canonical measurements '+f.feature_id+' '+f.frame)}
  for(const a of oa.annotations){const im=at.images.find(x=>x.key===a.photo_key),x=im.annotations.find(x=>x.id===a.annotation_id);ok(!!x&&x.path===a.raw_svg_path,'canonical annotation '+a.annotation_id)}
 }
 const overlayCount=fs.readdirSync(path.join(base,'overlays')).length;ok(overlayCount===22,'22 overlays');
 console.log(JSON.stringify({status:'PASS',mode:arg>=0?'full-clone':'matrix-only',checks,parts:ev.parts.length,features:vf.features.length,segments:ev.v3.segment_count,corners:ev.v3.corner_count,originalAnnotations:oa.annotations.length,overlays:overlayCount}));
}
