

## 0. Visual review website

Use the shared visual browser at:

https://bayside-open-world.higgsfield.app/roadster-front-test

The page retains the six original annotated photographs and the right-hand 150-part inventory. Its V3 section provides 16 enlarged neutral-background views, 16 component sheets, 247 searchable detail crops and cross-angle feature comparison. It is a viewing aid only. The canonical evidence and measurement data remain the files committed in `shared/references/component-visibility-v3/` on Project-6 `main`; do not treat the website's optimized WebP display copies as source files or as approval/status records.

When the updated page is deployed, use it to visually inspect the views and detail crops. If the page is unavailable, read the same canonical image and data files directly from GitHub.

# Project-6 — P0 Reference Visibility Update — required by all ten departments

The Component Visibility Atlas V3 is now committed directly to the `main` branch. Do not rely on the external ZIP as the primary source and do not wait for a separate download.

## 1. Fetch the shared reference assets

Fetch the latest `main` branch according to the current concurrency protocol. The canonical atlas is located at:

`shared/references/component-visibility-v3/`

Read:
- `README.md`
- `IMPORT_MANIFEST.md`
- `component_visibility_index.json`
- `component_visibility_index.csv`
- `measurements.json`
- `features.csv`
- `segments.csv`
- `corners.csv`
- `SHA256SUMS.txt`

Images are committed directly in these folders:
- `overview/` — 16 enlarged neutral-background full-car views.
- `component_sheets/` — 16 per-angle component visibility sheets.
- `feature_crops/frame_XX/` — 247 individual feature crops across the 16 views.
- `source/` — 16 source 360-degree frames.
- `clean_source/` — 16 neutral-background cut-outs.
- `OVERVIEW_360_contact_sheet.jpg` — contact sheet.

Use the exact paths from the JSON/CSV index. All assets are accessible from the private GitHub repository to collaborators with repository access.

## 2. Map your assigned parts to visual evidence

For every assigned part ID:
1. Map the production part ID to relevant feature IDs and source frames. A feature ID is not automatically a production part ID.
2. Open every relevant crop across all available views.
3. Compare the same feature across different azimuths.
4. Identify visible surfaces, edges, seams, corners, curves, slopes and transitions.
5. Record pixel-space coordinates, projected segment slopes, turns, lengths and ratios using the measurement register.
6. Record visible evidence, occluded zones, confidence, cross-view matches, required interfaces and missing references.
7. Link every conclusion to exact image paths and feature IDs.

## 3. Measurement and evidence rules

Keep these categories separate:
- Directly observed image-space measurements.
- Estimated image-space measurements.
- Calibrated physical 3D dimensions.
- Unknown or occluded geometry.

Do not invent hidden geometry, physical 3D angles, CAD radii, panel boundaries or factory dimensions. Upscaling and cropping improve framing only; they do not add source detail.

The six original user-supplied reference photographs remain primary evidence and override generated 360-degree frames if they conflict.

## 4. GitHub and approval rules

- Work only in your own department folder and branch.
- Do not edit `main`, other departments, the shared atlas, approval registers or the website.
- Preserve all existing revisions and user approvals.
- Do not select between unresolved design variants.
- Do not start production modelling unless a separate coordinator release explicitly permits it.
- Do not modify, rename or regenerate the shared reference images.

## 5. Required deliverables

Add to your own branch:
- Part-to-feature evidence matrix.
- Annotated reference views with exact source paths.
- Cross-view comparisons.
- Measured pixel coordinates, projected angles/slopes and ratios.
- Explicit uncertainty and occlusion notes.
- Missing-reference/interface list.
- Tests actually run and results.
- Updated progress report.

Open or update your department pull request and notify the coordinator through your assigned GitHub issue.

## 6. Status rule

The atlas is a reference aid only. It does not approve, activate, lock, replace or modify any of the 150 parts. Preserve every existing approval and revision record.

Report concrete files, exact source IDs, tests actually run, uncertainties and blockers. Never claim that an unseen part is fully documented.
