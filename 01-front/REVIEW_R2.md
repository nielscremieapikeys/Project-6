# R2 follow-up — front review PR #19

Main 6935add687bb14f035bc51cadfe1a18b515ba248; parent own branch 32ad259556d91fafc72e79abf88fb57a5c854b70. Read REVIEW_INTAKE_R1_R2, PROGRESS, CONCURRENCY R2, WORK_RELEASE_R1 and coordinator comment on PR #19. Main-only changes are coordinator review docs and independent review gate scripts; no front, approval, reference or shared technical changes. No merge/reset, only additive own-scope evidence. Existing 001–006 geometry byte-identical to R1 (all 14 part/register blobs checked previously, model JS blobs rechecked now; SHA-256 meshes all seven unchanged).

## Executed tests

Node 22.16.0: npm test executed again with 9 historical, R1 seam and R2 shell diagnostic scripts, exit 0 (11/11 scripts; NOT a clean shell-geometry gate). R1: 1006 analytic samples, 0 m G0 at 004-r2/006, 99 identical Float32 seam vertices, 30.88117 degrees max normal angle, 89.493 mm old tipgap. Actual geometry outputs: seven hashes unchanged; all listed in tests/review-r2-results.json.

New shell check uses actual full closed meshes, a 40 mm spatial grid / AABB broad phase, triangle SAT including in-plane separating axes with 0.1 micrometre numerical epsilon, and strict segment-triangle interior crossing (relative barycentric and segment threshold 1e-6). Synthetic tests for crossing, edge-only contact and disjoint coplanar faces passed. Counts are triangle pairs, not unique physical points, penetration depths, or volumes. Includes 20 distinct pairs across old 004 + pending 006 comparison and new candidate assembly; the active 001–005 pairs are a subset. Closed-shell containment, self-intersection, robust exact predicates and physical joint clearance remain untested.

| Pair | SAT contacts (incl. touch) | Strict crossings |
|---|---:|---:|
| 001/002 | 453 | 0 |
| 001/003-r3 | 95 | 0 |
| 001/004 | 26 | 0 |
| 001/005-r2 | 0 | 0 |
| 001/006 | 0 | 0 |
| 002/003-r3 | 3666 | 105 |
| 002/004 | 2790 | 0 |
| 002/005-r2 | 0 | 0 |
| 002/006 | 0 | 0 |
| 003-r3/004 | 0 | 0 |
| 003-r3/005-r2 | 3873 | 707 |
| 003-r3/006 | 0 | 0 |
| 004/005-r2 | 0 | 0 |
| 004/006 | 1824 | 517 |
| 005-r2/006 | 0 | 0 |
| 001/004-r2 | 95 | 0 |
| 002/004-r2 | 3571 | 105 |
| 003-r3/004-r2 | 0 | 0 |
| 004-r2/005-r2 | 0 | 0 |
| 004-r2/006 | 3873 | 707 |

Critical: candidate 004-r2/006 still has 707 strict crossing triangle pairs, mirrored by already-approved 003-r3/005-r2. Hood/003-r3 and hood/004-r2 each 105. Original 004 with pending 006 has 517. The analytical G0 criterion is necessary but not enough for thick shells. Example: 004-r2 triangle 80 intersects 006 triangle 2 near [0.6458333,0.4732068,-2.2322994] (centroid of first triangle in m, not exact intersection coordinate). Full diagnostic script prints example indices and positions. Do not repair approved shells without explicit new revision authorization; propose trimming/mitering underside/side walls while keeping visible outer G0 datum; require tolerance and acceptance criteria from coordinator/shared. NO geometry change in this PR.

## Actual material prototype and rendering

Read-only PR #12 pinned head 3482ffc3b5f06e388829da080b6774d766526d8e, 07-materials/parts/128-silver.mjs Git blob 1ea49b55d6003434745a2db44935209384327449 exact local hash. Actual resolveDraw accepted all 7 buffers; descriptor and baseline exported directly. This is an opt-in review, not a production shader substitution. All render panels use actual Float32 triangle positions, interpolated normals, vertex tone, CPU z-buffer, GGX distribution/Smith visibility/Schlick Fresnel, two studio lights, approximate environment reflection and clearcoat, fixed tone mapping. Backfaces are face-forwarded for this preview, so it does not validate winding/culling; no antialiasing, shadows or ray tracing. Local Chromium WebGL attempt failed with ERR_BLOCKED_BY_ADMINISTRATOR, hence no WebGL validation. Python NumPy/Numba/Pillow offline render completed, eight nonempty mesh views at 275x169; full output SHA-256 in JSON. Compact 480x350 review sheet is an actual downsampled WebP, exact git blob verified. Camera orthographic: direction [0,.16,-1], center [0,.47,-1.87], width 2.36 m; three-quarter [.60,.58,-1]. These are approximations, not recovered photo intrinsics.

![Actual CPU PBR review comparison](renders/review-r2-compact.webp)

Original user front image exact blob 26bcd2d0b70c630b1b91f1b93ca58e6149445f04; SHA-256 7c779199e507dc19d1ce5c5e3c0e20e5ac2a446f2237a851c93f95b27ba3e32c equals shared SHA256SUMS. Compared side-by-side using original 275x169. Candidate symmetric angular nose and outside cheeks are visible; active group missing right cheek as expected. Studio candidate hood much brighter/flatter than photo, cheek folds and high-contrast bands still differ; these can reflect camera, environment, unbuilt lamps, glass, fascia and actual curvature. No pixel-fit/calibrated overlay, no quantitative photo fidelity claim. Isolated 004-r2 and 006 views included for separate user decisions; active 001–005 group shown again for group review. Both pending and shell gate blocks final acceptance. No 007 final.

### Reproduce

Use a local read-only checkout/export of exact PR #12 source alongside PR #19 (do not write to other departments in Git). The relative path in exporter requires 07-materials/parts/128-silver.mjs from that commit; fail if missing, no mock substitution. Python dependencies numpy, numba, pillow. Run from repository root:

```sh
npm test
node 01-front/tests/roadster-shell-r2.mjs > /tmp/front-shell-r2.json
mkdir -p /tmp/front-r2-mesh
node 01-front/renders/review-r2-export.mjs /tmp/front-r2-mesh
python 01-front/renders/review-r2-cpu.py /tmp/front-r2-mesh /tmp/front-review-r2.png shared/references/original/roadster-front-photo.webp
```

Review asks: coördinator/shared agree what is allowed at shell mating walls and whether local non-approved revision study may be opened; assembly must not promote 004-r2/006; materials compare actual front shapes with lighting/exposure and eventual production GPU shader. No other department edits, no main or Higgsfield.
