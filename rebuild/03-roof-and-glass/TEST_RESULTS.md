# P0 validation results

<badge>PASS</badge> Preview validation executed with Node.js v22.22.1, V8 12.4.254.21-node.35, Linux x64.

Command:
```bash
node rebuild/03-roof-and-glass/tests/validate_p0.mjs --preview-root /path/to/app/public/project6-atlas
```

Result: **827 checks passed**. The run covered 14 parts, 96 relevant feature observations, 341 projected segments, 245 projected corners, 16 V3 frames, 6 original photos, all 96 preview crops and all 16 source/clean/overview/component-sheet preview assets. The six original photo byte hashes match the canonical original/SHA256SUMS manifest exactly. ATLAS.json and V3 measurements.json website copies match their canonical Git blob IDs exactly.

Additional source-consistency run in the analysis runtime: **96/96** V3 feature measurement records match canonical main measurements.json exactly for points, segments, corners and path length; **44/44** selected original annotation paths match canonical ATLAS.json. CSV row counts: 14 part mappings, 96 V3 feature rows, 230 original anchor rows.

Canonical V3 PNG/JPG SHA-256 values and Git blob IDs are recorded from main's SHA256SUMS/tree. They were not independently recomputed from binary source files in this environment because the GitHub connector's binary file reader does not decode those files. The website WebP previews are not substituted for canonical files. The full-clone test mode in validate_p0.mjs recomputes all canonical binary hashes when run from a complete repository clone.

The original V2 binary measurement/angle PNGs could not be decoded through the connector. Their canonical JSON/CSV were read and detailed overlays generated from the coordinate register. No production geometry, approvals, locks, variant selections, main or website files were changed.


## Independent numerical consistency audit

A separate JavaScript analysis-runtime recomputation of the canonical V3 measurement records confirmed 96 features / 14 IDs, 341 segments and 245 corners. Recomputed values match all published 0.1-rounded segment lengths/slopes, path lengths, chords, chord slopes, signed turns, interior angles and finite local radii exactly after the same rounding; integer pixel bounding boxes also match exactly. There are 172 finite local-radius proxies and 73 null values. All physical angle/radius fields remain null. A reproducible Node test was added at `tests/audit_measurements.mjs`; native Node replay remains pending because the sandbox execution service was unavailable during this pass. This is an image-space data consistency check, not physical calibration or 3D validation.
