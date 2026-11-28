# 128 — R2 review response, IF-10 candidate
Main read 6935add687bb14f035bc51cadfe1a18b515ba248; own previous head 3482ffc3b5f06e388829da080b6774d766526d8e. No changed material dependencies in main-only diff. PR #12 feedback and REVIEW_INTAKE_R1_R2, PROGRESS, CONCURRENCY R2 and WORK_RELEASE_R1 read. R1 files retained.

The R2 wrapper requires an external trusted WeakMap keyed by draw identity, with exact registered binding identity, explicit prevalidated/enabled booleans, semantic silver-paint zone, material ID, nonempty sourceId and matching buffer reference. This is a caller-side prevalidation contract, not authentication: only assembly/renderer owns and populates the registry, verifies zone ownership, provenance, revisions and invalidates entries when mutable buffers change. Never create entries from untrusted model metadata alone. R1 numerical guard still applies; no default or inferred paint. All test entries are local test-only, not production approvals. R2 wrapper is the proposed entry point; R1 remains archival.

## Pinned read-only sources
| Input | Commit | Git blob |
|---|---|---|
| shared/baseline/roadster-material.js | 6935add687bb14f035bc51cadfe1a18b515ba248 | 73f0f2293336d3d5336e32ebed6dfb00ab4b0c52 |
| 01-front/parts/001.js | same | b03c9c17b9ecf543419674459a5bdc4c05e3335b |
| 01-front/parts/002.js | same | 9785e9adfc301ba801b337052e106eebf75518c5 |
| 04-rear-and-spoiler/parts/057-candidate.js | e1e6966bab8c122b2a91115e11dcdd235192e8f2 (#15) | 4557d7e0a564ec1745228cb2542ff7117b54e64c |
| 05-wheels/parts/095.js | a6571c600b3f0aafd2f30d3a1802dfaf7fc83709 (#14) | 92ef1883562fcfbb90cadf9f9dea20f81b271392 |
| R1 128-silver.mjs | 3482ffc3b5f06e388829da080b6774d766526d8e | 1ea49b55d6003434745a2db44935209384327449 |
| R1 128-cpu-preview.mjs | same | fd7936b97634a4e1292a7bb91fd13ec20a2d0b26 |

All local input bytes checked against listed Git blob IDs. No external source committed/copied into own branch. Use temporary read-only fixture tree with these exact files at their repository-relative paths; do not merge candidate branches. From the fixture root run node 07-materials/tests/128-export-r2.mjs /tmp/p6proof then python 07-materials/tests/128-gles-r2.py /tmp/p6proof. Node runner alone works with required 001/002; missing optional external inputs are warned, not counted, and cannot reproduce full 38-check result. Linux EGL/Mesa and Pillow only test dependencies, no production dependency. Browser WebGL failed to obtain context; native software GLES performed 4 compile/link combinations. The baseline shader is exact; the candidate is an isolated string-derived test shader with the two guarded replacements, never installed into viewer. 552 point samples at AO=1, fixed view, both tones/lights and two variants. Max 1/255 each, tolerance 2/255; not exhaustive across all shader branches or angles. Four actual source meshes rendered independently; no full-car composite or physical seam validation, 003/004/005/006 and 027 not included this round. 095 original pixels unchanged in both modes; this is legacy fallback, not proof of final rim material. Render comparison output is technical evidence, not photorealism or approval.

R2 result: 38 binding checks with actual meshes, 552 CPU/GLES comparisons, 8 mesh/lighting comparisons; no source or buffer mutation (except an intentionally corrupted test-only nose copy restored immediately). Browser validation, production binding, visual review/calibration, seam comparisons, immutable-buffer cache and hardware performance remain open. No 129.
