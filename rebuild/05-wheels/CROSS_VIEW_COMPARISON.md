# 05-wheels · Cross-view comparison

## Original photographs
- 01-side.webp (342×130): SIDE-15/16 wheel-arch arcs, SIDE-17/18 hand-traced tyre circles, SIDE-21 projected wheel-centre line.
- 02-rear-quarter.webp (342×123): QUARTER-17/18 combined wheel-and-arch contours, QUARTER-19 five rear-rim direction rays, QUARTER-20 projected centre line explicitly marked as not actual wheelbase.
- roadster-front-photo.webp (275×169): FRONT-19 is a low-confidence ambiguous dark side edge, not a reliable wheel trace.
- 03-doors-open.webp, 05-top.webp, 06-rear.webp: no independently separable wheel contour or brake/tread evidence in the original annotations.

## V3 view coverage
All 16 V3 overview angles were reviewed. Wheel-related features occur in frames 03–08 and 10–16 (13 views). All 36 relevant crops were opened: 4 tyre-outline instances, 24 arch instances and 8 projected wheelbase instances.

| View | Azimuth | Wheel evidence |
|---|---:|---|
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

Frames 01, 02 and 09 have no wheel-specific feature crops and do not resolve tyre, rim or brake detail.

## Centre-line comparisons
- Original side: SIDE-21 from (62,88) to (282,86), 220.0 px, +0.52°. This is 64.9% of the traced 339 px body span.
- V3 frame 05 / 90°: WB-L 224.2 px, 65.3% of visible silhouette width.
- V3 frame 13 / 270°: WB-R 226.0 px, 67.3% of visible silhouette width.
- Original quarter: QUARTER-20 from (22,72) to (183,86), 161.6 px, -4.97°. Its annotation explicitly says projected centres, not actual wheelbase.
- Across all WB features the projected length ranges from 116.6 to 226.0 px as azimuth changes. This is not a physical wheelbase range.

## Tyre outline comparisons
- Front tyre: frame 05 191.1 px (bbox 59×63); frame 13 190.1 px (bbox 58×65). Perimeter difference 0.52% relative to frame 05.
- Rear tyre: frame 05 178.5 px (bbox 53×60); frame 13 209.5 px (bbox 65×70). Perimeter difference 17.37% relative to frame 05.
- The opposite-side rear discrepancy is materially larger than the front discrepancy. No averaging or pixel-to-mm conversion is justified.

## Arch comparison
- Front arch: frame 05 110.8 px vs frame 13 103.0 px (7.04% difference relative to frame 05).
- Rear arch: frame 05 98.7 px vs frame 13 125.0 px (26.65% difference relative to frame 05).
- Opposite-side projected contours do not match exactly. Perspective, occlusion, crop framing and manual-trace variation are plausible; no physical symmetry is inferred.

## Original rear-rim spoke directions
QUARTER-19 contains five rays from image-space centre (183,86):
- QUARTER-19-S1: 26.3 px at 98.7°
- QUARTER-19-S2: 22.8 px at 37.9°
- QUARTER-19-S3: 24.0 px at -45.0°
- QUARTER-19-S4: 27.7 px at -102.5°
- QUARTER-19-S5: 21.0 px at -180.0°
These are visible line directions only. They do not establish complete spoke count, blade boundaries or 3D sweep.

## Shared reconstruction dimensions
The V2/V3 register gives wheelbase 2889 mm, front/rear wheel diameters 718/772 mm, front/rear tyre widths 255/290 mm and track 1630 mm. The V2 README identifies these as shared reconstruction reference values, not confirmed Tesla factory specifications. They were not derived from pixels or used to calibrate any contour.
