# Cross-view comparison — 04 Rear and Spoiler

All values are projections in source-frame pixels. Camera azimuth and occlusion change the apparent measurements. These ranges are not physical lengths and must not be averaged into 3D values.

| Feature | Frames | Path length px | BBox px | Max abs turn ° | Local 2D radius px |
|---|---|---:|---:|---:|---:|
| SHOULDER-L | 2, 3, 4, 5, 6, 7, 8, 9 | 45.9–229.9 | 29–229 × 8–27 | 109.7 | 10.2–733.4 |
| SHOULDER-R | 8, 9, 10, 11, 12, 13, 14, 15, 16 | 31.4–271.4 | 24–270 × 11–29 | 109.1 | 9.9–897.5 |
| ARCH-R-L | 3, 4, 5, 6, 7, 8 | 57.6–101.3 | 24–60 × 28–43 | 87.3 | 9.5–86.5 |
| WHEEL-R-L | 5 | 178.5–178.5 | 53–53 × 60–60 | 39.7 | 24.6–34.6 |
| WB-L | 5, 6, 7 | 138.2–224.2 | 138–224 × 2–9 | — | — |
| SILL-L | 2, 3, 4, 5, 6, 7, 8 | 29.3–157.8 | 25–157 × 9–19 | 51.8 | 31.1–644.6 |
| ARCH-R-R | 10, 11, 12, 13, 14, 15 | 68.0–125.0 | 27–74 × 32–45 | 71.6 | 8.7–64.5 |
| WHEEL-R-R | 13 | 209.5–209.5 | 65–65 × 70–70 | 39.7 | 25.6–42.6 |
| WB-R | 11, 12, 13, 14, 15 | 116.6–226.0 | 115–226 × 0–19 | — | — |
| SILL-R | 10, 11, 12, 13, 14, 15, 16 | 32.3–158.5 | 26–157 × 9–21 | 13.3 | 130.8–449.8 |
| FASCIA-L | 7, 8, 9, 10 | 38.5–43.6 | 4–7 × 38–42 | 29.6 | 42.6–117.9 |
| REAR-PANEL | 7, 8, 9, 10, 11 | 224.6–349.1 | 84–147 × 33–37 | 113.2 | 41.2–73.8 |
| DIFFUSER | 6, 7, 8, 9, 10, 11, 12 | 33.4–373.6 | 29–164 × 13–39 | 132.7 | 17.0–182.6 |
| FASCIA-R | 6, 7, 8, 9, 10, 11, 12 | 39.5–50.0 | 3–15 × 39–48 | 32.4 | 43.1–317.3 |
| ROOF | 7, 8, 9, 10, 11 | 97.1–247.5 | 96–239 × 5–30 | 31.0 | 46.1–545.3 |
| GLASS-REAR | 8, 9, 10, 11 | 114.1–238.3 | 114–155 × 2–37 | 159.3 | 19.8–611.8 |
| GLASS-TAIL-L | 3, 4, 5, 6, 7, 8, 9 | 32.7–114.4 | 17–112 × 15–36 | 27.9 | 42.5–386.7 |
| GLASS-TAIL-R | 8, 9, 10, 11, 12, 13, 14, 15 | 36.2–96.3 | 19–96 × 4–32 | 22.3 | 46.7–638.1 |
| LIGHT-R | 6, 7, 8, 9, 10, 11, 12 | 28.5–147.0 | 28–147 × 1–7 | 5.4 | 151.1–435.2 |
| PLATE | 7, 8, 9, 10 | 100.2–142.0 | 32–53 × 18–21 | 96.6 | 17.7–28.0 |
| OUTLET-1 | 9 | 27.7–27.7 | 8–8 × 9–9 | 68.2 | 4.0–6.0 |
| OUTLET-2 | 9 | 27.7–27.7 | 8–8 × 9–9 | 68.2 | 4.0–6.0 |
| OUTLET-3 | 9 | 27.7–27.7 | 8–8 × 9–9 | 68.2 | 4.0–6.0 |
| OUTLET-4 | 9 | 27.7–27.7 | 8–8 × 9–9 | 68.2 | 4.0–6.0 |
| SILHOUETTE | 6, 7, 8, 9, 10, 11, 12 | 568.0–778.0 | 192–330 × 113–129 | 77.9 | 16.3–722.0 |

## Findings
- `SHOULDER-L` is traced in frames 02–09; `SHOULDER-R` in frames 08–16. Apparent path length and slope vary with camera angle.
- `ARCH-R-L` is visible in frames 03–08; `ARCH-R-R` in frames 10–15. Point counts vary with occlusion; this does not establish different physical radii.
- `LIGHT-R` reaches its largest projected length in near-rear frame 09 (147 px) and shortens in quarter views: perspective foreshortening.
- `REAR-PANEL` and `PLATE` are most complete in rear-facing frames 07–11. PLATE is a visible zone, not proof of recess depth or physical plate dimensions.
- `DIFFUSER` traces an outer visible lower-rear zone. Internal compartments and fins have no separate V3 feature IDs.
- `OUTLET-1..4` are four circular traces only in frame 09; their function remains unknown.
- `FASCIA-L/R` IDs are reused contextually; only rear-oriented frames 06–12 are mapped to rear-bumper evidence.
- `GLASS-REAR` and `GLASS-TAIL-L/R` provide glass/deck context, not a distinct deck-panel boundary.

No camera calibration, lens model or common 3D point registration is supplied.
