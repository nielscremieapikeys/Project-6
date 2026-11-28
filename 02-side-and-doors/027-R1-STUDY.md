# 027 — R1 candidate study
Baseline main/branch: ef9b4f5f277a0f40941997a4d655317e0bd47212. Latest main inspected: f4cea6b6939c526f22db79b388c31fae72b561f4; only unrelated coordinator review-gate source/test/docs and tasks changed. REVIEW_GATE_R1.md explicitly permits independent studies; no adoption of coordinator code. Interface blob ee8b606d209b9799ec16a453ca81338fe3658b76; proposal blob 01149e5a41f4751aafda767dae662cc5d6f230c7. Release blob 803c6e319472c3d95364bd463d781ffeb48a0abe. 005-r2 blob 7f3b13f9c8bde77e4ab65c312d58aa81c1e2f0de (corner revision 0d5c667af2ddcaca0d50d6b0e5862501c88b90b2).
 
## References
Original 01-side, 02-rear-quarter, 03-doors-open, 05-top visually inspected in prior pass; unchanged originals. Side has long rising shoulder, top inward cabin edge, rear view broadens at quarter; doors open upwards, exact pivot not recoverable. No calibrated photogrammetry. A conservative; B adds 35 mm outward midspan via sin²(pi*t), identical end derivatives. Both design studies, not measured dimensions.

## Contract proposals (not binding)
- IF-02: accepted 005-r2 upper/fold/lower datums [-.990,.742,-1.600], [-.997,.724,-1.628], [-.997,.190,-2]; hood datum [-.58,.657,-1.48] context only. 025/017 intermediate mock bridges upper datum to proposed start [-.935,.755,-1.045]; no direct 005-to-door joint. Full 005 curve/tangents must be evaluated by front owner before lock. Mock 025 end cross-edge = surface(0,v), intended G0/G1 via longitudinal tangent, not proof of real 025.
- IF-05: proposed end [-.955,.845,1.045]; 057 mock starts at surface(1,v), curves toward [-.96,.878,1.62] (invented study anchor). Shared end derivative direction [-.12,.12,2.09]. Rear owner must approve or replace. No final rear-quarter or door contour.
- IF-04: glassBoundary(t)=surface(t,1)=shoulder(t)+[.048,.018,0]; proposed 48 mm lateral and 18 mm vertical study width, not a glass seam or gap. Mock glass shares edge but differs in tangent plane. Fixed/moving split, sealing gap and real 045/047/049 open.
- IF-07: provisional static tire envelopes checked on mesh vertices only; no dynamic wheel/door sweep or full triangle collision claim. IF-08/11: door thickness, hinges, parent and pivots unresolved. Prototype strip is not a door and does not define motion.

Shell uses 3 mm directional +X extrusion, not physical thickness measurement. 128x8 surface grid, closed shell, Float32 stride 7, smooth skin normals, hard side walls, tone=1. A default study only. No generated photos, filler meshes, other part modules or assembly changes.

## Tests / visual review
Mock G0 <=1e-9 m at 1001 samples per seam, G1 <=0.01° longitudinal continuation, glass crease reported separately. Mock curves constructed to match; actual neighbor geometry absent. Numeric thresholds study only. SVG side/top/oblique projections from actual surface functions; dashed gray mock neighbors/static tire envelopes, not photorealistic vehicle rendering. No WebGL/CI or actual mating-model validation.

## Blockers
IF-02/04/05 final shared curves, door split, physical seam/clearance, IF-07 swept wheels, IF-08/11 cabin/pivot clearance and coordinator/user review. Do not activate or advance 028 until approved.
