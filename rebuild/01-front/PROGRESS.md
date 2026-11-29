# 01-front · P0 progress

- Source main: `312aac3bf3e75705f8eeefaa00a7044194f10486`.
- Branch: `rebuild/01-front`.
- Scope: catalogue parts 001–026 (26/26 mapped in the P0 evidence matrix).
- Original evidence: 6 photos, 113 annotations, all six original annotated SVGs reviewed.
- Supplemental V3: 16 source frames, 16 clean cut-outs, 16 enlarged overviews, 16 component sheets, 247 crops, 45 feature IDs. 21 selected feature IDs yield 150 visible feature instances relevant to front/door/side interfaces.
- V2 measurement register: 263 features, 1,220 segments, 1,001 corners. All 1,220 segment endpoints and rounded lengths/slopes matched their feature point arrays; max residuals 0.049971 px and 0.049876°.
- Source integrity: 38 SHA-256 image rehashes passed (6 original photos + 16 V3 source frames + 16 clean cut-outs). V3 import manifest records 318 per-file checksums verified at import; this department did not rehash all 318.
- Generated 6 original-photo SVG overlays and 16 V3 frame SVG overlays with anchors, segments, slopes, turns, radii and ratios.
- No 3D geometry, physical part dimensions, physical angles/radii, approvals, active locks or variants created.
- Live V3 website UI was not independently confirmed; canonical GitHub main assets were used.

See `README.md`, `EVIDENCE_MATRIX.csv`, `evidence/`, `overlays/` and `TEST_RESULTS.md`.

- Pull request: https://github.com/nielscremieapikeys/Project-6/pull/24 (open; not merged).
- Coordinator handoff: issue https://github.com/nielscremieapikeys/Project-6/issues/3 updated with P0 V3 results.
- Branch is based on current main and is 5 evidence commits ahead, 0 behind; all changes remain inside `rebuild/01-front/`.
