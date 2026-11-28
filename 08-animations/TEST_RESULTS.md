# TEST_RESULTS

139 R1 | baseline ef9b4f5f277a0f40941997a4d655317e0bd47212

Executed 21 tests in JavaScript V8 tool runtime, using the same function declarations serialized into parts/139.mjs and tests/139.test.mjs. No Node process or CI job was run here; coordinator can rerun `node 08-animations/tests/139.test.mjs`. Tolerance 1e-10 rad or m for synthetic numeric comparisons, not physical tolerance. SVG snapshots generated using the same controller and point transforms; not a photorealistic render. No real mesh collision or renderer test.

- PASS zero state and zero distance
- PASS forward negative +X spin
- PASS reverse positive +X spin
- PASS one revolution circumference
- PASS independent distances in turns
- PASS per-wheel radius
- PASS 30 FPS over two seconds
- PASS 60 FPS over two seconds
- PASS 144 FPS over two seconds
- PASS irregular dt
- PASS forward then reverse
- PASS zero time and explicit reset
- PASS invalid radii and distances rejected
- PASS invalid time, speed and state rejected
- PASS unwrapped interpolation and bounds
- PASS both mock pivots invariant
- PASS identity, inverse, translation and unchanged source
- PASS normal rigid transform and unit length
- PASS rolling contact velocity zero at no slip
- PASS caliper excluded from spin groups both sides
- PASS mock caliper point stays fixed while rotor moves

## R2 actual 095 cross-PR review

Main 6935add687bb14f035bc51cadfe1a18b515ba248; own source 748d1d14b1654e53ae0d967aae729999bce7e42b; pinned 095 a6571c600b3f0aafd2f30d3a1802dfaf7fc83709. 21/21 original tests and 17/17 new tests passed using exact fetched sources in V8 (not Node/CI). 4096 triangles per side and space, six states, four Float32 LE geometry SHA-256 hashes equal before/after. Full measurements and source hashes: tests/139-095-results.json. Reproducible test commands and binding proposal: parts/139-r2-review.md. SVG actual rim vertex projection, not PBR or clearance validation.

- PASS 095 metadata: spaces, pivots and axis match IF-07/11
- PASS left: actual candidate buffers and default vehicle space
- PASS left: local and vehicle neutral coordinate equivalence
- PASS left: correct pivot fixed and axle points fixed
- PASS left: six spin states through actual 095 mesh, local/vehicle equivalent
- PASS left: triangle edges and winding preserved at forward quarter-turn
- PASS left: wrong zero vehicle pivot / double local translation detected
- PASS left: controller distance uses tire radius, not rim radius
- PASS left: source geometry SHA-256 unchanged after all transforms
- PASS right: actual candidate buffers and default vehicle space
- PASS right: local and vehicle neutral coordinate equivalence
- PASS right: correct pivot fixed and axle points fixed
- PASS right: six spin states through actual 095 mesh, local/vehicle equivalent
- PASS right: triangle edges and winding preserved at forward quarter-turn
- PASS right: wrong zero vehicle pivot / double local translation detected
- PASS right: controller distance uses tire radius, not rim radius
- PASS right: source geometry SHA-256 unchanged after all transforms

## R3 diagnostic
11/11 grouped checks PASS in V8 on exact pinned sources. 1,474,560 paired vertex transforms, max space error 7.445124e-8 m. 118/120 body/pose comparisons separated; two 002 unresolved proxy overlaps at inward yaw and +50 mm heave, 42 vertex occurrences per side. PASS means test execution/invariants, NOT clearance acceptance. Source bytes unchanged. Reproduce via 139-r3-clearance.test.mjs; detailed results JSON and review markdown. Native Node/CI not run by this department for R3.

## R4 — 140 and 139/002 follow-up
19/19 140 unit groups + 7/7 additional diagnostic groups PASS. 1024 synthetic rear vertex comparisons (no real rear rim), 1,548,288 real 095 front rim checks. 002 R3 counts exactly reproduced; expanded 42 poses, 8 potential padded bounds overlaps and 4 unpadded witness poses. 057 four separate rear skin alternatives x 3 states, all 12 separated by lower bound >10 mm under proxy assumptions. No physical clearance acceptance. Eight exact pinned source blobs, full report and standalone Node/snapshot runner in tests/140-r4*. V8 execution only for R4, native Node/CI pending.

Native R4 smoke: 11/11 PASS Node v22.16.0; both source Git blobs matched, SHA-256 recorded in R4 JSON. Full cross-PR wrapper still native pending; smoke overlaps unit cases and is not 11 additional unique requirements.

## R5 — 141
12/12 extended V8 groups, 8/8 native Node 22.16.0 groups; 308736 vertex comparisons, exact source hashes, five native/V8 raw mesh hashes equal. 42 hood/proxy states, four triangle/cylinder hits, continuous adaptive leaves per side 17 separated, 2 witness, 13 unresolved. No real clearance acceptance. Commands and limitations in parts/141-r5-review.md; exact evidence in tests/141-r5*.
