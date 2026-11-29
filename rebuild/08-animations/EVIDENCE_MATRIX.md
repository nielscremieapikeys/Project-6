# 08 Animations — P0 evidence matrix

**Source main:** `312aac3bf3e75705f8eeefaa00a7044194f10486` · branch `rebuild/08-animations` · production part scope **139–149**. Reference analysis only; no geometry or animation implementation.

## Conventions

Original and V3 pixel coordinates use top-left origin, X right, Y down. V3 source frames are 354×257 px. Lengths, chords, bboxes, slopes, turns and local radii are projected image-space values, not millimetres or physical 3D/CAD angles. Shared work dimensions are provisional. Feature IDs are traces, not production part IDs.

| Part | Name | Original photo / annotation IDs | V3 feature IDs / frames | Evidence and image-space measurements | Confidence | Missing / hidden | Adjacent interfaces (unconfirmed) |
|---:|---|---|---|---|---|---|---|
| 139 | Rotatie voorwielen | side SIDE-17/19/21; quarter QUARTER-17/20 | WHEEL-F-L f05; WHEEL-F-R f13 | f05 191.1 px, bbox 59×63, 10 segments; f13 190.1 px, bbox 58×65, 11 segments. Full points/slopes/turns in measurements.json. | Medium static contour; none motion | Hub centre/offset, 3D normal, direction/speed, loaded radius/contact patch | Wheels 95–98,103–104,107,109,111; assembly 150 |
| 140 | Rotatie achterwielen | side SIDE-18/20/21; quarter QUARTER-18/19/20 | WHEEL-R-L f05; WHEEL-R-R f13 | f05 178.5 px, bbox 53×60, 10 segments; f13 209.5 px, bbox 65×70, 11 segments. Projection/tracing differences, not physical size differences. | Medium static contour; none motion | Hub/offset, 3D axis, speed, loaded radius, brake hierarchy | Wheels 99–102,105–106,108,110,112; assembly 150 |
| 141 | Stuurbeweging voorwielen | side SIDE-17/21; quarter QUARTER-17/20 | WHEEL-F-L/R; WB-L f05–07; WB-R f11–15 | Static wheel faces and centre lines only. WB-L 224.2/200.0/138.2 px; WB-R 138.6/208.2/226.0/192.0/116.6 px across azimuths. | Medium static projection; none kinematics | Kingpin, pivot, rack, Ackermann, toe/camber/caster, steering range | Wheels 111; parts 139/142; assembly 150 |
| 142 | Wielophanging | side SIDE-15/16/17/18; quarter QUARTER-17/18 | ARCH-F/R-L/R plus WHEEL-*; f03–08, f10–16 | Tyre contours and body wheel-arch traces only. No suspension arms, springs, dampers, knuckle or mounts visible. | Medium tyre/arch adjacency; none suspension | Links, spring/damper, knuckle, mounts, travel path, clearance | Wheels 111–112; front 19–22; rear 61–64; assembly 150 |
| 143 | Beweging carrosserie | side SIDE-01/03/09; quarter QUARTER-01/06/08; top TOP-01 | ROOF, SHOULDER-L/R, SILL-L/R across 16 views | Static body contours at different azimuths; not a time sequence. | High static silhouette; none motion | Roll/pitch, chassis mounts, load response, temporal frames | Exterior departments; 142; assembly 150 |
| 144 | Opening linkerdeur | doors DOORS-09/11/13/15/16; side SIDE-11/12 | DOOR-F-L, DOOR-R-L f05/f06 | Original still shows both leaves raised. Left-side possible seam traces 53.2/48.2 px and 56.9/53.5 px; explicitly low confidence. | High open pose; low seam mapping; none hinge | Vehicle-side mapping, closed boundary, hinge/pivot, keyframes, swept clearance | Side/doors 29,35,37,41,125; roof/glass 45–54; assembly 150 |
| 145 | Opening rechterdeur | doors DOORS-10/12/14/15/16; side SIDE-11/12 | DOOR-R-R f12/f13/f14; DOOR-F-R f12/f13 | Right-side possible seam traces 61.6/56.7/48.7 px and 51.1/51.8 px; not confirmed panel edges. | High open pose; low seam mapping; none hinge | Vehicle-side mapping, closed boundary, hinge/pivot, angle/keyframes, swept clearance | Side/doors 30,36,38,42,126; roof/glass 46–56; assembly 150 |
| 146 | Stuurrotatie | doors DOORS-16 | No feature ID | Cabin strongly shadowed; no reliable steering-wheel/column anchors. | None | Clear cockpit, wheel/column axis, range, keyframes | Interior 120–121; assembly 150 |
| 147 | Gaspedaalbeweging | doors DOORS-16 | No feature ID | Accelerator pedal not visible; no anchors. | None | Footwell image, pivot, travel, floor mount, time states | Interior 113,123; assembly 150 |
| 148 | Rempedaalbeweging | doors DOORS-16 | No feature ID | Brake pedal not visible; no anchors. | None | Footwell image, pivot, travel, floor mount, time states | Interior 113,124; assembly 150 |
| 149 | Dynamische verlichting | front FRONT-12/13/14; doors DOORS-05; quarter QUARTER-10; rear REAR-07 | LIGHT-F f01–05,13–16; LIGHT-R f06–12 | Front/rear strips visible statically. Azimuth views are not temporal states. | High static visibility; none dynamic | Off/on/brake/indicator states, intensity/colour, timing and controls | Front 11; rear 70–72; materials 137–138; assembly 150 |

## Open-door pose

Original `03-doors-open.webp` (658×465 px) shows both leaves raised. DOORS-09/10 trace visible outer contours. DOORS-15 is low-confidence candidate transition zones; hinge hardware and pivot are not visible. Do not infer a mechanical opening angle or axis. Image-left/right is not mapped to vehicle-side.

## Wheel projection comparison

Original side photo: wheelbase projection 220 px, visible length 339 px, ratio 64.9%, approximate wheel diameters 54/56 px. V3 f05 (90°): WB-L 224.2 px; f13 (270°): WB-R 226.0 px. WB-L falls to 138.2 px at 135°, showing azimuth/projection dependence. None are physical dimensions.

Full point/segment/corner measurements and all 16 frame azimuths are in `evidence.json` and `measurements.json`. See `cross-view-comparison.md` and `missing-data.md`.
