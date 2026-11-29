# 09 Assembly — P0 reference evidence V3

## Source snapshot
- Main: `312aac3bf3e75705f8eeefaa00a7044194f10486`
- ATLAS.json blob: `505749d7935ec857604ff4a94ae7f647d0d8265a`
- V3 index blob: `6dce928cc64acc9cbbb4908dad166246ee087673`; V3 measurements: `7775eaa05a80c1a098b7d81b965e602e8fdfa713`
- V2 measurements: `7775eaa05a80c1a098b7d81b965e602e8fdfa713`
- Six primary images: front 275×169, side 342×130, rear-quarter 342×123, doors-open 658×465, top 288×127, rear 179×159 px. Their original Git blob IDs are recorded in `evidence-matrix-v3.json`.
- V3 contains 16 generated views at 22.5° intervals, 45 feature IDs, 247 individual crops. Original V3 source cut-outs 354×257 px. The website browser route was visually inspected and confirms the six-photo atlas, V3 view selector, feature selector, crop detail, and 150-part inventory.

## Scope
Assembly owns the cross-view register and 150-ID evidence matrix. This submission maps all 150 catalog IDs to relevant V3 feature traces where there is a defensible visual correspondence. A feature ID is not treated as a production part ID. Interior/mechanical and material IDs with no direct visual feature remain explicitly unknown rather than guessed.

## Measurement convention
Native image coordinates, origin top-left, x right, y down. Feature measurements include traced points, segment endpoints, segment lengths and projected slopes, corner turns, local 2D radius proxies, path length, chord and bounding dimensions from the V2 register. These values are image-space only. The old shared work-dimension register is recorded as historical shared reconstruction context, not promoted to factory specification. Physical angle and radius fields remain null.

## Cross-view observations
The V3 index associates features with their actual frame IDs and nominal azimuths; full per-frame coordinate/segment/corner detail is preserved in the JSON. The same trace can change apparent length, bbox, slope range and corner turns with camera azimuth. Do not average these projected values into a 3D shape. Feature correspondence confidence is reduced where mirrored/occluded surfaces or naming ambiguity occurs.

## Original photo priority
The six original photos and their existing annotation IDs/paths are indexed in the JSON. Existing SVG annotations are preserved in the shared atlas and are not modified. They provide a primary-photo anchor map; direct per-part pixel reconciliation to every original image remains a P0 follow-up and is not claimed complete here.

## Assembly interfaces
The matrix leaves interface fields empty until primary-image edge evidence can be matched across both adjacent parts. No shared 3D datum, seam, gap, mating surface, hinge, fastener, or physical clearance is invented. Hidden/occluded underbody and cabin internals remain unknown.

## P0 status
- 150/150 catalog IDs have an explicit evidence row.
- 127/150 have at least one V3 feature mapping; 23/150 remain without direct V3 feature evidence.
- 45 V3 feature IDs indexed; 247 frame-feature observations.
- 0 geometry/model files created; 0 approval/lock/register changes.
- Full pixel-by-pixel inspection of all 247 crops and reconciliation of all six primary originals is not yet complete. This is a source-indexed evidence baseline, not a claim that all surfaces are fully understood.

## Tests
Run `node tests/validate-p0.mjs` from this directory. It checks 150 unique IDs, exact source manifest pins, feature/frame lookup consistency, measurement availability, null physical fields, and source-coordinate bounds. It does not test physical geometry.
