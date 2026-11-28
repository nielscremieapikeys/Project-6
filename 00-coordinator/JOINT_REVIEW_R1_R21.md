# Gezamenlijke review werkronde 1 / R2.1 — 2026-11-28

Main baseline 6935add687bb14f035bc51cadfe1a18b515ba248. Approval blob eec0025f96b1df594f3ec3b815d790b00a035130, 5/150 approved unchanged. All 10 PRs open, 9 updated since intake, 153 changed-file entries within owners' scopes. #14 remains draft. No model merge or final approval.

## Pinned reviewed heads
- #11 1e24c403cae94239d6567f372b40d88e8f84d834
- #12 534bcfa58dced3a7bd69273fd726958ff4bf4d62
- #13 658e106f4b84807b29424eb18e6b2936d8a29dd5
- #14 fe016753fdedd7a8a1da264e36050325280cf6bd
- #15 c919cfd524d2df418d5e53bc714fd0b1c1deb837
- #16 ed4a353ed32176d086aa4ade47a38667c30fafb0
- #17 a6340d856e7b30f5823a80852fa952b7a5b90c82
- #18 830f3043eba0837571bb98a3441d3dbe08eb7f1d
- #19 e432fcce3ea7633d3fb44773670ce21a5a65ac0f
- #20 d660d33c5ebd12aa30cb00b154cd17fd50980d58

## Independent execution (Node 22.22.1)
Git blob SHA-1 checked on fetched source bytes; existing Higgsfield approved modules checked against main blobs. Reconstructed isolated read-only source snapshots, not a full Git clone.
- Baseline npm test 9 scripts PASS; Shared R1 PASS; central review-gate 15/15 PASS. Front R1 review and R2 shell diagnostic PASS execution, not geometry gate acceptance.
- Shared R2 and R2.1 diagnostics PASS (R2.1 34,896 checks). Side R1, side R2.1 cross and shared-alternative tests PASS; roof R1 and R2 cross PASS; rear R1 and cross-PR PASS. Pinned older Shared R2 module and JSON restored to a separate read-only snapshot where required. Exact earlier study pins checked, latest cross-PR separately measured.
- Wheels 095 unit and integration R2 PASS; floor 113 R1 PASS; materials 128 R1 and binding R2 PASS; animation 139 unit PASS; assembly manifest/schema/studies PASS with seven pinned snapshots.
- Original 139-095 git-show wrappers could not run in source-only snapshot without Git history; independently verified pinned SHA256 095 54ddb1e14d4c79b2e1e17fcab9d73905321d8d410468fb6e865ee1279caf05bb and 139 7f2c28c70eda8ca3d42ca4d14a74c1d2463d611f033bf7d7076ef225062bbf56; actual cross-core 17/17 PASS, four metadata checks on blob eaffac6b578a57b98fa8d7032e65542ab9a4be78 PASS. No claim of complete full-repo CI.
- Latest 027-r21 A and B to 057-r2 sharedR2: 1001 samples each, max G0 1.1102230246251565e-16 m, max sampled longitudinal tangent angle .0004774862 degrees. 043-r2 A to actual 002: max 1.1102230246251565e-16 m. Roof B is cowl proposal, no glass surface or final choice. 057 sideR1 alternative not compatible with corrected 027. 
- 113 remains R1; Shared cabin Z [-1,.95] vs floor [-1.02,1.04], front/rear exceedance 20/90 mm, A width exceeds each side by 20 mm. IF-04 actual door/glass interface, cabin, door/wheel dynamic sweep and full shell clearance unresolved.
- Front strict triangle edge crossings: 002/003-r3 105; 003-r3/005-r2 707; 004-r1/006 517; 002/004-r2 105; 004-r2/006 707. Shell diagnostic not containment/self-intersection proof; classify as unresolved geometric gate, preserve approved shapes and obtain explicit permission before any corrections. No autonomous correction.
- Shader 128 tests pass; preview uses simplified WebGL lighting and real geometry/descriptor parameters, not production shader, no independent photo-exact calibration. 
- PR comments #11–20 individually posted. All PRs remain open.

## Higgsfield review environment
Existing website ID e36838da-aa2f-4f54-b6be-912f2751f9c3. Source baseline 3ffe38c, review-only commit 7f911657aa0c5dfca49c68aaa16bc731b6a7ed42 pushed; exactly 22 additive files exclusively app/public/project6-review.html and app/public/project6-review-assets/. No existing file, game logic, renderer, approval register or active model changed. Deployment accepted; last queried production status: deployed. URL target https://bayside-open-world.higgsfield.app/project6-review.html (do not represent as live until status and route verified).
- 11 review entries: 004-r2,006,027,043,057,095,113,128,139,Shared,150; 21 model/curve variants, plus 150-slot inventory. Meshes exported directly from pinned modules, no remodelling. SHA-256 validated for all 21 variant buffers. Chromium/Playwright local static server: all 21 variants loaded, 150 slots shown, spin toggle checked, zero page errors. Existing game logic check PASS. No local full Bun build (Bun unavailable); platform CI deploy pending.
- Browser controls rotate/zoom, front/side/top, wireframe, variants, 139 spin, copy-only review notes. No automatic approval or storage. Review URL uses the existing site's access settings; no community listing or new authentication changes. Material visualization is technical, not photo-realistic. No full assembled vehicle claimed.

## Remaining gate
Explicit user review of each candidate and group 001–005, technical resolution of shell crossings, IF-04/08 and dynamic clearance. No next definitive part or production activation implied by review.

## Live verification follow-up
Higgsfield reports deployed. Independent unauthenticated HTTP probes of review HTML, manifest, JavaScript, binary and existing roadster-part-006.html all returned HTTP 401 {"error":"unauthenticated"}. Live browser test could not reach the review UI. Platform access restriction is present; no credentials or access settings changed. No claim of anonymous or authenticated live route verification. Review link intended for the signed-in owner. Local browser test remains 21/21 loaded. Approval blob verified unchanged eec0025f96b1df594f3ec3b815d790b00a035130.
