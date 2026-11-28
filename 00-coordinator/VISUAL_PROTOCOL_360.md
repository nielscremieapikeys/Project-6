# Project-6 — 360° visual specification supplement to R5

User-supplied source: VISUAL_MASTERPROMPT_360.md, preserved in full. This is a visual reconstruction and rendering specification, not a new technical release or variant choice. Existing WORK_RELEASE_R5.md remains in force; 21 user-approved IDs, 5 active locks. No geometry, active interfaces, material bindings or approval registers are changed.

## Source priority and gaps
1. All six actual original user reference files in shared/references/original/ have priority. User text refers to five; existing repo inventory lists six (including doors-open). Do not drop any source without explicit clarification. Images are small and do not establish official dimensions.
2. Sixteen generated 360° frames described in the prompt are supplemental only. No corresponding image files found on pinned main b2437ceb609b26da07320d5aa2a6b4fa5fde718e; do not claim they were inspected or validated. When supplied, register source filename, angle, dimensions, SHA256 and provenance as generated reference, separate from originals.
3. Exact original reference evidence and approved interfaces outrank generated visual details. Do not reshape approved sources, infer hidden dimensions or select A/B.
4. All working dimensions and coordinates in the supplied prompt agree with existing shared/DIMENSIONS.json and shared/COORDINATES.json. Height, wheel centres/radii/widths and ~105mm ground clearance are provisional; 105mm is a new design starting value, not locked. The hood datum +/-0.58, .657, -1.48 remains a datum, not a confirmed windshield lower edge. Existing glass A/B, wheel and cabin blockers remain.
5. The proposed metallic .85–1.00 differs from reviewed 128 metallic .65: retain 128 exactly and compare new parameter range only as separate non-active study if authorized. Bronze glass tint is a design cue for 130, not measured. Preserve earlier variants and reference-proven features.

## Owner integration (current R5 scope unchanged)
- Front: sharp low wedge, central convex hood, diagonal planes, continuous thin white strip and dark trapezoid; 008 contour study only, preserve all approved surfaces; no cuts.
- Side: long shoulder and smooth door, rising lower contour and recessed dark sill; 029 within assigned scope, unknown physical seams remain provisional.
- Roof: low continuous tapered glazing, strongly inclined front glass, no high dome; 045 respects 043/044 A/B, no guessed final seal.
- Rear: broad shoulders, sharp rear, continuous red lighting, four decorative round openings without unconfirmed function; 059 only, future parts not released.
- Wheels: large consistent wheels, broad angular spokes, dark metallic finish; 097 local study, actual rim and hub pins, provisional tire specs.
- Interior: 115 only; original doors-open photo has insufficient detailed interior evidence, no invented final dimensions.
- Materials: preserve 128/129; 130 bronze-tinted transparent study with Fresnel and proper depth, not opaque plastic.
- Animations: 141 only; all 16 final frames use one neutral static wheel/door/spoiler pose; no variation between camera views.
- Assembly: use camera-360.mjs and CAMERA_360_STUDY.json as read-only preparation; render all 16 only from a single frozen actual complete scene (same selected variants, geometry, transforms, materials, lighting, resolution, pose and scene hash). A partial review scene must be labelled incomplete, never claim final reconstruction. No active model or production render release.
- Shared: reconcile source precedence and contour targets with existing contracts; keep provisional values provisional; retain all original references and unknowns.

## Camera study
16 perspective views at 22.5° increments, 0° from -Z, 90° from -X, 180° from +Z, 270° from +X. 3840x2160, 85mm focal length on 36mm-wide virtual sensor, 8° elevation, target [0,.56,0] m. Chosen constant horizontal orbit radius 15m (implementation choice, not source-measured), exact same camera height and distance. Fixed world up +Y, constant neutral studio and lighting. Supplemental orthographic left/right profiles may be rendered separately with horizontal optical axis and same scale; do not substitute them for perspective turntable sequence. No generated independent re-designs.
Camera math and nominal envelope frustum verified by native Node v22.22.1: 216 checks, PASS_CAMERA_MATH_ONLY. Test covers 16 angles, fixed distance/height, target centre, all eight envelope corners at every view, side orientation and metadata negative cases. Camera height 2.668113m, distance to target 15.147414m. Metadata validator cannot prove actual image contents; render pipeline must hash the actual frozen scene and produced files, check pixel dimensions, compare original refs and inspect images. No actual 16 final renders produced here because assembly is incomplete and generated reference assets are missing.
