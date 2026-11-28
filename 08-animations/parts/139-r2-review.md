# 139 R2 cross-department interface review

Main reviewed 6935add687bb14f035bc51cadfe1a18b515ba248; own source 748d1d14b1654e53ae0d967aae729999bce7e42b; exact 095 candidate PR #14 a6571c600b3f0aafd2f30d3a1802dfaf7fc83709. IF-07/11 R1. Independent review permitted by CONCURRENCY R2; main-only changes are coordinator review gate code/tests and docs, no changed animation/wheel contract. No merge/reset.

## Coordinate space / binding proposal
Vehicle default: p'=R(p-pivot)+pivot. Local opt-in: p'=Rp+pivot; both include side mirror already. Local +X on both wheels; never add center or mirror twice. Neutral vehicle pivots [-.815,.359,-1.411] and [.815,.359,-1.411]. Rolling radius .359 m provisional; .295 m rim radius is not rolling radius. For final 111 request explicit space, center/hub origin/offset, stable node IDs for rim/tire/rotating hub/disc, caliper under steering/suspension only. Wheel PR #14 comment 7244740022 requests confirmation. Wheel owner confirmed this proposed convention in PR #11 comment 7244750177 and 095-interface-r2.json at fe016753fdedd7a8a1da264e36050325280cf6bd (blob eaffac6b578a57b98fa8d7032e65542ab9a4be78). Assembly confirmed same convention in PR #11 comment 7244780498. 095.js remained the exact same Git blob; no geometry retest required solely for that metadata revision. No physical brake clearance or wheel-arch/suspension sweep possible with rim only.

## Reproduction
Fetch pinned 095 commit (e.g. git fetch origin parts/05-wheels), then run node 08-animations/tests/139.test.mjs and node 08-animations/tests/139-095.test.mjs. CLI checks source SHA-256 before loading. The actual V8 execution used exact source text with export declarations removed and same cross-test core. Node/CI not executed here. All original animation sources, prior R1 test and render unchanged. The cross-test adapter is test-only; no active renderer binding. Source buffers are Float32 LE; transformed test copies use Float64; tolerance 2e-7 m for input space equivalence, 1e-10 for rigid numeric checks. Geometry hash comparison is within each run, not a promise of identical trig rounding across JS engines. SVG is an actual mesh vertex projection, not a photorealistic render.

## Remaining blockers
Final 111 hub, effective radius, offsets, camber/toe, actual caliper mesh and dynamic clearance, production integration and explicit approval. 140 not started; 094 stays 04-owned.

## R2.1 dependency confirmation
Four additional metadata checks passed in V8 using exact fetched 095 R2 interface JSON: proposed status/geometry pin, spaces, +X/radius/caliper, all final dependency fields null. Rerun `node 08-animations/tests/139-095-contract-r2.test.mjs` after fetching wheel commit. Wheel specialist reports independent Node 28+24 assertions, not rerun by 08. 111 hub, final offset/bead-seat/width and dynamic clearance remain pending. No approval implied.
