# 05-wheels · Missing evidence and interfaces

## Unknown or occluded wheel geometry
1. Physical wheel-centre coordinates, axle offsets, track by side, camber, toe and wheel-plane orientation.
2. Calibrated tyre outer diameter, loaded radius, section width, shoulder profile, sidewall shape, bead and carcass cross-section.
3. Front/rear tread patterns, grooves, block layout, depth and shoulder transition. No tread feature IDs exist.
4. Rim lip profile, inner/outer flange, barrel, bead-seat diameter, width, offset and axial section.
5. Hub depth, mounting face, bore, bolt circle, lug pattern, fasteners, centre cap and bearing details.
6. Brake rotor diameter, thickness, hat, vents, holes and mounting geometry.
7. Front/rear caliper silhouette, piston arrangement, bracket, fixed mounting and orientation.
8. Upright, hub carrier, bearing, suspension arms, spring/damper, steering axis and mechanical limits.
9. Tyre-to-arch and tyre-to-body clearance over steering, bump/rebound, load and rotation.
10. Backside, inner barrel, hidden brake components, inner sidewalls and underbody geometry.

## Ambiguous visible evidence
- Five QUARTER-19 lines are five visible rear-rim direction rays, not proof of complete spoke count.
- Front wheel spokes appear as dark fan-like regions in V3 crops but are not individually traced.
- SIDE-17/18 are circular hand-traces in an uncalibrated side image; they do not establish physical circles.
- QUARTER-17/18 combine wheel and arch outlines; they do not separate tyre from body boundary.
- FRONT-19 is low-confidence and cannot be assigned to a wheel.
- WB-L/WB-R and QUARTER-20 are projected image-space centre lines. QUARTER-20 explicitly warns that it is not actual wheelbase.

## Cross-department interfaces
- Front wheel openings/lips: parts 019–022 (01-front/body interface).
- Rear wheel arches/lips: parts 061–064 (04-rear/body interface).
- Wheel rotation and steering: parts 139–141 (08-animations).
- Suspension envelope: part 142 (08-animations/09-assembly).
- Braking stack: 107/108 rotors and 109/110 calipers.
- Wheel/rim/tyre stack: 095–106.
- Complete assemblies: 111/112.
No dimensions, offsets, contact surfaces or dynamic clearances are inferred. These require explicit shared datums and coordinator review in a later phase.
