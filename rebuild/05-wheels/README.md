# Project-6 · 05-wheels · P0 reference evidence

**Status:** P0 evidence only. No geometry, part approval, lock or production activation.

## Scope
The assigned catalogue range is 095–112 (18 parts). This package maps those production IDs to the original photographs and V3/V2 feature IDs. A feature ID is not a production part ID.

## Files
- [EVIDENCE_MATRIX.json](EVIDENCE_MATRIX.json): complete source-linked evidence, coordinates, segments/corners, part mapping, cross-view comparison and hashes.
- [V3_REVIEW_LOG.md](V3_REVIEW_LOG.md): latest-main V3 reference review, source/image-space anchors, cross-view comparison, interfaces and limitations.
- [PART_EVIDENCE_MATRIX.csv](PART_EVIDENCE_MATRIX.csv): one row per assigned production part.
- [FEATURE_VIEW_MATRIX.csv](FEATURE_VIEW_MATRIX.csv): 36 relevant feature instances across 13 V3 views.
- [SEGMENTS.csv](SEGMENTS.csv): every measured projected segment and slope.
- [CORNERS.csv](CORNERS.csv): every measured projected turn and local 2D radius.
- [ORIGINAL_PATHS.csv](ORIGINAL_PATHS.csv): original-photo wheel annotations and uncertain front edge.
- [SOURCE_HASHES.json](SOURCE_HASHES.json): main commit, source hashes, original photos, V3 crop hashes and auxiliary atlas hashes.
- [CROSS_VIEW_COMPARISON.md](CROSS_VIEW_COMPARISON.md): view-to-view numerical comparison.
- [MISSING_DATA.md](MISSING_DATA.md): hidden/unknown geometry and required interfaces.
- [TECHNICAL_CHECKS.md](TECHNICAL_CHECKS.md): performed checks, limitations and source conflicts.
- [PROGRESS.md](PROGRESS.md): department progress.
- [tests/validate_evidence.mjs](tests/validate_evidence.mjs): native Node numerical validation suite.
- [tests/verify_source_hashes.mjs](tests/verify_source_hashes.mjs): native Node SHA-256 verification for all 6 original photos and 36 relevant V3 crops.
- [overlays/](overlays/): 15 annotated SVG views. V3 overlays reference unchanged canonical clean-source images by relative path.

## Visual overlays
- [Original side](overlays/original-side.svg)
- [Original rear quarter](overlays/original-quarter.svg)
- V3 overlays: frames 03–08 and 10–16. Each shows the exact 354×257 source image, feature paths, numbered anchors and segment numbers; the side panel lists segment lengths/slopes and feature ratios. Full corner values are in CORNERS.csv.

## Coordinate rules
Original images use native ATLAS.json pixels. V2/V3 cut-outs use 354×257 pixels, origin top-left, X right, Y down. Segment slope uses atan2(-Δy, Δx) in degrees. No pixel-to-millimetre conversion is applied.

## Important limits
The shared work-dimension register is a reconstruction reference, not confirmed factory data. Physical wheel dimensions, 3D angles, CAD radii, offsets and clearances remain uncalibrated or unknown. The original six photographs override generated 360 views if they conflict.
