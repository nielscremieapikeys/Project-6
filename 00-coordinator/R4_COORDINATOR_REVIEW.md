# R4 eindcontrole en technische vrijgavebesluit — 2026-11-28

Main 59a8867d2dc1c81aa3702d1ed2ed3216d4c94ce9. R4 intake vs R3: 10/10 PRs, 21 commits, 154 changed-file entries; all ten comparisons ahead, no behind, all paths/rename paths in owner scope. #14 remains draft. Last additions #19 46e0e1f (actual 044 vs 002) and #16 08aab7a (007 inventory). R4_COMPLETE_SNAPSHOT.json is final 8-ID inventory; historical R4_FINAL_SNAPSHOT.json intentionally predates 007. Compared all eight R1 reviewed PR heads to latest: zero modified/deleted existing JS/MJS part sources and zero deleted/renamed files; R4 reviewed primary blobs remain identical at latest heads. Main user approval registers R1 and R4 and technical register unchanged. 21 distinct user-approved IDs, 5 active locked. Preserve all revisions.

## Pinned PR heads
- #11: eb0c12dabbdf090028be87822c25fd74ad2c95f5
- #12: 4965e265751d1925b1b2d665efb948aa3db6cbce
- #13: cd868f2c75a63de5124f1ef58316c0b5a7b523f6
- #14: 8ede406e4649a6d9e3aefe27e3cf7f7bf948dfd3
- #15: 42d66fad437d40bd38b4cbb618425990025948d2
- #16: 08aab7a8592a4d5451685532b1bf4ada4935135b
- #17: cb839cc1feb996cf746cb0bda6f58342464413a9
- #18: a1143c5c9890f027d2b040b861a6e918e1752e17
- #19: 46e0e1f5daf5e2ec07632f15e60e90468e2f36dd
- #20: ef9fda19f511c22f0bc04d527c4b1adb1f35dc0f

## Independently executed evidence
Node v22.22.1, Python and Mesa software GLES in isolated reconstructed source snapshot, not full Git clone or CI. Connector-fetched test files verified using Git blob SHA-1, native wrappers check exact pinned dependency blobs/SHA256. Initial missing staged inputs fixed by fetching exact pins; reported final executions below all exit 0.
- #19: roadster-miter-r4.mjs, roof-surface-r4.js and export-r4.mjs + miter-intersections-r4.py PASS diagnostics. 007 A/B each 384 triangles, 23,520 exterior triangles byte-identical; 3663 thickness samples min projected .409603 mm/max 4 mm; two cheek pairs 707->0 strict; self 69->0 each; 392 coplanar mating-wall pairs each; old shared interior witness removed and sampled inward witnesses 2->0/180. Hood/diagonal 105 strict each unchanged, 384/288 coplanar pairs. Tolerance-based tests are not exact solid intersection proof. Actual 044 A vs 002, 1001 analytic points max 1.1102230246251565e-16m, 41/41 actual hood stations; B 103.0776406404416mm cowl offset, 0 shared hood stations. No variant chosen.
- #18: native 028-058-r4.test.mjs 441230 assertions; right sharedR2 R3 13/13 exact skin vertices A/B, old reviewed-source 5/13; wall endcap no match, wrong family rejected.
- #17: native 044-r4.test.mjs 820775 assertions; 40960 triangles per A/B, four exact contour boundaries, all recorded clay/preview hashes matched. No solid glass/production seal.
- #15: native 058-r4-cross.mjs 95220 checks; actual 4 family/revision meshes match recorded Float32 hashes, mirrored normals/winding, 13/13 or 9/9 matching seams for corresponding left families. Actual right 028 cross-test above.
- #14: native 096-r4.test.mjs 32 checks; 13056 triangles/side, exact recorded local mesh hashes; original 095 preserved. 30 hood/proxy states, 2 tire-cylinder witness states. Rim/hub conservative separation lower bounds .160818/.241230m, not actual tire or complete wheel clearance. No brake fit certification.
- #13: native 114-r4-native.mjs 16 checks and 114-r4-cross.mjs audit 22024 assertions. For cross replay ONLY replace execFileSync('git',['show',p.ref+':'+p.path],{maxBuffer:10*1024*1024}) with readFileSync(p.path) in temporary copy; original blob/SHA256 checks and audit body unchanged. 4640 triangles, 6 floor variants/2 seat placements, actual owner mesh checks; quantized int32 fingerprint ac392ff5ee93083914db7d827abc88e5e6f684fe69c0b5f6065eb1b94dd8f96, native raw 151f146d749bd07905818b8681124097ffdd409912bbf9e0974ad0017aa91e13. Different V8 raw hash does not authorize overwriting approved bytes. No real cabin or mounting acceptance.
- #12: native 128-r3-export.mjs 79 checks, 129-r4.test.mjs 116 checks; software 128-r3-gles.py and 129-r4-gles.py pass on llvmpipe LLVM15/Mesa22.3.6 GLES3.2. 12 silver regressions, 20 result rows black comparison/fallback. No production-browser WebGL/GPU verification; material assignment not released.
- #11: native 140-r4.test.mjs 19 unit groups +7 clearance groups; pure controllers independently verified. Provisional front tire cylinder witnesses remain, no real rear wheel fit or production kinematics. 
- #16: native aperture-r4.test.mjs 25 PASS checks incl 19 aperture/immutable and 6 negative gates, assembled 25 pinned source entries into per-commit read-only tree with SHA256 checks. 8 IDs present, no active candidates; other assembly historical test reports read, not all 221 assertions independently rerun.
- #20: native interface-r4-new.mjs 23 checks, actual right seam 13/13 A/B, hub geometry, material fail-closed, rear spin. Older R4 shared diagnostic report read; not every Shared wrapper rerun.
- Prior direct Node mesh audit: 028 B raw d2059518f929d053350e10e81a7a5e314693a0ed641c6a9dc9d09c5a40894acb vs recorded V8 20ec1e312d568ee669d60609eabd4be49370731d9afbd28469fbec99c56c6622; investigate runtime vs generator, cannot infer equality from matching bounds. 114 raw variance already disclosed. Exact locked bytes and approved source hashes stay authoritative; tolerance-based fingerprints are supplemental, not replacements.
- No production renderer, calibrated photo matching, full CI, full physical shell/continuous collision or full assembled vehicle verification. No new model merge or Higgsfield publication.

## Decision
TECHNICAL_GATE_R4.json records all 21 IDs (5 existing active, 16 pending) and pending 004-r2/005-miter alternatives. No NEW full model technically lockable/activatable because required interfaces, selected variants, binding or clearance remain unresolved. Standalone 095/096,128/129,139/140 can be pinned as verified read-only test fixtures; do not change their official statuses or declare active. Retain five previous locks without implying new certification of their unresolved joints. Eight new R5 candidate studies permitted while affected gates remain blocked.
