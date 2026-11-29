# 08 Animations — P0 reference analysis

Source-pinned reference-only assessment for production parts 139–149 after the 2026-11-29 reset.

- `EVIDENCE_MATRIX.md`: 11-part evidence matrix.
- `evidence.json`: machine-readable part-to-feature/frame mapping and original annotations.
- `measurements.json`: point/segment/corner data for door/wheel/WB and contextual arch/light features.
- `cross-view-comparison.md`: 16-angle and projection comparison.
- `missing-data.md`: unresolved references and interfaces.
- `source-manifest.json`: pinned main commit, Git blob SHA-1 and SHA-256 records.
- `annotated/`: four V3 frame overlays and one original open-door overlay.
- `tests/verify-p0-evidence.mjs`: dependency-free Node ESM integrity checks.
- `tests/TEST_RESULTS.md`: checks executed in this session and limitations.

Run from repository root: `node rebuild/08-animations/tests/verify-p0-evidence.mjs`.

P0 only. No 3D model, geometry, animation, approval, lock or production activation was created.
