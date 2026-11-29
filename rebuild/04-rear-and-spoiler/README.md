# P0 Reference Evidence — 04 Rear and Spoiler

Base main: `312aac3bf3e75705f8eeefaa00a7044194f10486`  
Branch: `rebuild/04-rear-and-spoiler`  
Scope: parts 057–094 (38 records).

Phase P0 only. No 3D geometry, no variant choice, no approval/lock changes.

## Deliverables
- `evidence/evidence-matrix.json`: all 38 part rows, original annotation paths, V3 feature IDs, pixel anchors, segments, slopes, turns, local radii, bbox/ratios, cross-view summaries, crop paths and hashes.
- `evidence/part-evidence-matrix.csv`: one row per assigned production part.
- `evidence/feature-observations.csv`: detailed measurements by feature and frame, including points, segments and corners.
- `evidence/source-integrity.json`: exact Git blob IDs and SHA-256 manifest values.
- `evidence/cross-view-comparison.md`, `evidence/interfaces-and-missing.md`, `evidence/measurement-conventions.md`, `evidence/visual-review-log.md`.
- `evidence/overlay-index.md` and five annotated source-frame SVG overlays.
- `evidence/360-provenance-note.md`: unresolved distinction between the missing masterprompt originals and the available V2/V3 atlas frames.
- `tests/verify_evidence.mjs`: native Node integrity and schema checks.

## Key findings
- V3 atlas: 45 feature IDs and 247 crops. This department maps 38 production IDs to a subset of visual traces; feature IDs are not production-part IDs.
- Rear light, rear panel, plate zone, diffuser perimeter and four round openings are visible. Opening function remains unknown.
- Rear shoulder and wheel-arch traces appear across multiple views, but all pixel measurements remain projections.
- No spoiler-specific feature or visible spoiler component appears in the six original photos or 16 V3 views. Parts 087–094 remain unobserved.
- Work-register dimensions are reconstruction references, not verified factory specifications. No pixel-to-mm conversion or physical CAD angle/radius is claimed.

## Website check
The route reports deployed. The connected browser tab still exposed cached six-photo atlas/inventory content and did not show the V3 section. Canonical V3 GitHub assets were inspected directly; no website modification or deployment was attempted.

## Reproducibility
Run `node rebuild/04-rear-and-spoiler/tests/verify_evidence.mjs` from repository root after checkout. The script is included but has not been run in a local repository checkout during this session.
