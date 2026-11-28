# 057 — R2.1 cross-PR verification

Main read: `6935add687bb14f035bc51cadfe1a18b515ba248`; own parent `e1e6966bab8c122b2a91115e11dcdd235192e8f2`. Coordinator feedback PR #15: old 057 start mismatch to Shared R and longitudinal overlap with actual 027. Read REVIEW_INTAKE_R1_R2, PROGRESS, CONCURRENCY R2, WORK_RELEASE_R1. Main-only changes are coordinator review mechanism/docs; no model dependency change. No branch sync or merge performed.

## Two explicit alternatives (not approved)
- sharedR2 (default study): outer R→T follows actual Shared R2 Hermite; inner G1→G2 follows actual Shared rearGlassBelt, then a proposed Hermite continuation to [-.58,.82,2.1] (not glass). Common transverse edge R=[-.97,.88,.85]→G1=[-.70,.94,.85], v inboard, u rearward, 32 subdivisions proposed. Shared R2 longitudinal tangent direction is used at R. This is a proposed station, not an actual joined 027 mesh.
- sideR1: same open surface construction, start edge and longitudinal slope from actual 027 R1 A/B (same terminal position/slope): z=1.045, outer [-.955,.845,1.045], inner [-.907,.863,1.045], derivative per metre Z [-.12/2.09,.12/2.09,1]. Exact current 027 skin edge agreement but incompatible with Shared R/G1. No transformation of other geometry. This is an explicit comparison, not a decision to adopt old station.

Actual read-only pins in tests/057-inputs.json (Git blob SHA-1, not approved geometry hashes). Side 027 #18 A/B functions and mesh; Shared #20 actual evalCurve/tangent/tire plus JSON; own R1 #15 retained. 043 #17 front debug contour read, no rear mate. 095 #14 is front rim; not moved to rear. No 049/052/055 or 105/112 geometry available.

## Results
- Reproduced original 057→Shared R 237.908 mm and overlap 405.000 mm. Overlap in Z only is not physical intersection.
- sharedR2: actual Shared outer and inner (glass segment) max residues 2.482534153247273e-16 / 3.8459253727671276e-16 m; actual Shared longitudinal tangent angle 0.000008588670248217643°. Actual 027 R1 full seam still fails (294.623 mm max, 0/9 shared edge vertices). Do not call it a connected model.
- sideR1: actual 027 A/B full front edge max gap 1.5700924586837752e-16 m, 9/9 exact Float32 exterior edge vertices each; longitudinal tangent max 0.0002523227924333395°. 027 closed endcap vs 057 open sheet not an assembled watertight seam. No actual surface-normal G1 acceptance asserted.
- Both open candidate meshes have 8000 triangles; continuous lower bound 8.000000000000007 mm above actual Shared static rear cylinder, plus dense distance measurements. This is conservative geometry proof using cubic Bézier convex hull and linear interpolation; not real tire profile or dynamic clearance. No final thickness or arch geometry.
- 24337 assertions executed on exact source function bodies in JS isolate; external ES exports adapted only for execution (no algorithm change). Node wrapper not executed here. No WebGL or root npm suite. See JSON and geometry-derived comparison SVG. Old 057 source unchanged.

## Coordination
Comments: #18 7244737505, #20 7244737887, #17 7244738417, #14 7244738773. Await owner response and corrected 027 full cross-section/tangent and Shared R2.1. No final contract agreement, no activation or 058.

## Reproduction
Use separate read-only worktrees at pinned commit SHAs for 02, Shared and own R1. Run `node 04-rear-and-spoiler/tests/057-cross-pr.mjs <side-worktree> <shared-worktree> <057-R1-worktree>` from current repo. Wrapper checks Git blob hashes before imports. Exact baseline snapshots, not moving branch references.
