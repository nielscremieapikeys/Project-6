# R3 — shell diagnostics, PR #19

Actuele main 1c0275af10c0f7c89e5ba82f0b784a8be621fd83; user-reviewed eigen head e432fcce3ea7633d3fb44773670ce21a5a65ac0f. USER_APPROVALS_R1.json, WORK_RELEASE_R3.md, JOINT_REVIEW_R1_R21.md, PROGRESS en CONCURRENCY gelezen; laatste coördinatorreactie #19 gelezen. Main-only diff sinds gemeenschappelijke ancestor bevat uitsluitend coordinator-review/approval-documentatie en onafhankelijke gate-scripts; geen wijziging aan actieve APPROVALS.json, front, interfaces, referenties of afhankelijkheden. Onafhankelijke diagnose op gepinde eigen branch conform R2. Geen merge/reset.

004-r2 en 006 zijn definitief door gebruiker goedgekeurde snapshots, herbeoordeling optioneel, geen nieuwe gebruikersgoedkeuring nodig voor deze ongewijzigde modellen. Project 13/150 user-approved, 5 active locked. Technische vrijgave blijft false. Actieve 001–005 en alle kandidaatbronnen ongewijzigd; geen 007. Verifieer lokale bronblobs tegen GitHub: 14 model-/registerbestanden, 11 eerdere fronttests, package.json en runner kwamen exact overeen. Nieuwe test- en renderblobs zijn exact vergeleken met lokaal gegenereerde Git-blobhashes.

## Uitvoering
Node v22.16.0 npm test exit 0: 12 scripts (9 baseline + R1 + R2 + R3); extra gepinde cross-PR test 043 exit 0. R1 1006 samples, 99 exact shared mesh vertices, G0=0 m. R3 herhaalt alle vijf problematische paren; strict edge/triangle interior crossings, broad-phase grid 40 mm, EPS=1e-7 m AABB, determinant and barycentric thresholds as R2; no SAT required for a strict positive hit. Face role derived from original generator ordering (2 exterior, 2 offset interior per cell, then sidewalls), with count assertions. Synthetic strict crossing vs shared-edge-only contact passes. 8 mm band diagnostic only (two nominal 4 mm offsets), not acceptance tolerance. Distance to 1000-segment sampled seam (hood includes two extension points), not penetration depth. Two-ray parity rejects ambiguous edge hits; candidate witness offsets sampled, requires positive nearest-triangle clearance >1 micrometre in both meshes. Not exhaustive solid-volume, exact predicates, self-intersection, coplanar overlap, containment or production collision test.

| Pair | Strict | Outer/outer | Outer/other | Internal only | Farthest hit from seam (mm) | Shared interior witness |
|---|---:|---:|---:|---:|---:|---|
| 002/003-r3 | 105 | 0 | 54 | 51 | 3.891623 | Not found |
| 003-r3/005-r2 | 707 | 0 | 350 | 357 | 3.879092 | Yes |
| 004/006 | 517 | 0 | 294 | 223 | 1.541140 | Yes |
| 002/004-r2 | 105 | 0 | 54 | 51 | 3.891623 | Not found |
| 004-r2/006 | 707 | 0 | 350 | 357 | 3.879092 | Yes |
Total 2141 strict triangle pairs; 0 outer/outer, 1102 outer/other, 1039 internal-only. All recorded strict points within 3.892 mm of their sampled reference seam; counts are not unique physical intersections. Old 004 vs 006 has 89.493 mm tip mismatch even though its localized intersections near the 006 seam lie within 1.542 mm.

### Interpretation
- Exact shared outer datum is intended contact (G0), not proof of compatible thick shells. No strict crossing between two exterior triangles found in these five scans, not a guarantee of absent coplanar overlap.
- Left/right diagonal-to-cheek: actual shared interior, numerical witness at X ±.9857498947251844, Y .7393028824648692, Z -1.605040995425237 m, clearances 0.145801 / 0.145695 mm to each shell. Two ray directions agree; nearest-point distances independently confirmed using trimesh.proximity.closest_point_naive on existing mesh buffers. Old 004/006 also has shared interior, clearance 0.121796/0.214805 mm. Thus not merely edge contact. Whether an internal overlap is deliberately allowed for render-only assembly is a separate engineering decision; no allowance has been approved. Do not activate.
- Hood/diagonals: 105 strict pairs per side, including wall/outer (54) and internal-only (51); no sampled robust shared-interior witness found. Different tessellation and local extension plus wall thickness need further investigation; not evidence of zero volume or acceptable clearance.
- Both cheeks offset along X, hood/diagonals along -Y. Coincident visible seams can therefore create a wedge of internal interference. See actual section at the mirrored rear witness in renders/shell-section-r3.svg (16 x 16 mm region, equal metric X/Y scale, triangle-plane intersections). The plotted yellow point is inside both boundaries by the independent numerical test, not a guessed drawing. Existing R2 actual CPU PBR comparison remains valid as geometry unchanged; no new production PBR or camera calibration claim.

## Cross-PR real model
Exact read-only 043-study-r2.mjs from reviewed PR #17 head a6340d856e7b30f5823a80852fa952b7a5b90c82, blob fc583a035254fa119f18e1f7b203d2903d312fd8. Optional test tests/roof-interface-r3.js enforces exact blob before import and compares 1001 points to actual 002.surface(1,t). A max 1.1102230246251565e-16 m; B constant 103.0776406404416 mm offset (25 mm Y,100 mm Z), cowl study, not direct mating or error by itself. Both actual 043 debug ribbons 512 triangles, no real glass shell. No variant selection. Side and wheel clearance remain undefined because 017–026 and 019–022 absent; no unrelated mock clearance claim.

## Reproduction
```sh
npm test
node 01-front/tests/roadster-shell-r3.mjs > /tmp/front-r3-full.json
node 01-front/tests/roof-interface-r3.js /path/to/read-only/043-study-r2.mjs
node 01-front/renders/shell-section-r3.mjs /tmp/front-r3-section.svg
```
Summary of measured output in tests/review-r3-results.json. Full examples and indices in stdout; optional roof test is .js so the baseline runner does not require another unmerged PR. No external source copied to Git. Render is a diagnostic section rather than photorealistic render.

## Technical release decision
Diagnostic execution PASS; shell gate remains BLOCKED pending shared/coordinator decision on joint allowance or separate proposed repair and robust verification. See JOINT_REPAIR_PROPOSAL_R3.md. No unilateral repair of previously approved geometry, no revision activation, no duplicate approval request for unchanged snapshots. 
