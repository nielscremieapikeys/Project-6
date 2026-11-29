# 01-front · P0 evidence review (Component Visibility Atlas V3)

**Epoch:** rebuild-2026-11-29  
**Source main:** `312aac3bf3e75705f8eeefaa00a7044194f10486`  
**Branch:** `rebuild/01-front`  
**Scope:** catalogue parts 001–026 only. Reference analysis, no geometry.

## Deliverables

- `EVIDENCE_MATRIX.csv`: all 26 assigned production IDs mapped to original photo annotations, V3 feature IDs, visible/hidden zones, confidence, interfaces and missing data.
- `evidence/part_feature_map.json`: expanded mapping rationale and per-part evidence.
- `evidence/feature_observations.json`: raw native pixel anchors, segments, slopes, turns, local 2D radii, bounding boxes, path/chord lengths and silhouette ratios for 21 relevant feature IDs / 150 visible instances.
- `evidence/cross_view_summary.csv` and `evidence/cross_view_comparisons.json`: all selected feature instances and nominal opposite-azimuth comparisons.
- `evidence/original_annotations.json`: all 113 original annotation paths from the six primary photographs.
- `evidence/source_manifest.json`: exact main/blob references and SHA-256 manifests.
- `overlays/original-*.svg`: six standalone annotation overlays using the original photo paths.
- `overlays/v3-frame-01.svg` … `v3-frame-16.svg`: 16 per-frame overlays with numbered anchors and segments, projected angles, lengths, ratios, crop IDs and uncertainty.
- `scripts/verify-hashes.mjs` and `scripts/validate-evidence.mjs`: reproducible local checks.

## Reference hierarchy and observations

The six original user photographs remain primary and override V3 if they conflict. The six annotated SVGs and `ATLAS.json` provide 113 preliminary hand-traced paths in each original photo's native coordinate system. The V3 package provides 16 source frames, 16 clean cut-outs, 16 enlarged overviews, 16 component sheets and 247 crops across 45 distinct feature IDs. The clean cut-outs are 354×257 px; upscaling does not add source detail.

The department mapped 21 V3 feature IDs to 001–026, covering 150 feature instances. This is a cross-reference only. A feature ID is a visible 2D trace, not a production part, panel boundary or mesh. In particular:
- `HOOD-L/R` trace projected lines, not full hood surfaces.
- `COWL` is the cowl/windshield-base line, not a complete hood outline.
- `LIGHT-F` traces the visible strip; no separate headlamp recess/emitter trace exists.
- `INTAKE` traces a broad dark opening zone, not its inner duct/depth.
- `ARCH-F-L/R` combines the visible wheel-arch opening/lip silhouette; no independent lip thickness is measured.
- `FASCIA-L/R` is reused on rear-facing frames 06–11; those instances are explicitly excluded from front bumper mapping.
- `SHOULDER-L/R` spans side-body regions and may represent rear shoulder in rear-quarter views.

## Coordinates and measurement limits

Original-photo coordinates use each image's native pixel size, origin top-left, x right, y down. V3 coordinates use native 354×257 px source/cut-out frames, same origin and axes. Do not directly scale original-photo pixels into V3 pixels: there is no calibrated image-to-image transform.

Segment direction follows V2: `atan2(-dy, dx)`, degrees; the unoriented slope is wrapped to [-90°,90°). Signed turn is the shortest change between adjacent projected segment directions. Local radius is a three-point 2D circumcircle proxy in pixels. Width/height percentages are relative to the visible silhouette in that frame. None of these values is a physical 3D angle, CAD radius or millimetre dimension.

The V2 shared work register (4500×2000×1172 mm, wheelbase 2889 mm, etc.) is a reconstruction scale reference only, not a confirmed factory specification and not a part-specific measurement. All physical per-part dimensions, angles and radii remain null.

## Website inspection

The requested Higgsfield route was opened in the connected browser context, but the available tab exposed the legacy six-photo atlas/inventory and not the V3 section. A separate unauthenticated page open did not return content. The coordinator's main-branch `PROGRESS.md` reports the V3 website deployment and its local browser regression, but this department did not independently verify the live V3 UI. All V3 evidence below was inspected directly from the canonical GitHub `main` files. No website or Higgsfield changes were made.

## Status

P0 reference evidence submitted for coordinator review. No 3D geometry, production revisions, approvals, locks or variants were created or changed.
