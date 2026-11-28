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

## R4
- 058 right shoulder four exact mirrored candidates; no selected family, user approval or activation. Actual 028 absent at pinned and rechecked #18 head a3cd80d; right seam test uses mirrored actual 027 only. Retest actual 028 once available.
- SharedR2 R3 gives 13/13 exact skin vertices; reviewed-source 5/13. sideR1 matches original 027 only (9/9). Closed side walls/backing/endcaps excluded from skin normal comparison; not removed or accepted. Wrong family gap 294.623 mm. IF05 physical gap/full shell and IF06 rear glass unresolved.
- IF07 actual Shared rear nominal cylinder and wheel R3 padded ±50 mm hypothesis: static separation proven for unpadded shoulder mesh; padded broad-phase AABB still overlaps triangles, no intrusion at sampled configurations, no full sweep proof. Actual rear tire/arch/offset/camber/travel unknown. 059–094 not released.
- Native Node wrapper and production WebGL/photoreal renderer not run here; JS isolate tests and shaded SVG evidence only.

## R5
- 059 four provisional open fender variants; 40/60 mm radial margins, runout and lower edge are hypotheses only; no actual 061/063 arch or 060 released. No cut to approved geometry. IF05 actual 027/028 endcap 26 nodes, 13/13 skin but 0/13 backing match; 3 mm offset, physical wall fit/continuation and 029/030 door boundaries open. No removal or overlap waiver.
- Both 057 grids match 059 126/126 edge points; native per-cell half-space proof excludes crossing of these matching open skins only. No full shell clearance. IF06 actual rear glass/deck and seal unknown.
- IF07 rear static proxy positive radial bound; hypothetical +50 mm padded bound inconclusive (negative), actual tire/arch/travel/camber/offset unknown. No dynamic acceptance.
- Native Node v22.16.0 and --jitless hashes match all 16 buffers; historical 028 B raw differs from original V8 measurement, cause unproven. Quantized fingerprints supplemental. Shared contract exact connector pin read, extracted values used natively; full JSON native import and production photorealistic renderer not run.
