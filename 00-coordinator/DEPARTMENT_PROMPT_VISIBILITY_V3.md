# Project-6 — P0 Reference Visibility Update — required by all ten departments

The coordinator has published the Component Visibility Atlas V3 download guide in the central repository:

shared/references/component-visibility-v3/README.md

Before doing any further reference analysis, fetch the latest main branch, read the guide, download the ZIP from its verified CloudFront URL, and extract it locally or in your working environment. Then read:
- AGENTS.md
- 00-coordinator/WORK_RELEASE_P0.md
- the extracted README.md
- component_visibility_index.json
- the relevant frame_XX_component_visibility.png sheets
- every individual feature crop listed for your assigned feature IDs

## What V3 contains
- 16 enlarged full-car views on a uniform neutral background.
- 16 per-angle component visibility sheets.
- 247 individual feature crops covering 45 distinct visible feature IDs.
- Original source frames and neutral-background cut-outs.
- A searchable JSON/CSV index mapping feature IDs to every available view.
- The original V2 measurement JSON/CSV registers.

The 263 existing traces include 16 overall silhouettes; the 247 crops cover the remaining visible feature instances.

## Required work for your department
1. Map every one of your assigned part IDs to the relevant visible feature IDs and source frames. Do not assume a feature ID equals a production part ID.
2. Open all crops for each relevant feature across all 16 angles. Compare the same feature across views.
3. Identify which part surfaces, edges, seams, corners, curves, slopes and transitions are actually visible.
4. Record pixel-space coordinates, widths/heights, projected segment slopes, turns and ratios from the existing measurement register. Keep the original coordinate system and feature IDs unchanged.
5. For each assigned part, explicitly record: visible evidence, occluded/hidden zones, confidence, cross-view matches, required interfaces, and missing references.
6. Do not invent hidden geometry, unobserved panel boundaries, physical 3D angles, CAD radii, or factory dimensions. The source cut-outs are 354×257 px; upscaling improves framing only and does not add detail.
7. Keep projected image-space measurements separate from physical 3D dimensions. Physical angles/radii remain unknown unless independently calibrated.
8. The six original user photographs remain the primary evidence and override generated 360-degree frames if they conflict.
9. Work only in your own department folder and branch. Do not edit main, other departments, the shared atlas, approval registers, or the website.
10. Do not start 3D production modelling unless a separate coordinator release explicitly permits it. Do not select between unresolved design variants.
11. Add your evidence matrix, annotated views, missing-reference list, tests and a concise report to your branch. Open or update your own pull request and notify the coordinator through your assigned issue.

## Important status rule
V3 is a visual reference aid, not user approval. It does not approve, activate, lock, or replace any of the 150 parts. Preserve every existing approval and revision record.

Report concrete files, source IDs, tests actually run, uncertainties, and blockers. Never claim that an unseen part is fully documented.
