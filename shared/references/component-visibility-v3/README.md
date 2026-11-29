# Project-6 — Component Visibility Atlas V3

## Canonical GitHub location

The complete V3 visual reference package is now committed directly to this directory on the `main` branch. Departments with access to the private repository can open the images and data files directly. A separate ZIP download is not required.

**GitHub folder:** `shared/references/component-visibility-v3/`

## Images

- `overview/` — 16 enlarged full-car views on a uniform neutral background.
- `component_sheets/` — 16 per-angle sheets with enlarged crops of the traced visible features.
- `feature_crops/frame_XX/` — 247 individual feature crops across the 16 views.
- `source/` — 16 original generated 360-degree source frames.
- `clean_source/` — 16 neutral-background source cut-outs.
- `OVERVIEW_360_contact_sheet.jpg` — 360-degree contact sheet.

## Measurement and lookup data

- `component_visibility_index.json` and `component_visibility_index.csv` — cross-view feature-to-image index.
- `measurements.json`, `features.csv`, `segments.csv` and `corners.csv` — source-pixel measurements and traced feature geometry.
- `SHA256SUMS.txt` — per-file integrity manifest.
- `IMPORT_MANIFEST.md` — record of the verified GitHub import.

The imported archive contained 320 entries. Its original README was not used to overwrite this canonical README; all image and measurement assets were extracted. The import verified 318 individual file checksums.

## Department workflow

1. Fetch the latest `main` branch using the repository concurrency protocol.
2. Read `component_visibility_index.json` to find all images for each relevant feature ID.
3. Open every relevant per-frame crop and compare the same feature across views.
4. Use the measurement register for image-space coordinates, projected segment slopes, lengths, turns and ratios.
5. Record the exact source paths in each department's evidence matrix.

## Measurement limits

- The source cut-outs are 354×257 px. Cropping and upscaling improve framing only and do not add source detail.
- Segment slopes, turns and local radii are image-space estimates, not calibrated physical 3D/CAD values.
- The 247 crops represent visible feature traces, not 247 separate production-part meshes or confirmed panel regions.
- Hidden/occluded interior and underbody parts cannot be reconstructed from these exterior views.
- The six original user photographs remain primary evidence and override generated 360-degree frames if they conflict.

## Approval boundary

This atlas is a visual reference aid only. It does not approve, activate, lock, or modify any of the 150 parts. Existing model geometry, revision history and user approval records remain unchanged.
