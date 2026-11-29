# 05-wheels · Technical checks and provenance

## Immutable source state
- Repository: nielscremieapikeys/Project-6
- Main source commit: 312aac3bf3e75705f8eeefaa00a7044194f10486
- Department branch: rebuild/05-wheels, fast-forwarded from its previous head to this main commit with a non-force update.
- No shared files, main, website, approvals, locks or other departments were modified.
- Prior R5/parts branches and PR #14 are historical after the 2026-11-29 reset; no old geometry was reused.

## Byte-level source checks
- Original photographs: 6/6 SHA-256 values recomputed from GitHub-fetched bytes and matched shared/references/original/SHA256SUMS.
- Relevant V3 crops: 36/36 SHA-256 values recomputed from GitHub-fetched bytes and matched the canonical V3 manifest after parsing its escaped separators.
- V3 import manifest reports 320 archive entries and 318 individual file checksums verified.
- V3 SHA256SUMS.txt is currently a single physical line containing literal backslash-n separators. Values parse and match after normalization, but plain sha256sum -c will not read it as a conventional line-based manifest. This is reported, not edited, because shared/main assets are read-only.
- V3 and V2 measurements.json, features.csv, segments.csv and corners.csv were byte-identical in the fetched main tree. Measurements blob SHA: 7775eaa05a80c1a098b7d81b965e602e8fdfa713.

## Data integrity checks
- 16 V3 overview entries indexed; 13 views contain wheel/arch/wheelbase features.
- 36 feature instances across 10 feature IDs: 4 tyre outlines, 24 arch traces, 8 projected wheelbase instances.
- 183 segment records and 151 corner records exported without changing the source register.
- Original six photo records and relevant original annotation paths preserved verbatim.
- Physical angle/radius fields remain null; slopes, turns and local radii remain image-space values.
- All 18 assigned catalogue parts have one evidence row and explicit missing-data/interface notes.
- 15 SVG overlays created using exact source image paths; original photos and canonical V3 images are referenced, not modified.
- No 3D model or production geometry created.

## Reproducible validation
Run from repository root:
```bash
node --test rebuild/05-wheels/tests/validate_evidence.mjs
```
The native Node test suite checks part coverage, feature/frame counts, coordinate bounds, segment length/slope recomputation, corner turns, null physical fields and hash-manifest coverage. It was executed on Node v22.22.1 against a reduced numeric fixture extracted directly from the committed matrix: 9/9 tests passed. The complete source-image byte check is available separately in tests/verify_source_hashes.mjs and runs against a full repository checkout.

Run both commands from the repository root:
\n```bash\nnode --test rebuild/05-wheels/tests/validate_evidence.mjs\nnode rebuild/05-wheels/tests/verify_source_hashes.mjs\n```\n

## Source-instruction conflicts
- AGENTS.md and WORK_RELEASE_P0.md still say the 16 generated images are missing.
- DEPARTMENT_PROMPT_VISIBILITY_V3.md, PROGRESS.md, the V3 README and committed main assets confirm 16 V3 views, 16 sheets and 247 crops are present.
- This department followed the explicit V3 update and canonical assets on main. Stale wording is left unchanged for coordinator resolution.
- The live Roadster Lab is only a viewing aid; GitHub main assets remain the evidence source. No website change was made.
