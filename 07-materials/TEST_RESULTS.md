# TEST_RESULTS

Executed 39 numerical JS checks against the exact function bodies emitted in the modules/test runner, in the connector JS runtime (not Node or WebGL). All passed. CPU comparison generated 8160 valid samples, 18 samples with any channel >= .999, range 0.073283–1.000000. No pass threshold for clipping asserted. Equal-normal test is a deterministic CPU check, not a physical mesh seam test. No GPU compile, locked geometry hash recomputation, actual vehicle render or frame-rate measurement. Node runner supplied for independent reproduction.

- PASS: candidate descriptor finite and bounded
- PASS: opt-in homogeneous triangle
- PASS: draw and buffer identity
- PASS: buffer contents unchanged
- PASS: default legacy identity
- PASS: disabled binding
- PASS: wrong id
- PASS: wrong zone
- PASS: wire and clay bypass
- PASS: legacy tone -0.7
- PASS: legacy tone -0.6
- PASS: legacy tone -0.45
- PASS: legacy tone -0.42
- PASS: legacy tone -0.35
- PASS: legacy tone -0.28
- PASS: legacy tone -0.18
- PASS: legacy tone -0.12
- PASS: legacy tone -0.05
- PASS: legacy tone 0
- PASS: legacy tone 0.5
- PASS: legacy tone 1.2
- PASS: legacy tone 1.6
- PASS: legacy tone 2.1
- PASS: legacy tone 2.2
- PASS: legacy tone 2.3
- PASS: legacy tone 2.4
- PASS: legacy tone 2.5
- PASS: legacy tone 2.6
- PASS: legacy tone 2.7
- PASS: legacy tone 3.2
- PASS: nonfinite tone bypass
- PASS: wrong stride bypass
- PASS: nonfinite normal bypass
- PASS: zero normal bypass
- PASS: tone 1 base and F0
- PASS: tone .82 base and F0
- PASS: legacy base and F0 preserved
- PASS: equal tone/normal continuity
- PASS: all CPU pixels finite and bounded

## R2 actual execution
Node v22.16.0: 38 assertions, all passed, 4 real meshes. Native EGL/Mesa llvmpipe: 552 CPU/GLSL comparisons, maximum 1/255 for both paths against tolerance 2/255; 8 mesh-light comparisons, all passed; wheel fallback 0 changed pixels. Exact source Git blobs verified. Browser context unavailable; no browser conformance or hardware FPS result. See tests/128-r2-results.json and parts/128-R2-REVIEW.md. R1 historical results retained.

## R3
79/79 Node checks, 17 exact source blobs, 4 registered geometry hashes match, 8 unchanged buffers; 16/16 native GLES comparison pairs, 4 zero-difference fallback pairs. 5 analytic seam pairs x 1001 samples; maximum G0 4.44e-16 m, maximum unoriented normal angle 30.881°. See tests/128-r3-results.json. Browser and hardware tests not performed; no full shell clearance claim. Prior results preserved.

## R4
Executed native Node 22.16.0 R3 export (79/79) and 129 tests (116/116), actual eight pinned meshes. Three shaders compiled native GLES; 12 three-way render comparisons, 12 independent R3 silver metrics matched, 8 fallback pairs zero pixel difference. Both Chromium WebGL context probes returned null. See tests/129-r4-results.json; no production WebGL/hardware claim.

## R5
Node 22.16.0: 1,802,299 assertions, four exact 044 owner raw hashes matched, actual hood hash matched, GLES both variants transparency/depth/culling diagnostics passed. Chromium 144 WebGL contexts null; localhost navigation for runtime replay blocked. 128/129 guard tests use spy delegates, not full original paint replay. See tests/130-r5-results.json. Prior results retained.
