# Cross-view comparison — 08 Animations P0

## All 16 camera azimuths

- Frame 01: undefined°; LIGHT-F
- Frame 02: undefined°; LIGHT-F
- Frame 03: undefined°; LIGHT-F, ARCH-F-L, ARCH-R-L
- Frame 04: undefined°; LIGHT-F, ARCH-F-L, ARCH-R-L
- Frame 05: undefined°; LIGHT-F, ARCH-F-L, ARCH-R-L, DOOR-F-L, DOOR-R-L, WHEEL-F-L, WHEEL-R-L, WB-L
- Frame 06: undefined°; ARCH-F-L, ARCH-R-L, DOOR-F-L, DOOR-R-L, WB-L, LIGHT-R
- Frame 07: undefined°; ARCH-F-L, ARCH-R-L, WB-L, LIGHT-R
- Frame 08: undefined°; ARCH-R-L, LIGHT-R
- Frame 09: undefined°; LIGHT-R
- Frame 10: undefined°; LIGHT-R, ARCH-R-R, ARCH-F-R
- Frame 11: undefined°; LIGHT-R, ARCH-R-R, ARCH-F-R, WB-R
- Frame 12: undefined°; LIGHT-R, ARCH-R-R, ARCH-F-R, WB-R, DOOR-R-R, DOOR-F-R
- Frame 13: undefined°; LIGHT-F, ARCH-R-R, ARCH-F-R, WB-R, DOOR-R-R, DOOR-F-R, WHEEL-R-R, WHEEL-F-R
- Frame 14: undefined°; LIGHT-F, ARCH-R-R, ARCH-F-R, WB-R, DOOR-R-R
- Frame 15: undefined°; LIGHT-F, ARCH-R-R, ARCH-F-R, WB-R
- Frame 16: undefined°; LIGHT-F, ARCH-F-R

The 16 frames are camera azimuths, not time samples. All 21 direct door/wheel/WB crops were visually reviewed.

## Door seam traces

| Feature | Frame / azimuth | Path | Chord | BBox | Segment slopes (°) | Corner turns (°) |
|---|---:|---:|---:|---:|---|---|
| DOOR-F-L | 05 / undefined° | 53.2 px | 53.1 px | 3×53 px | -90.0, -96.3 | -6.3 |
| DOOR-R-L | 05 / undefined° | 56.9 px | 56.5 px | 13×55 px | -84.8, -73.3, -69.0 | 11.5, 4.3 |
| DOOR-F-L | 06 / undefined° | 48.2 px | 48.2 px | 4×48 px | -94.6, -95.0 | -0.4 |
| DOOR-R-L | 06 / undefined° | 53.5 px | 53.4 px | 12×52 px | -99.5, -105.9 | -6.5 |
| DOOR-R-R | 12 / undefined° | 61.6 px | 60.4 px | 25×55 px | -54.2, -76.9 | -22.6 |
| DOOR-F-R | 12 / undefined° | 51.1 px | 51.0 px | 2×51 px | -94.4, -87.7 | 6.7 |
| DOOR-R-R | 13 / undefined° | 56.7 px | 56.6 px | 20×53 px | -66.8, -71.0 | -4.2 |
| DOOR-F-R | 13 / undefined° | 51.8 px | 51.8 px | 9×51 px | -78.2, -81.6 | -3.3 |
| DOOR-R-R | 14 / undefined° | 48.7 px | 48.7 px | 8×48 px | -81.6, -79.2 | 2.4 |

These are low-confidence possible seam traces, not confirmed panel boundaries or hinge locations.

## Wheel contours

| Feature | Frame / azimuth | Path | Chord | BBox | Slope range | Max absolute turn | Width/height |
|---|---:|---:|---:|---:|---:|---:|---:|
| WHEEL-F-L | 05 / undefined° | 191.1 px | 0.0 px | 59×63 px | -167.5…157.6° | 39.3° | 0.937 |
| WHEEL-R-L | 05 / undefined° | 178.5 px | 0.0 px | 53×60 px | -166.0…159.4° | 39.7° | 0.883 |
| WHEEL-R-R | 13 / undefined° | 209.5 px | 0.0 px | 65×70 px | -146.3…174.0° | 39.7° | 0.929 |
| WHEEL-F-R | 13 / undefined° | 190.1 px | 0.0 px | 58×65 px | -147.3…170.0° | 42.7° | 0.892 |

Closed contours have zero chord because first and last points coincide; this is not a diameter. Perimeter/bbox/spoke traces are approximate projected values, not tyre circumference or rolling radius.

## Wheel-centre projections

| Feature | Frame / azimuth | A (px) | B (px) | Length | Slope |
|---|---:|---|---|---:|---:|
| WB-L | 05 / undefined° | (88, 159) | (312, 150) | 224.2 px | 2.3° |
| WB-L | 06 / undefined° | (51, 155) | (251, 153) | 200.0 px | 0.6° |
| WB-L | 07 / undefined° | (51, 153) | (189, 160) | 138.2 px | -2.9° |
| WB-R | 11 / undefined° | (164, 164) | (302, 151) | 138.6 px | 5.4° |
| WB-R | 12 / undefined° | (99, 161) | (307, 151) | 208.2 px | 2.8° |
| WB-R | 13 / undefined° | (67, 157) | (293, 157) | 226.0 px | 0.0° |
| WB-R | 14 / undefined° | (39, 155) | (231, 159) | 192.0 px | -1.2° |
| WB-R | 15 / undefined° | (45, 145) | (160, 164) | 116.6 px | -9.4° |

WB-L varies from 224.2 px at 90° to 138.2 px at 135°. It is a perspective-dependent image line, not physical wheelbase. Original side photo 220 px is a separate uncalibrated image.

LIGHT-F/LIGHT-R show static strips only. Body contours are static views and do not demonstrate body roll, pitch or suspension movement. No calibrated camera intrinsics/extrinsics, common scale marker, 3D correspondences, timecodes or motion sequence are supplied.
