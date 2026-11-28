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
