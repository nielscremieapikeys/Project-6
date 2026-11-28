# R5 — front 008 and IF01/IF07 studies

Main b2437ceb609b26da07320d5aa2a6b4fa5fde718e; own parent 46e0e1f5daf5e2ec07632f15e60e90468e2f36dd. WORK_RELEASE_R5, R4_COORDINATOR_REVIEW, TECHNICAL_GATE_R4, USER_APPROVALS_R1/R4, CONCURRENCY, PROGRESS and latest coordinator PR #19 comment consulted. Main-only changes coordination documents/gates/metadata, no changed active source contract. 21/150 user-approved, 5 active. Existing reviewed 007 A/B and R4 miter remain byte-identical; neither 008 nor R5 bevel inherits approval. No variant selection, no technical activation.

## 008
Exact mirrored 007 A/B using shared mirrorMesh, flips X position/normal and triangle winding; real 004-r2/006 datum validated. 384 triangles each, 384 open boundary edges each (ribbon, not closed cavity), zero nonmanifold and orientation errors. 193 contour stations per variant and 3 ribbon widths each: mirror error 0 m; offset error <=1.126e-16 m against actual 004-r2 surface UV. Min normal dot .99999986. No cut, lamp, depth, physical opening, selection or modification of existing panels. Unknown final cut/depth/lamp dimensions null. Actual front CPU depth-buffer render in four views, amber guide only; no calibrated camera or production PBR. Compact thumbnail:

![R5 technical preview](renders/aperture-r5-thumb.webp)

## IF01 hood/diagonal independent bevel study
Separate non-active candidate, nominal 4mm Y offset, 0.5mm inward lateral bevel hypothesis on each mating inner edge; smooth blend in UV only on inner/wall positions, unchanged exterior triangles and normals/tone. 13,248 exterior triangles exactly preserved, three closed oriented meshes; 0 nonmanifold edges; 0 winding errors; 20,402 sampled absolute normal projections 3.614395–3.917042mm, not a physical minimum wall thickness proof. R4 cheek miter checked again: 0.409603mm sampled minimum; no approval transfer or waiver.

| Pair | Old strict | Candidate strict | Old coplanar positive-area | Candidate coplanar positive-area |
|---|---:|---:|---:|---:|
| 002/003-r3 | 105 | 147 | 384 | 0 |
| 002/004-r2 | 105 | 147 | 288 | 0 |
| 003-r3/005-r2 | 707 | 0 (bevel + R4 miter) | 0 | 392 |
| 004-r2/006 | 707 | 0 (bevel + R4 miter) | 0 | 392 |

All 196 detected strict edge hits per new hood join lie within 1.611e-7m (0.162 micrometre) of analytical exterior seam; max vertical depth similar. This supports a Float32 tessellation-edge explanation, not a certified zero-interference result. Old strict roles reproduced; new counts include wall/wall 93, outer/wall 54 each. No tolerance waiver. Need exact predicates/shared quantized edge strategy compatible with preserved exterior bytes, physical joint criterion and separate review. Candidate fails strict-crossing gate; retain it as evidence, not a fix or chosen replacement. Self scan strict/coplanar zero on all three bevel candidates and both R4 miter cheeks, original cheeks 69 strict each. Positive-area coplanar 392 per cheek remains intended shared wall contact pending engineering decision. Sampled dual-ray parity 0/132 inward centroids shared for old/new hood joins; 0/180 each combined bevel/miter cheek. No exhaustive containment or exact solid proof. Tolerance-based triangle checks with synthetic controls, EPS 1e-7m, not complete collision certification. Original approved bytes unchanged.

## IF07/11 pinned actual wheels
Read-only reviewed #14 095 + 096 sources at 8ede406e4649a6d9e3aefe27e3cf7f7bf948dfd3; exact Git blobs in JSON. 095 4096 and 096 13056 triangles per side. All actual local vertex occurrences checked at 21 hypothetical poses per side (7 yaw angles and 3 heave values), transformed into vehicle frame around provisional rim center. 096 placement at that same center is explicitly a mock mounting assumption. All 2,161,152 vertex occurrences inside nominal tire-cylinder proxy. Min separation of hood AABB vs actual transformed mesh AABB 90.283mm rim, 130.201mm hub; lower bounds for sampled positions, not continuous collision test or real tire clearance. 002 unchanged: ±30° inward/+50mm produces 27/28 possible triangles and 42 vertex occurrences each; ±35°/ +50mm 45/46 and 78 each. Actual tire, 097, steering pivot, arch shell 019/020 unavailable in pinned R4 snapshot; no fabricated later sources or final arch. Coordinate actual wheel/steer/arch with 05/08/Shared. No actual collision-free claim.

## Reproducibility
14 front source pins verified locally (see test), actual 095/096 blobs verified, native Node v22.16.0 V8 12.4.254.21-node.26 and v24.11.1 V8 13.6.233.10-node.28 both ran R5 test successfully. All 13 reported raw mesh hashes match between these runtimes; seven quantized 1e-5 fingerprints match as supplemental comparisons only. Existing source hashes not replaced. Native wheel cross-test, Python intersection scan and CPU render completed. Chromium 144 timed out, no browser/GPU production check. Earlier full npm suite not rerun in this reconstructed source snapshot. Commands from root:
```sh
mkdir -p /tmp/front-r5-buffers
EXPORT_DIR=/tmp/front-r5-buffers node 01-front/tests/roadster-r5.mjs
node24 01-front/tests/roadster-r5.mjs # use actual Node 24.11.1 binary
node 01-front/tests/wheels-cross-r5.js /path/to/pinned/095.js /path/to/pinned/096-r4.js
python 01-front/tests/hood-intersections-r5.py /tmp/front-r5-buffers
python 01-front/renders/aperture-r5.py /tmp/front-r5-buffers /tmp/front-r5.png
```
Python numpy/scipy/numba/Pillow, DejaVu Sans. Preview thumbnail separately downsampled 350x210, WebP quality45. Full generated PNG hash and all model hashes in tests/review-r5-results.json. All new committed test/model script blobs match tested local Git blob hashes. No external source committed, no other map changes, no merge/deploy. 008 remains new candidate; IF01 and IF07 technical gates remain open.
