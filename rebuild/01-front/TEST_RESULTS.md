# 01-front P0 — test results

Source main: `312aac3bf3e75705f8eeefaa00a7044194f10486`  
Department branch: `rebuild/01-front`

## Tests actually executed in this session

| Check | Result |
|---|---:|
| Original photos SHA-256 rehashed vs original manifest | 6/6 PASS |
| V3 original 360 source frames SHA-256 rehashed | 16/16 PASS |
| V3 clean cut-outs SHA-256 rehashed | 16/16 PASS |
| Total actual SHA-256 matches | 38/38 PASS |
| Original photos in ATLAS | 6 |
| Original hand-traced annotations | 113 |
| V3 frames / feature IDs / crops | 16 / 45 / 247 |
| Selected front/door/side feature IDs / instances | 21 / 150 |
| V2 feature / segment / corner rows | 263 / 1,220 / 1,001 |
| Segment-to-feature coordinate consistency | 1,220/1,220 PASS |
| Max segment-length rounding residual | 0.049971 px |
| Max segment-slope rounding residual | 0.049876° |
| Failed segment checks | 0 |
| Physical angle/radius fields in source feature rows | blank/null |
| Generated original-photo overlays | 6 |
| Generated V3 frame overlays | 16 |
| 3D geometry files created | 0 |

The V3 `IMPORT_MANIFEST.md` states that 318 per-file checksums were verified during the coordinator's import. This department independently rehashed 38 source images; it did not rehash all 318 files. `verify-hashes.mjs` is supplied to recheck the complete manifests locally.

## Reproducible local commands (from repository root)

```sh
node rebuild/01-front/scripts/verify-hashes.mjs
node rebuild/01-front/scripts/validate-evidence.mjs
```

The validation script uses only Node built-ins. It checks source manifests, counts, the 26-part matrix, feature/segment/corner consistency, source image dimensions declared in ATLAS, selected feature coverage, overlay counts and the absence of model geometry.

## Not tested / not claimed

- No 3D/CAD dimensions, physical angles, radii, dihedral angles or panel thickness.
- No cross-camera stereo calibration or image registration.
- No hidden/occluded panel or underbody geometry.
- No live V3 website regression by this department; browser context exposed the legacy view and unauthenticated page access failed.
- No production model, geometry, approval, active lock or technical gate.


Additional V3 data checks: 150/150 selected feature instances are bound to their source feature number and closed/open flag from `features.csv`. The evidence matrix explicitly includes all native pixel anchors, each segment length and slope, and each corner turn/interior angle/local 2D radius. The 16 V3 overlays display the correct feature numbers and closed/open paths.
