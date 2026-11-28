# R4 — front 007, IF-01 miter, 019/020 envelope
Main a8e92d031c35927de93f768430dc96f48f84b41a; branch parent 991b06ebe39546166e5e10a76c296e9538bf9941. WORK_RELEASE_R4, R3_COORDINATOR_REVIEW, USER_APPROVALS_R1, CONCURRENCY, PROGRESS and latest coordinator #19 comment read. Main-only diff contains coordinator release/metadata/gates, not technical dependencies or active source. Independent study on pinned baseline permitted. All old 14 source/register blobs checked against previous exact Git hashes; original 001–006 source files untouched. 004-r2/006 user-approved snapshots unchanged, not technically activated. New studies not user-approved. No merge/deploy.

## 007 — candidate A/B
parts/007-r1.js builds two separate open contour ribbons on actual 003-r3.surface(u,v), using source datums from 001,002,003-r3,005-r2. Original front photo 275x169 verified SHA256 7c779199e507dc19d1ce5c5e3c0e20e5ac2a446f2237a851c93f95b27ba3e32c. The visible slanted light wedge suggests a narrow swept shape (A) or broader shape (B). UV vertices are hypotheses, not photo-derived calibrated dimensions. 192 contour intervals / 384 triangles each, finite normals, positive area, closed analytic contour and two open ribbon edges (384 boundary edges, no nonmanifold edges). Guide deliberately offset 1.5 mm along surface normal for review, not a hole, depth, lighting device or approved panel. A bounding box about 84 x 65 x 165 mm, B 121 x 88 x 217 mm (XYZ world bounding boxes, not physical opening dimensions). Both retained. No cuts. 008–018 not started. Final aperture dimensions, physical recess and lamp interfaces null.

![Compact R4 actual CPU render](renders/aperture-r4-compact.webp)

Four actual mesh views on the 001–006 candidate assembly plus original front photo, existing R2 GGX CPU shader and descriptor from the earlier pinned #12 R1 material prototype. Amber is a debug contour, not paint/lamp. Camera uncalibrated, not production WebGL, no whole car. Guide is visible in all four views, fine at full size; compact thumbnail is reduced. Reproduction uses exact R2 descriptor export; no production binding.

## IF-01 separate miter candidate
parts/if01-miter-r4.js keeps 003-r3/004-r2 mesh buffers unmodified; modifies only 005-r2 and mirrored 006 candidate interior and walls by smoothstep blend of offset from -Y .004 m at shared edge to +X .004 m at left cheek v=.38, mirrored right. Recalculated changed internal face normals. Original modules untouched. An initial inward-normal blend iteration retained 58 self-crossing pairs; the submitted coordinate-blend engineering candidate removes those detections. No selection of user design variants. 23,520 exterior triangles across four panels byte-for-byte preserved (including normal/tone). Four meshes closed by exact vertex edge multiplicity, 0 boundary/nonmanifold edges, all normals finite/unit, positive areas. Sampled projected thickness 0.409603–4.000000 mm over 3663 grid nodes, exact common inner seam. This is projection along local exterior normal, not minimum solid thickness everywhere; small minimum and variable thickness require assessment.

| Pair | Strict before | Strict candidate | Coplanar positive-area candidate |
|---|---:|---:|---:|
| 003-r3 / 005-r2-miter | 707 | 0 | 392 |
| 004-r2 / 006-miter | 707 | 0 | 392 |
| 002 / 003-r3 | 105 | 105 | 384 |
| 002 / 004-r2 | 105 | 105 | 288 |

Self tests on actual cheek meshes: strict 69 each before, 0 each after; diagonals 0; coplanar self positive-area 0 in six tested meshes. 392 candidate coplanar pairs are exclusively shared wall-v1/wall-v0, geometrically intended common mating contact with identical inner/outer seam stations, not a blanket overlap waiver. Prior interior witness no longer inside both; 180 inward triangle-centroid probes per paired case: old 2 shared interior, new 0. Tolerance-based strict edge-triangle and coplanar SAT, spatial AABB broad phase, dual ray-parity samples; not robust exact predicates, exhaustive volume/containment, production collision or full-car self-check. 002/diagonal problem unchanged; no approved hood correction. Old 004-r1/006 remains incompatible. Candidate gate remains review-only; exact geometry hashes in tests/review-r4-results.json. Need tolerance/physical joint decision, wall thickness acceptance and independent review.

## 019/020 IF-07/11 interface only
parts/arch-envelope-r4.js uses actual 095 frame from pinned #14 3237d31e56ab947e9d306ea9d70cea62ad7a9955 blob 92ef1883562fcfbb90cadf9f9dea20f81b271392. Actual 4096-triangle rim each side checked against nominal cylinder at zero steer/heave. 21 states/side, seven yaw angles ±35/30/15/0°, heave -50/0/+50 mm, optional 10 mm envelope padding (hypotheses from 05 R3). No actual tire, wheel-arch or suspension model; no physical clearance claim. 002 actual buffer reproduced 08 R3 30° inward/+50 mm: 27/28 possible triangle bounds and 42 inside vertex occurrences each side. At 35° inward/+50 mm 45/46 possible, 78 vertex occurrences each; at 35° inward/zero 4 possible each, no inside vertex. Left sampled AABB X [-1.125356,-.504644], Y [-.05,.768], Z [-1.790767,-1.031233] m; right mirrored. 10 mm padding extends to |X|1.139283 and Y=.778, lower Y=-.06 (below ground, hypothesis only). No guessed final arch/cut or clearance. 043 actual reviewed pin cross-test rerun: A datum max 1.11e-16 m, B intentional 103.078 mm cowl study, no choice. Share envelope/hood conflict with 05/08/Shared; separate actual closed joint candidate from Assembly active manifest.

## Reproducibility
Node 22.16.0: npm test (13 scripts) exit 0; optional 095 and 043 cross tests exit 0, Python intersection and CPU render exit 0. Exact source blob check for all new tested scripts against local hashes. This is local source-snapshot testing, not complete repo CI or GPU verification.
```sh
npm test
node 01-front/tests/arch-envelope-r4.js /path/to/pinned/095.js
node 01-front/tests/roof-interface-r3.js /path/to/pinned/043-study-r2.mjs
# read-only material prototype from R2 pinned #12 next to checkout for exporter
mkdir -p /tmp/front-r4
node 01-front/renders/review-r2-export.mjs /tmp/front-r4
node 01-front/renders/export-r4.mjs /tmp/front-r4
python 01-front/tests/miter-intersections-r4.py /tmp/front-r4
python 01-front/renders/aperture-r4.py /tmp/front-r4 /tmp/front-r4.png shared/references/original/roadster-front-photo.webp
```
Python requires numpy/scipy/numba/Pillow and DejaVuSans. No external source committed. Results are diagnostics; 007 A/B and miter are new review candidates, no inherited approval. 019/020 only interface study; no new active ID.
