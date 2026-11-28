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
