# KNOWN_ISSUES

## 057 — R1 prototype, issue #4
- IF-05: actual 027/029/059 handoff, door split and shoulder crease not confirmed. Front cross-section is a mock only.
- IF-06: 049/052/055/068 actual glass/deck/shoulder boundary, offsets and intended continuity are unknown. Inner longitudinal edge proposed only.
- IF-07: static outline tire envelope authorized for studies; dynamic suspension, camber, arch, clearances and offsets unresolved. No final wheelhouse.
- Small uncalibrated original images do not establish absolute coordinates. Candidate control points and tangent study threshold are design assumptions, not official dimensions.
- Open skin deliberately has no thickness, underside, closure, or neighbor meshes; no physical seam or collision guarantee. Flat triangle normals are acceptable for this study only; final shading requires review.
- No photorealistic/assembled render, no full Node/npm/browser regression execution in this run. Four orthographic SVG views generated from candidate surface; mock tests only.
- IF-09 and 094 outside this release scope; no spoiler geometry or animation created.

## R2.1 intake
- Actual 027 R1 and Shared R2 disagree on station and full seam width; two candidates tested. Owner agreement and corrected actual 027 module pending; see PR #18/#20. Shared-compatible variant not joined to actual 027. Side-compatible alternative not at Shared R.
- Actual Shared static tire cylinder checked with continuous hull proof and dense sampling. Actual rear tire geometry/dynamic sweep unavailable. 043 front contour not a rear mating surface.
- R1 candidate preserved. No final geometry, G1 surface continuity, shell collision or photorealistic review.

## R3
- Actual 027-r21 and 057 sharedR2 positional match but reviewed mesh uses 32 vs 12 edge intervals. Separate R3 sampling proposal resolves correspondence, no variant selection or user approval transfer.
- 027 endcap, walls and backing remain; actual full shell closure/interference not established.
- Shared R2.1 competing adaptation differs from reviewed sideR1 shape; owners/coordinator must decide. IF-06 rear glass and IF-07 actual rear tire/arch/dynamic sweep remain open. Hypothetical +100 mm upward cylinder intersects both candidate surfaces at sampled points; +75 mm intersects sideR1. Not actual suspension travel.
- R3 Node wrapper/WebGL not executed here; independent review required.
