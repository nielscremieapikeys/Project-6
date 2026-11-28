# TEST_RESULTS
Executed pure validator/test functions in isolated JS against actual GitHub source text at ef9b4f5f277a0f40941997a4d655317e0bd47212; independent SHA-256 known vector abc passed; all 10 registered source hashes matched. 19 tests passed:
- PASS baseline five active / 145 missing / production closed
- PASS duplicate
- PASS missing slot
- PASS revision
- PASS source hash
- PASS missing source
- PASS transitive hash
- PASS candidate activation
- PASS candidate replaces active
- PASS candidate source hash
- PASS transform
- PASS binding
- PASS geometry metadata
- PASS dependency list
- PASS mock valid geometry hash
- PASS wrong geometry hash
- PASS missing geometry hash
- PASS bad stride
- PASS nonfinite

Reproduce with node 09-assembly/tests/manifest.test.mjs. Node suite not executed in Node/Actions in this session; actual mesh geometry, seams and render not tested. Mock buffer only. No production permission.

## R2 — 6935add687bb14f035bc51cadfe1a18b515ba248
91 checks passed in V8: 19 R1 regressions, 34 schema/parser, 7 study provenance/gates, 31 actual prototype checks. Evidence: tests/schema-r2-evidence.json and tests/studies-r2-evidence.json. Actual standalone source executed after removing export syntax only; no Node ESM/Actions execution. Reproduce: node 09-assembly/tests/manifest.test.mjs; node 09-assembly/tests/schema-r2.test.mjs; node 09-assembly/tests/studies.test.mjs /absolute/read-only/snapshot-root (each source under commit directory, hash checked before import). No production assembly, photo render, seam or sweep validation.

## R3 — 1c0275af10c0f7c89e5ba82f0b784a8be621fd83
95 checks executed and passed: 19 review/schema/hash gates, 22 front hash/mesh and active-source checks, 54 actual compatibility checks. Evidence JSON in tests/review-r3-evidence.json, front-r3-evidence.json, compatibility-r3-evidence.json. Actual standalone source bodies evaluated in V8 with static import/export adapter, not Node ESM or Actions in this session. Reproduce with node 09-assembly/tests/review-r3.test.mjs <snapshot-root> <main-snapshot-root>; node 09-assembly/tests/front-r3.test.mjs <snapshot-root>; node 09-assembly/tests/compatibility-r3.test.mjs <snapshot-root>. Snapshot root uses commit/path, front snapshot package.json type=module. Technical mesh checks do not imply gate acceptance. Front crossing counts read from owner report, not independently rerun. No final render or assembly.

### Parallel R3 snapshot follow-up
Nine reviewed primary source files verified via blob and SHA-256 at observed heads; 113 R3 and Shared R3 proposal independently hashed. 14 new floor checks passed on four actual R3 variants, no activation/approval. Reproduce with node 09-assembly/tests/late-r3.test.mjs <snapshot-root>. V8 execution only. See LATEST_OBSERVED_R3.json and tests/late-r3-evidence.json. No cabin volume or dynamic clearance acceptance.

## R4 — a8e92d031c35927de93f768430dc96f48f84b41a
196 V8 assertions passed: 37 exterior, 19 inventory gate + 27 revision, 27 observed + 7 gate, 55 late + 7 gate, 11 glass + 6 gate. Reproduce using exterior-r4.test.mjs, inventory-r4.test.mjs, observed-r4.test.mjs, late-r4.test.mjs, glass-r4.test.mjs in tests/ with pinned snapshot root (commit/path), and main-snapshot-root for inventory. Source hash checks before native imports, package.json type=module in snapshots. Native Node ESM and GPU not executed in this session; exact source bodies evaluated in V8 with static import/export adapter. 007 absent at final observed front head. Scope evidence recorded separately; not part of assertion count. Strict shell edge crossing replicated; no coplanar/containment/watertightness/full clearance claim. Actual mesh projection SVG only, no photorealistic full car.

### Final 007 follow-up
19 actual aperture/immutable-source checks + 6 gate checks passed, total 221. 007 source at d12fee30a56c90f3fddbf6956f8150ebd114061c; 9 source files pinned, including 8 unchanged dependencies, source meshes before/after unchanged. Reproduce node 09-assembly/tests/aperture-r4.test.mjs <snapshot-root>. R4_COMPLETE_SNAPSHOT.json is the final eight-ID inventory, earlier snapshots kept for reproducibility. No physical cut, final depth or lamp dimensions; no activation.

## R5 — 5c797324a975dd3353b352dbe98291413fde912c
- Initial release main b2437ceb609b26da07320d5aa2a6b4fa5fde718e; final observed main 5c797324a975dd3353b352dbe98291413fde912c adds independent 360-camera study, no changes to central approval/technical/active register blobs. Original manifest unchanged. 21 distinct user-approved IDs, five active locked; eight R5 candidates present, all separately pinned, nonactive, not user-approved. R4 8 new studies plus 4 revision-study entries preserved; R1 9 entries preserved. Git tree checks at observed owner heads confirmed all 21 historical approval entries (including recorded dependencies) unchanged; historical SHA256s retained, no claim that every old source was independently rehashed in R5.
- Native Node v22.22.1 / V8 12.4.254.21-node.35, Linux x64, temporary isolated execution workspace, not repository clone/CI. Native assertion groups: initial inventory 16; 029/045 15; exterior/collision 76; 130/141 26; 008/059 37; 097 10; 115 20; delivery gate 13 = 213 assertions. Three raw/canonical mesh comparisons separately. Each new study had actual native source execution, no GPU/browser or full production assembly. Earlier V8-only and native R4 evidence retained; do not infer full native rerun of every historical suite.
- Reproduction: use exact source commits and Git blob/SHA256 pins in R5_DELIVERY_SNAPSHOT.json plus test evidence files. For candidate tests prepare root/snap/<commit>/<path> and package.json type=module at each commit root; copy tests/candidate-r5-first-pins.json to root/r5-new-pins.json, tests/r5-bind-pins.json, r5-edge-pins.json, r5-spoke-pins.json, r5-seat-pins.json to root with their original filenames. Run node 09-assembly/tests/candidate-r5-first.mjs <root>; node 09-assembly/tests/bind-r5.test.mjs <root>; node 09-assembly/tests/edge-r5.test.mjs <root>; node 09-assembly/tests/spoke-r5.test.mjs <root>; node 09-assembly/tests/seat-r5.test.mjs <root>. For collision-r5.test.mjs copy tests/front-r5-pins.json to root/front-r5-pins.json and run node 09-assembly/tests/collision-r5.test.mjs <root>. For runtime-r5.test.mjs use root/<commit>/<path> (without snap) per its header. Re-run central inventory/delivery native gates with exact main and historical register/manifest bytes, current owner heads JSON independently captured: node 09-assembly/tests/inventory-r5.test.mjs <root> <release-main> <heads.json>; node 09-assembly/tests/delivery-r5.test.mjs <root> <observed-main> <heads.json>. Fresh main or owner-head changes require a new verified observation; historical snapshots remain valid only as historical evidence.
- Runtime: 028 A exact raw match; 028 B and 114 raw differ between native Node and isolated V8 (isolate version not exposed) on identical pinned source. All three ordered int32 little-endian 1e-6 quantized fingerprints match; direct per-word differences not completed, canonical is supplemental only. Preserve every recorded raw SHA256 and runtime label, never substitute canonical for raw. No source edits.
- Native shell counts 105/707/517/105/707 for full shells reproduced; exterior-only strict counts 0, open boundaries; approved R4 miter raw hashes independently reproduced, original exterior hashes identical. Independent source-bound AABB broadphase proxy detects all five possible overlaps; collision geometry remains null, no coplanar/containment/full clearance waiver.
- 008 A/B 384 tris per option, exact mirrored contour and 1.5mm debug offset; 029 A/B 16384 triangles and exact 027 boundary; 045 A/B 1536 triangles and exact 044 edge; 059 four 6000-triangle options exact 057 boundary, arch hypothesis only; 097 4896/side closed local topology and actual rim/hub radial bounds; 115 4640 local and 12 hypothetical placements across six floor buffers; 130 actual 044 A/B CPU fallback/invalidation checks; 141 controller applied to actual 095/096 geometry with hypothetical steering/travel ranges, not physical fit. 029/045 CPU orthographic PNG with four independent variants (not photorealistic, no final assembly), SHA256 04f3f0aebca56133d9ee00317da8a5811400da7a137d3a766822da350cae96a1.
