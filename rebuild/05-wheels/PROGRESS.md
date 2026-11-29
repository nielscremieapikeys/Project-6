# 05-wheels · P0 progress

- Source main: 312aac3bf3e75705f8eeefaa00a7044194f10486
- Branch: rebuild/05-wheels
- Assigned catalogue parts: 18/18 (095–112) have an evidence row.
- Original photographs: 6/6 reviewed; wheel annotations: SIDE-15/16/17/18/21, QUARTER-17/18/19/20; FRONT-19 retained as low-confidence ambiguous evidence.
- V3: all 16 overview angles reviewed; all 36 relevant feature crops across 13 frames reviewed.
- V3 feature IDs: WHEEL-F-L, WHEEL-R-L, WHEEL-F-R, WHEEL-R-R, ARCH-F-L, ARCH-R-L, ARCH-F-R, ARCH-R-R, WB-L, WB-R.
- Numeric exports: 36 feature instances, 183 projected segments, 151 projected corner records.
- Annotated overlays: 15 SVGs (2 original-photo overlays + 13 V3 frame overlays).
- Source hash checks: 6/6 original photos and 36/36 relevant V3 crops passed.
- Native Node validation: Node v22.22.1, 9/9 numerical evidence tests passed against a fixture extracted from the committed matrix.
- Geometry created: 0. Approvals changed: 0. Locks changed: 0. Production activation: 0.
- Remaining blockers: calibrated physical wheel data, rim/hub internals, tyre tread, brake stack, steering/suspension envelope and dynamic clearances.
- Coordinator note: stale "16 frames missing" wording in AGENTS.md and WORK_RELEASE_P0.md conflicts with the later V3 prompt and committed V3 atlas. V3 SHA256SUMS.txt also uses escaped newline separators. Both are documented in TECHNICAL_CHECKS.md; neither shared source was modified.

- V3 follow-up review log added: 6 original references, 16 indexed V3 views, 13 wheel-relevant frames, 36 feature instances, 183 segments, 151 corners; 9/9 connector-side numerical invariants re-executed.
- Roadster Lab V3 browser reviewed in the connected session; canonical GitHub main remains the evidence source. Existing PR #28 updated, no duplicate PR created.
