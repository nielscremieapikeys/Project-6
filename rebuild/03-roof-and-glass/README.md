# P0 Reference Analysis — 03 Roof & Glass

Main `312aac3bf3e75705f8eeefaa00a7044194f10486` · branch `rebuild/03-roof-and-glass` · parts 043–056 only. No model geometry, variants, approvals, locks, main or website changes.

- 14 production parts mapped separately from feature IDs.
- Six original photos; byte hashes independently verified against original/SHA256SUMS, 6/6 match.
- 16 V3 camera angles, 16 component sheets and 96 relevant crops across 14 feature IDs.
- 341 projected segments and 245 projected corner records.
- V2 register: 263 traces, 1220 segments, 1001 corners.

## Key findings
1. WINDSHIELD supports both 043 contour and 044 visible surface; the trace is not a surface patch.
2. GLASS-SIDE-L/R mostly trace lower edges, not closed glass outlines.
3. GLASS-REAR frames 10–11 have unusually different slope/turn sequences from frames 8–9; low confidence.
4. No unique feature ID for 051 roof glass or 053/054 silver roof trim. ROOF means roof contour.
5. No original right-side profile; right-side shape relies more heavily on generated V3.
6. Doors-open image is not a closed cockpit reference.
7. Physical dimensions, angles, CAD radii, glass thickness, seals and hidden geometry remain null.

See `evidence_matrix.json`, `v3_feature_measurements.json`, `original_annotation_measurements.json`, CSVs and `overlays/` for the complete evidence. V3 overlays use relative links to canonical clean_source PNGs; original overlays use byte-identical original photos.

## V2 binary sheet limitation
The GitHub file connector cannot decode original V2 binary PNG measurement/angle sheets. The canonical V2 JSON/CSV were read; equivalent detailed overlays were generated from those coordinates and V3 clean-source views. Original V2 PNG links are in `V2_REFERENCE_LINKS.md` and were not altered.

Run `node rebuild/03-roof-and-glass/tests/validate_p0.mjs --repo-root .` from a full clone.
