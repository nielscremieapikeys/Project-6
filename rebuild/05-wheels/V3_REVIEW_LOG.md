# 05-wheels — P0 V3 reference review log

**Reviewed main:** `312aac3bf3e75705f8eeefaa00a7044194f10486`  
**Department branch:** `rebuild/05-wheels`  
**Scope:** production catalogue 095–112 (18 records)  
**Phase:** P0 evidence only. No geometry, approval, lock, variant selection or activation.

## Source and viewing protocol

The current main documents read for this pass are `AGENTS.md`, `00-coordinator/RESET_REBUILD.md`, `00-coordinator/WORK_RELEASE_P0.md`, `00-coordinator/DEPARTMENT_PROMPT_VISIBILITY_V3.md`, `00-coordinator/CONCURRENCY.md`, `00-coordinator/PROGRESS.md`, `shared/references/ATLAS.json`, and `shared/references/component-visibility-v3/README.md`.

The Roadster Lab route was opened in the connected browser session at `/roadster-front-test?photo=front#v3-atlas`. Its V3 browser exposes the 16-view selector, per-view component sheets, feature detail viewer and 247-crop index. The page is a viewing aid; this report's source references and measurements are from canonical GitHub main, not optimized WebP display copies.

V3 canonical package reviewed: `shared/references/component-visibility-v3/`. The register says each clean source is 354×257 px. Upscaling/cropping does not create new detail. The original six user photographs remain primary and override a generated frame if they conflict.

## Six original photographs

| Source | Native size | Wheel evidence |
|---|---:|---|
| `shared/references/original/roadster-front-photo.webp` | 275×169 | FRONT-19 only; ambiguous dark side edges, low confidence |
| `shared/references/original/01-side.webp` | 342×130 | SIDE-15/16 arch arcs, SIDE-17/18 tyre circles, SIDE-21 projected centres |
| `shared/references/original/02-rear-quarter.webp` | 342×123 | QUARTER-17/18 combined wheel/arch, QUARTER-19 five visible rim rays, QUARTER-20 projected centres |
| `shared/references/original/03-doors-open.webp` | 658×465 | No independently traceable wheel detail |
| `shared/references/original/05-top.webp` | 288×127 | No independently traceable wheel detail |
| `shared/references/original/06-rear.webp` | 179×159 | No independently traceable wheel detail |

All six source paths, Git blob IDs and SHA-256 values are recorded in `EVIDENCE_MATRIX.json` and `SOURCE_HASHES.json`. The previous native verifier reports 6/6 original photos and 36/36 relevant crops matching their manifests. This pass did not modify any shared source.

### Original-photo anchor measurements

Coordinate origin is top-left, X right, Y down.

- SIDE-17 front tyre hand-trace: SVG centre approximately (62,88), radius 27 px, diameter 54 px.
- SIDE-18 rear tyre hand-trace: SVG centre approximately (282,86), radius 28 px, diameter 56 px.
- SIDE-15 front arch: `M34 90 Q35 61 62 59 Q87 59 93 89`.
- SIDE-16 rear arch: `M252 85 Q253 56 282 55 Q311 57 314 84`.
- SIDE-21 projected centres: (62,88)→(282,86), 220.009 px, +0.521°. The annotated body-span ratio is 64.9%. This is a 2D projected line, not calibrated wheelbase.
- QUARTER-17/18 are combined wheel-and-arch traces and do not independently isolate tyre from body.
- QUARTER-20: (22,72)→(183,86), 161.608 px, -4.970°. Explicitly not actual wheelbase.
- QUARTER-19 starts at (183,86) and has five visible rays: S1 end (179,60), 26.306 px, +98.746°; S2 (201,72), 22.804 px, +37.875°; S3 (200,103), 24.042 px, -45°; S4 (177,113), 27.659 px, -102.529°; S5 (162,86), 21 px, -180°. These five lines do not establish total spoke count or blade geometry.

The shared work-dimension register lists wheelbase 2889 mm, front/rear nominal wheel diameters 718/772 mm, tyre widths 255/290 mm and track 1630 mm. These are provisional reconstruction references only, not factory-confirmed dimensions and not a pixel calibration.

## V3 cross-view feature coverage

The index contains 16 overview views. Wheel-related evidence occurs in 13 frames:

| Frame | Azimuth | Wheel feature IDs |
|---:|---:|---|
| 03 | 45° | ARCH-F-L, ARCH-R-L |
| 04 | 67.5° | ARCH-F-L, ARCH-R-L |
| 05 | 90° | ARCH-F-L, ARCH-R-L, WHEEL-F-L, WHEEL-R-L, WB-L |
| 06 | 112.5° | ARCH-F-L, ARCH-R-L, WB-L |
| 07 | 135° | ARCH-F-L, ARCH-R-L, WB-L |
| 08 | 157.5° | ARCH-R-L |
| 10 | 202.5° | ARCH-R-R, ARCH-F-R |
| 11 | 225° | ARCH-R-R, ARCH-F-R, WB-R |
| 12 | 247.5° | ARCH-R-R, ARCH-F-R, WB-R |
| 13 | 270° | ARCH-R-R, ARCH-F-R, WHEEL-R-R, WHEEL-F-R, WB-R |
| 14 | 292.5° | ARCH-R-R, ARCH-F-R, WB-R |
| 15 | 315° | ARCH-R-R, ARCH-F-R, WB-R |
| 16 | 337.5° | ARCH-F-R |

Frames 01, 02 and 09 contain no wheel-specific feature trace. Across the 13 relevant frames the evidence matrix indexes 36 feature instances: 24 arch traces, 4 tyre outlines and 8 projected wheelbase traces, across 10 IDs. Exact crop paths and crop hashes are stored per instance in the matrix.

### Exact V3 tyre-outline anchors

- Frame 05, WHEEL-F-L: (88,128), (106,134), (118,153), (116,173), (104,187), (86,191), (69,184), (59,167), (60,148), (72,134), closure to (88,128). Path 191.1 px; bbox 59×63 px.
- Frame 05, WHEEL-R-L: (312,120), (328,125), (339,142), (339,161), (328,176), (312,180), (296,174), (286,157), (287,139), (297,126), closure to (312,120). Path 178.5 px; bbox 53×60 px.
- Frame 13, WHEEL-R-R: (65,122), (83,127), (98,145), (100,164), (92,182), (77,192), (58,190), (43,178), (35,159), (39,140), (51,128), closure to (65,122). Path 209.5 px; bbox 65×70 px.
- Frame 13, WHEEL-F-R: (293,125), (310,130), (320,145), (322,164), (314,181), (300,190), (283,187), (269,174), (264,156), (271,139), (283,129), closure to (293,125). Path 190.1 px; bbox 58×65 px.

These are hand-traced projected contours, not calibrated physical circles. Front perimeter difference between frames 05 and 13 is 0.52%; rear perimeter difference is 17.37%. The discrepancy is retained, not averaged or mirrored. Perspective, occlusion, crop framing and trace variation remain possible causes.

### Segment and curvature evidence

The machine-readable evidence contains 183 projected segment records and 151 projected corner records. Each segment retains its start/end pixel coordinates, pixel length and signed image-plane direction. Each corner retains the point coordinate, signed turn, image-plane interior-angle proxy and three-point circumcircle radius in pixels.

Across the wheel-relevant dataset, arch local radii and segment directions vary by view. Examples include the sharp rear-arch corner in frame 03 (ARCH-R-L, turn -70.2°, local radius 9.9 px) and the frame 08 rear-arch turn -87.3°, radius 9.5 px. These are local 2D trace descriptors, not physical wheel-arch radii or 3D tangent changes. Physical angle and CAD-radius fields remain null.

## Part-to-feature evidence matrix

The complete 18-row matrix is `PART_EVIDENCE_MATRIX.csv`; full feature links and all anchors are in `EVIDENCE_MATRIX.json`.

| Parts | Mapping | Confidence / visibility |
|---|---|---|
| 095–098 | Front rim lip, hub, spoke, complete rim → WHEEL-F-L/R, SIDE-17, WB-L/R | Low; tyre outline visible, rim internals not separated |
| 099–102 | Rear rim lip, hub, spoke, complete rim → WHEEL-R-L/R, QUARTER-18/19 | Low–medium only for five visible ray directions |
| 103 | Front tyre body → WHEEL-F-L/R, SIDE-17, QUARTER-17 | Medium–high for image-space outer trace only |
| 104 | Front tread → no direct tread feature | No evidence |
| 105 | Rear tyre body → WHEEL-R-L/R, SIDE-18, QUARTER-18 | Medium for image-space trace only; opposite-side discrepancy |
| 106 | Rear tread → no direct tread feature | No evidence |
| 107–108 | Front/rear rotors → dark regions behind spokes only | Not independently separable |
| 109–110 | Front/rear calipers | Occluded / not identifiable |
| 111–112 | Complete front/rear wheel assemblies → tyre, centreline and nearby arch traces | Outer projected envelope only; internals unknown |

A feature ID is a visual trace key, not a production part ID. No individual spoke count, rim section, hub mounting face, brake component or hidden wheel surface is inferred.

## Interfaces and missing references

- Front arch openings/lips: catalogue 019–022 (01-front).
- Rear arch openings/lips: 061–064 (04-rear-and-spoiler).
- Wheel rotation/steering: 139–141 (08-animations); suspension: 142.
- Brake stack: 107/108 rotors and 109/110 calipers.
- Wheel stack: 095–106; complete assembly catalogue entries 111/112.

Missing: calibrated wheel centres and axle datums; camber/toe and wheel-plane orientation; tyre section, bead, carcass and tread; rim lip/barrel/bead-seat/width/offset; hub bore/bolt pattern/mounting face; brake rotor and caliper geometry; upright/suspension/steering axis and limits; inner sidewalls and dynamic tyre-to-arch/body clearance. No definitive interface dimensions can be read from the current images.

## Overlays and reproducibility

Fifteen SVG overlays are committed under `overlays/`: original side and quarter, plus V3 frames 03–08 and 10–16. They reuse canonical source image paths and use the shared top-left/X-right/Y-down coordinate convention. Numbered feature anchors and segment labels are cross-referenced to `SEGMENTS.csv` and `CORNERS.csv`.

Reproduce the numerical validation from repository root:
```bash
node --test rebuild/05-wheels/tests/validate_evidence.mjs
node rebuild/05-wheels/tests/verify_source_hashes.mjs
```
The committed run record is Node v22.22.1, 9/9 numerical fixture assertions passed; source verifier covers 6 original photos + 36 V3 crops. In this follow-up, the nine numerical invariants were independently re-executed against the committed JSON in the connector runtime: 9/9 passed (part coverage; view/feature counts; coordinate bounds; segment length/slope recomputation; corner turns; null physical angle/radius fields; source hash record coverage; P0 no-geometry/approval/lock/activation invariants). This connector check did not re-hash binary image bytes.

## P0 boundary

No geometry/model files created. No user approvals or locks modified. No design variant selected. No other department, shared source, main branch or Higgsfield website changed. The evidence package is a reference-analysis candidate awaiting coordinator review, not a production release.
