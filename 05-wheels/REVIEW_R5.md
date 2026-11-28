# R5 097 — local spoke and native technical evidence

Baseline release b2437ceb609b26da07320d5aa2a6b4fa5fde718e; own parent 8ede406e4649a6d9e3aefe27e3cf7f7bf948dfd3. Latest main reviewed before write 5c797324a975dd3353b352dbe98291413fde912c: CAMERA_360_STUDY, VISUAL_PROTOCOL_360, VISUAL_MASTERPROMPT_360, camera-only code/tests and progress added; no changed geometry, interface, active registry or R5 scope. Visual protocol calls for broad angular dark metallic spoke; original refs take priority; generated frames absent, no photo-exact or final 360-render claim. Read all R5 required instructions and latest coordinator PR response. 095 at fe016753 and 096 at 8ede406e4649a6d9e3aefe27e3cf7f7bf948dfd3 are definitively user-approved snapshots, not technically released; 097 new unapproved study only. 21 approved/5 active project-wide.

## Geometry and compatibility
Single swept local spoke 48x24, 4896 triangles/side, closed oriented surface, Euler 2, positive signed volume, smooth grouped normals, mirror exact. Hub radius .090, rim radius .276; actual host facet chord interpolation at endpoints, hub angular indices -12..12 of 384, rim 4..12 of 256, outward X bands [-.010,.008] and [.084,.104] m. All new shape dimensions design hypotheses. No count chosen, no barrel, no final physical fit or mounting. point() canonical outward-X construction; geometry({side}) applies side mirror. Actual 095/096 exact blobs and all 4 historic raw mesh hashes reproduced. 768 cap vertex/centroid samples across sides on actual host triangles; max hub/rim errors 4.77e-18 / 1.944e-8 m. Radial polygon support-plane test zero unseparated hub triangles; rim max violation 1.321e-8 m within 2e-7 m tolerance; intended cap contact, no general solid Boolean/weld/containment certificate. Real 139 plus 019/020 state/toLocal, 1,233,792 vertex-pose comparisons, zero observed spoke proxy violation. 141 absent at reviewed R4 head; no fabricated binding.

## 002 and sweep
Real 002 + actual 019/020 interface-only source. 42 centered yaw/heave poses (±35,±30,±15,0 degrees, ±50/0 mm), nominal solid cylinder R359/H127.5 mm. Four prior proxy witnesses reproduced: left -30/right +30 at +50mm, 27/28 broad triangles and 42 vertices each; ±35 inward +50mm, 45/46 and 78 each. New slab clipping and projected polygon radial minimum narrow-phase: strict triangle/solid proxy intersections 26/25 and 44/43 respectively. Actual 097 spin-invariant conservative cylinder bound shows zero intersecting hood triangles in all 42 sampled poses. 280 interval AABB cells using conservative angular displacement and heave inflation: 80 disjoint over full cell, 200 unresolved. No actual tire or complete continuous narrow-phase. Method proposal: actual tire/arch contours and explicit 141 steering axis/pivot, heave/camber then adaptive interval broad phase, triangle/triangle narrow phase, containment and intended contact classification. No 002 edit or clearance waiver.

## Brake sensitivity
Actual 096/097 surface triangles against hypothetical R3 full disc R170 x[-55,-25]mm and full caliper R205 x[-75,+5]mm: per side 096 3840/6144 strict surface intersections, 097 0/563. Disc axial separation from spoke 15mm. Separate hypothetical annular cases disc bore R95, caliper inner R145 give zero surface intersections; not selected, no mechanical fit or general solid containment claim. Actual brake hat/bore, caliper angular coverage, kingpin, spindle, bead-seat, tire, arch, travel, ET and count/barrel/mount remain null. 098–112 not started.

## Tests and runtime
Native Node v22.22.1 V8 12.4.254.21-node.35 Linux x64: 43 geometry/integration +52 sweep +18 additional packaging assertions, all exit 0. Pinned Git SHA-1 and source SHA256 in JSON. Native 22.16.0 V8 12.4.254.21-node.26 Linux x64 generated the same 097 raw/canonical hashes on exactly SHA256-verified source. Canonical int32 LE round(value*1e6) supplemental only; no replacing locked bytes, no claim all engines equal. Historical 095/096 exact raw match in 22.22.1. Runtime wrapper is a convenience reproduction of executed geometry hash comparison, not separately executed as that exact wrapper.

Reproduce: reconstruct pinned files in temporary root via git show ref:path, root package.json type module, exact pin map in tests/097-r5.test.mjs. Run `EXPORT_MESH=1 node 05-wheels/tests/097-r5.test.mjs /tmp/pins`, `node 05-wheels/tests/097-sweep-r5.test.mjs /tmp/pins`, `node 05-wheels/tests/097-packaging-r5.test.mjs /tmp/pins`, `node 05-wheels/tests/097-runtime-r5.mjs` under each Node. Isolated source snapshot; no full CI. Scratch sandbox used for native test/render only; no Higgsfield website/repo access, edit or publish.

Render: `python3 05-wheels/renders/097-r5.py /tmp/pins` (NumPy 2.4.6, Pillow 12.3.0), actual Float32 095/096/097 buffers; 1440x880 software shaded projection and antialias, visually inspected. Export indexed PNG via PIL quantize 128 MEDIANCUT, optimize true. One spoke only, partial wheel context, not full PBR or final 360 scene.

Exact artifact SHA256 and Git blob:
- parts/097-r5.js: ac2c7b3948c33dc30675b31d727f417c198a571fa979dae99d36f5e6c6b858e8 / 5494edbb5f7997ca0f21320955e5aa7832136f64
- parts/097-interface-r5.json: 10bd70f47cfb2e5f2c1b875ed3711cd635a080c4217adb7f274c490b4dd2a95d / 3f920543e9b36ed9437c129126c0a7024250b75b
- tests/097-r5.test.mjs: a1ecb1bf4f8358cebf9da111cab46b2708370f4e503716189e3dd7f281508314 / a1823e69fd5d54971013003156258f5fccead35e
- tests/097-sweep-r5.test.mjs: 37bdabf21e5f3940ed0bf0c2cbd8aa072ab65c7eb3a9dc4864c11a61a09a0da5 / f7f9775a344f7aabfda4f74dc03c387db5fefa0e
- tests/097-packaging-r5.test.mjs: 4084be342759017084b94f44f92c96ee299ac41c82180e9b86f9cf2178244c45 / 149019814ec2307c872c7ee2582fff7dadc5fb3e
- tests/097-r5-results.json: e4fdc2edda1c06d1f2a7adfa7d50c03357aaf5e4b70e957e0ef2ee9601739ee8 / c050723ebfbbb76d5ac8da40c45fe213e54092dd
- tests/097-sweep-r5-results.json: f39ed0ca6788aa8498a1dfd3e0ecbea0460566a759df765274dd8ba001428a40 / 7d782a956a759db7c082e1ca2de7a750de75f3f0
- tests/097-packaging-r5-results.json: af13d68abf602070fa34580f461e5598962b9e1126d809ebb4bfe5f18e546233 / f5d8c472667e2ab180eddd428627ce98a21e1205
- renders/097-r5.py: bd48620c6270491be0ee5ab3bdc73a9b82bc6912e58492cb45ebbb389f36bc23 / 74825dfba4c23bbfb5a0002e359b3d21f36af9f2
- renders/097-r5.png: fdc12d05ababa09d423ba842ea3f90584b90559f0c75d3e7d0cc82114359ffa9 / c80b1669132cc96a2345c196d52cb1eebd1e791e

All changes restricted to 05-wheels; PR #14 remains draft. No approval transfer or production activation.
