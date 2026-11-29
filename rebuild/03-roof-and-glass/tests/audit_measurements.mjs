import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const input = JSON.parse(readFileSync(new URL('../v3_feature_measurements.json', import.meta.url), 'utf8'));
const round1 = x => Math.round(x * 10) / 10;
const deg = x => x * 180 / Math.PI;
let checks = 0;
const check = (condition, message) => { checks++; if (!condition) throw new Error(message); };
const max = { segmentLengthPx:0, segmentSlopeDeg:0, pathLengthPx:0, chordPx:0, chordSlopeDeg:0, bboxWidthPx:0, bboxHeightPx:0, turnDeg:0, interiorAngleDeg:0, radiusPx:0 };
const counts = { features:input.features.length, segments:0, corners:0, finiteRadius:0, nullRadius:0, featureIds:new Set() };
for (const f of input.features) {
  const m=f.measurement, p=m.points_px, seg=m.segments, cor=m.corners;
  counts.featureIds.add(f.feature_id);
  check(f.source_size_px[0]===354 && f.source_size_px[1]===257, f.feature_id+' frame size');
  check(Array.isArray(p) && p.length>=2, f.feature_id+' points');
  check(seg.length===p.length-1, f.feature_id+' segment count');
  check(cor.length===p.length-2, f.feature_id+' corner count');
  check(m.physical_angle_deg===null && m.physical_radius_mm===null, f.feature_id+' physical values must remain unknown');
  check(m.closed===false, f.feature_id+' trace closure');
  for (const q of p) check(q.length===2 && q.every(Number.isFinite) && q[0]>=0 && q[0]<354 && q[1]>=0 && q[1]<257, f.feature_id+' point bounds');
  let pathLength=0;
  for(let i=0;i<p.length-1;i++){
    const dx=p[i+1][0]-p[i][0], dy=p[i+1][1]-p[i][1], len=Math.hypot(dx,dy), slope=deg(Math.atan2(-dy,dx)), s=seg[i];
    pathLength+=len;
    check(s.start_px[0]===p[i][0]&&s.start_px[1]===p[i][1]&&s.end_px[0]===p[i+1][0]&&s.end_px[1]===p[i+1][1],f.feature_id+' segment anchors');
    const el=Math.abs(round1(len)-s.length_px), es=Math.abs(round1(slope)-s.slope_deg);
    max.segmentLengthPx=Math.max(max.segmentLengthPx,el); max.segmentSlopeDeg=Math.max(max.segmentSlopeDeg,es);
    check(el<=0.051&&es<=0.051,f.feature_id+' segment metrics');
    check(Math.abs(s.unoriented_slope_deg-s.slope_deg)<=0.051,f.feature_id+' unoriented slope');
    counts.segments++;
  }
  const dx=p.at(-1)[0]-p[0][0],dy=p.at(-1)[1]-p[0][1], chord=Math.hypot(dx,dy), chordSlope=deg(Math.atan2(-dy,dx));
  const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),bw=Math.max(...xs)-Math.min(...xs),bh=Math.max(...ys)-Math.min(...ys);
  const pathErr=Math.abs(round1(pathLength)-m.length_px),chordErr=Math.abs(round1(chord)-m.chord_px),chordSlopeErr=Math.abs(round1(chordSlope)-m.chord_slope_deg),bwErr=Math.abs(bw-m.bbox_width_px),bhErr=Math.abs(bh-m.bbox_height_px);
  Object.assign(max,{pathLengthPx:Math.max(max.pathLengthPx,pathErr),chordPx:Math.max(max.chordPx,chordErr),chordSlopeDeg:Math.max(max.chordSlopeDeg,chordSlopeErr),bboxWidthPx:Math.max(max.bboxWidthPx,bwErr),bboxHeightPx:Math.max(max.bboxHeightPx,bhErr)});
  check(pathErr<=0.051&&chordErr<=0.051&&chordSlopeErr<=0.051&&bwErr===0&&bhErr===0,f.feature_id+' path/chord/bbox');
  check(m.index?.length_px===m.length_px&&m.index?.chord_px===m.chord_px&&m.index?.segment_count===seg.length&&m.index?.corner_count===cor.length,f.feature_id+' index');
  for(let i=1;i<p.length-1;i++){
    const a=[p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]], b=[p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]], cross=a[0]*b[1]-a[1]*b[0], dot=a[0]*b[0]+a[1]*b[1];
    // Image Y points down; this signed-turn convention is the negative Cartesian cross-product.
    const turn=deg(Math.atan2(-cross,dot)), interior=180-Math.abs(turn), c=cor[i-1];
    const et=Math.abs(round1(turn)-c.turn_deg), ei=Math.abs(round1(interior)-c.interior_angle_deg);
    max.turnDeg=Math.max(max.turnDeg,et); max.interiorAngleDeg=Math.max(max.interiorAngleDeg,ei);
    check(c.point_index===i&&c.point_px[0]===p[i][0]&&c.point_px[1]===p[i][1],f.feature_id+' corner anchor');
    check(et<=0.051&&ei<=0.051,f.feature_id+' corner angles');
    const chord3=Math.hypot(p[i+1][0]-p[i-1][0],p[i+1][1]-p[i-1][1]), radius=Math.abs(cross)>1e-9 ? Math.hypot(...a)*Math.hypot(...b)*chord3/(2*Math.abs(cross)) : null;
    if(c.local_radius_px!==null){
      check(radius!==null&&Math.abs(round1(radius)-c.local_radius_px)<=0.051,f.feature_id+' local image radius');
      max.radiusPx=Math.max(max.radiusPx,Math.abs(round1(radius)-c.local_radius_px)); counts.finiteRadius++;
    } else counts.nullRadius++;
    counts.corners++;
  }
}
check(counts.features===96,'96 feature records');
check(counts.featureIds.size===14,'14 distinct feature IDs');
check(counts.segments===341,'341 segments');
check(counts.corners===245,'245 corners');
check(counts.finiteRadius===172&&counts.nullRadius===73,'radius coverage');
const report={status:'PASS',scope:'image-space consistency only',source_main_commit:input.source_main_commit,source_measurements_git_blob_sha1:'9fc7c55d448dbad58ff18dfd356fef9e6b52c7cd',counts:{...counts,featureIds:[...counts.featureIds].sort()},max_rounded_residuals:max,rounding:'lengths/slopes/turns/interior angles/radii rounded to 0.1; accepted tolerance 0.051; exact bbox integer pixels',turn_convention:'atan2(-(dx_prev*dy_next-dy_prev*dx_next), dot) with image y increasing down',radius:'three-point circumcircle radius in pixels only; null values retained and never inferred',physical_dimensions_or_3d_angles:'not derived',checks};
console.log(JSON.stringify(report,null,2));
