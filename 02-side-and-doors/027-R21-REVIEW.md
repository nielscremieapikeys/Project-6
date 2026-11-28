# 027 R2.1 correction — PR #18
Main 6935add687bb14f035bc51cadfe1a18b515ba248, parent 93ee5db4625ae4bd60a87a39bffdc65a14c96775. Main-only independent coordinator gate/intake/progress changes. R1 and approved geometry untouched. Actual PR heads and Git blobs in tests/027-r21-inputs.json; fetched actual 057, 043 and Shared R2 source, evaluated original function bodies in JS runtime (export syntax stripped only); actual geometry called. No mock substitution for 057/043. Reproduction Node test imports pinned checkouts and verifies blob SHA; that Node import path not run here.

## Correction
S={"p":[-0.96,0.82,-1.05],"s":[0.01,0.045],"note":"proposed design datum"}, R={"p":[-0.97,0.88,0.85],"s":[-0.015,0.005],"note":"proposed design datum"}, G0={"p":[-0.76,0.86,-1.05],"s":[0.035,0.13],"note":"proposed design datum"}, G1={"p":[-0.7,0.94,0.85],"s":[0.025,-0.045],"note":"proposed design datum"}. Proposed design, not calibrated or approved. Linear z and Shared Hermite x/y slopes; both A/B end cross-edges lerp(S,G0,v), lerp(R,G1,v). B adds 35mm outward sin²(pi*u)*(1-v), vanishing with longitudinal derivative at endpoints and at glass edge. 3mm +X study extrusion. Actual 025 absent; front outer Shared datum only. Rear Shared guide compares physical z using .7/1.25 parameter scale, not same normalized t across unequal spans.

## Results
40238 assertions including per-vertex checks. Proposed Shared front outer, rear cross-edge and glass G0 pass; longitudinal G1 pass. Actual 057 R1 mismatch remains: max G0 237.908 mm; longitudinal G1 12.52906 deg; normal angle 10.72575 deg; Z overlap reduced .405→.210m (not proven physical collision). 057 owner asked to adopt R/G1 and common slopes. Actual 043 is windshield contour, not 047 side glass; belt root to actual pillar root A 508.438 mm / B 441.317 mm; no direct joint assumed. Actual 047 missing. SVG technical projection from real curves, not photo render.

## Sweep
Hypothetical S pivot, +X axis negative rotation 0..60deg in 5deg increments, 462 sampled points per pose (33x7x2), static tire cylinders and sampled distance to real 057 grid and 043 LH pillar. Above closed roof height diagnostic only. No real hinge, full door, interior, moving glass, swept triangle collision or approved limits. Sample distances not clearance certification. All poses in JSON.

## Coordination
Comments on #15/#17/#20 IDs 7244735491/7244736345/7244735898: common R/G1 cross-edge and dx/dz,dy/dz slopes proposed, pending confirmation. IF-02/04/05/07/08/11 final geometry, gaps, pivots and dynamics remain open. No activation, merge, other map edit or website. 028 not started.
