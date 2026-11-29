import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const base=path.resolve(here,'..');
const ev=JSON.parse(fs.readFileSync(path.join(base,'evidence_matrix.json')));
const vf=JSON.parse(fs.readFileSync(path.join(base,'v3_feature_measurements.json')));
const oa=JSON.parse(fs.readFileSync(path.join(base,'original_annotation_measurements.json')));
const sm=JSON.parse(fs.readFileSync(path.join(base,'source_manifest.json')));
let checks=0;
const ok=(v,m)=>{checks++;if(!v)throw Error(m)};
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const blob=b=>crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
const ids=['ROOF','COWL','GLASS-L','GLASS-R','WINDSHIELD','PILLAR-L','PILLAR-R','GLASS-SIDE-L','GLASS-SIDE-R','GLASS-TAIL-L','GLASS-TAIL-R','GLASS-REAR','SHOULDER-L','SHOULDER-R'];
ok(ev.parts.length===14,'14 parts');
ok(ev.parts.map(x=>x.part_id).join(',')==='043,044,045,046,047,048,049,050,051,052,053,054,055,056','part IDs');
ok(vf.features.length===96,'96 feature observations');
ok(ev.v3.segment_count===341&&ev.v3.corner_count===245,'segment/corner totals');
ok(ev.v3.feature_ids.join(',')===ids.join(','),'feature IDs');
ok(ev.frames.length===16&&ev.frames.every((x,i)=>x.azimuth_deg===i*22.5),'16 frame azimuths');
ok(oa.annotations.length===44,'44 original annotations');
ok(ev.geometry_files.length===0,'no geometry');
for(const p of ev.parts){
  ok(p.physical_dimensions_mm===null&&p.physical_angles_deg===null&&p.physical_radii_mm===null,'physical fields null '+p.part_id);
  ok(p.hidden_zones.length&&p.unknowns.length&&p.interfaces.length,'uncertainty/interfaces '+p.part_id);
  ok(p.original_annotation_refs.length,'original evidence '+p.part_id);
}
for(const f of vf.features){
  ok(ids.includes(f.feature_id),'known feature');
  ok(f.measurement.physical_angle_deg===null&&f.measurement.physical_radius_mm===null,'physical projection fields null');
  ok(f.measurement.points_px.every(p=>p[0]>=0&&p[0]<354&&p[1]>=0&&p[1]<257),'V3 pixel bounds');
  ok(f.measurement.segments.length===f.index.segment_count,'segment index match');
  ok(f.measurement.corners.length===f.index.corner_count,'corner index match');
  ok(!!f.crop_sha256&&!!f.crop_blob_sha1,'canonical crop pin');
}
for(const a of oa.annotations){
  ok(a.derived_image_space.anchors.every((p,i)=>p.n===i+1&&p.point_px[0]>=0&&p.point_px[0]<=a.photo_size_px[0]&&p.point_px[1]>=0&&p.point_px[1]<=a.photo_size_px[1]),'original anchor numbering/bounds '+a.annotation_id);
}
const arg=process.argv.indexOf('--repo-root');
const pre=process.argv.indexOf('--preview-root');
if(arg>=0||pre>=0){
  const root=path.resolve(process.argv[(arg>=0?arg:pre)+1]);
  const preview=pre>=0;
  const read=p=>fs.readFileSync(path.join(root,p));
  const ref=p=>sm.files.find(x=>x.path===p);
  if(preview){
    const ab=read('atlas.json'),mb=read('v3/measurements.json');
    ok(blob(ab)===ref('shared/references/ATLAS.json').blob_sha1,'preview Atlas blob');
    ok(blob(mb)===ref('shared/references/component-visibility-v3/measurements.json').blob_sha1,'preview measurements blob');
    const at=JSON.parse(ab),pi=JSON.parse(read('v3/component_visibility_index.json'));
    for(const p of sm.original_photos)ok(sha(read(path.basename(p.path)))===p.sha256,'original photo SHA256 '+p.photo_key);
    for(const a of oa.annotations){
      const im=at.images.find(x=>x.key===a.photo_key);
      const an=im.annotations.find(x=>x.id===a.annotation_id);
      ok(!!an&&an.path===a.raw_svg_path,'Atlas trace '+a.annotation_id);
    }
    for(const f of vf.features){
      const r=pi.feature_index[f.feature_id].find(x=>x.frame===f.frame);
      ok(!!r,'preview feature '+f.feature_id+' frame '+f.frame);
      ok(r.segment_count===f.measurement.segments.length&&r.corner_count===f.measurement.corners.length&&Math.abs(r.path_length_px-f.measurement.length_px)<0.02,'preview index metrics '+f.feature_id+' frame '+f.frame);
      ok(read('v3/'+r.file).length>0,'preview crop exists '+f.feature_id+' frame '+f.frame);
    }
    for(const f of ev.frames){
      const n=String(f.frame).padStart(2,'0');
      for(const p of ['v3/source/frame_'+n+'.webp','v3/clean_source/clean_'+n+'.webp','v3/overview/frame_'+n+'_large.webp','v3/component_sheets/frame_'+n+'_component_visibility.webp'])ok(read(p).length>0,'preview frame asset '+p);
    }
  } else {
    for(const f of sm.files){
      const b=read(f.path);
      ok(blob(b)===f.blob_sha1,'source blob '+f.path);
    }
    for(const p of sm.original_photos){
      const b=read(p.path);
      ok(sha(b)===p.sha256,'original photo SHA256 '+p.photo_key);
      ok(blob(b)===p.blob_sha1,'original photo Git blob '+p.photo_key);
    }
    for(const p of sm.v3_crops){
      const b=read(p.path);
      ok(sha(b)===p.sha256,'canonical crop SHA256 '+p.path);
      ok(blob(b)===p.blob_sha1,'canonical crop blob '+p.path);
    }
    for(const f of sm.v3_frames){
      for(const k of ['source','clean','overview','component_sheet']){
        const x=f[k],b=read(x.path);
        ok(sha(b)===x.sha256,'V3 SHA256 '+x.path);
        ok(blob(b)===x.blob_sha1,'V3 Git blob '+x.path);
      }
    }
    const at=JSON.parse(read('shared/references/ATLAS.json'));
    const mm=JSON.parse(read('shared/references/component-visibility-v3/measurements.json'));
    for(const f of vf.features){
      const rec=mm.frames.find(x=>x.frame===f.frame).features.find(x=>x.feature_id===f.feature_id);
      ok(JSON.stringify(rec.points_px)===JSON.stringify(f.measurement.points_px),'canonical points '+f.feature_id+' '+f.frame);
      ok(JSON.stringify(rec.segments)===JSON.stringify(f.measurement.segments),'canonical segments '+f.feature_id+' '+f.frame);
      ok(JSON.stringify(rec.corners)===JSON.stringify(f.measurement.corners),'canonical corners '+f.feature_id+' '+f.frame);
    }
    for(const a of oa.annotations){
      const im=at.images.find(x=>x.key===a.photo_key);
      const an=im.annotations.find(x=>x.id===a.annotation_id);
      ok(!!an&&an.path===a.raw_svg_path,'canonical original trace '+a.annotation_id);
    }
  }
}
console.log(JSON.stringify({status:'PASS',checks,parts:ev.parts.length,featureObservations:vf.features.length,segments:ev.v3.segment_count,corners:ev.v3.corner_count,originalAnnotations:oa.annotations.length,overlays:fs.readdirSync(path.join(base,'overlays')).length,mode:pre>=0?'preview':arg>=0?'full-clone':'matrix-only'}));
