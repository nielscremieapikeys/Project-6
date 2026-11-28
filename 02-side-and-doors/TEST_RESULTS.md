# TEST_RESULTS

027 R1: implementation and test function executed in JavaScript tool runtime, both variants passed all assertions. See tests/027-results.json. Reproduce with `node 02-side-and-doors/tests/027-candidate-smoke.mjs` and render with `node 02-side-and-doors/tests/render-027.mjs`. Node module import, repository CI, WebGL and real neighbor/swept clearance tests not run here. No photo calibration.

R2.1: 40238 assertions executed on actual pinned JS source bodies; actual seam mismatches reported, not passed. See tests/027-r21-results.json. Node checkout import not run.

R3: 91603 assertions executed on exact pinned JS function bodies; analytic/tess seam separate, strict triangle crossing diagnostics and 52 poses. See tests/027-r3-results.json; Node replay not executed.

R4: 321831 checks executed on pinned actual sources in JS runtime. SHA256 mesh evidence; 13/13 skin nodes and exact mirror. Native Node replay provided, not run here. Actual 058 not yet at baseline.

R4 follow-up: 441230 additional checks on actual 058-r4 owner source at 42d66fad. Both mesh revisions/families tested; sharedR2 technical 13/13 exterior nodes and zero Float32 polyline residual. Native Node replay supplied but not run; see 028-058-R4-ADDENDUM.md.

R5: native Node 22.16.0 412646 assertions; actual cross audit 8018 assertions JS runtime; see 029-R5-REVIEW.md. Native B hash matches coordinator. Preserve previous raw hash.

R5 native follow-up: actual 043/044/045 test exit 0 (8 groups), and 028 exact 12-byte diagnostic reconstruction reproduces historical raw SHA256. See native addendum.
