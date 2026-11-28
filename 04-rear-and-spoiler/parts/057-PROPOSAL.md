# 057 — R1 candidate proposal

Status: PROPOSED, no activation. Main baseline `ef9b4f5f277a0f40941997a4d655317e0bd47212`; WORK_RELEASE_R1 blob `803c6e319472c3d95364bd463d781ffeb48a0abe`; shared INTERFACES blob `ee8b606d209b9799ec16a453ca81338fe3658b76`; shared proposal schema R1. Issue #4. Only 057.

## Visual basis
Original side, rear-quarter, top, rear images reviewed again at their native small resolutions. Side: rising/continuous crisp shoulder above rear wheel; rear-quarter: broad faceted flank; top: tapered glass surrounded by silver; rear: angular wide shoulders. Git blob IDs respectively `47d52e29a16a982a98ca6f1d8db69130808a2994`, `7bbd82199ddfa0d6f3d45e3715075db02e8ac1df`, `17b8f22c860e734688faaa25766bfcc2b6d5d7`, `d3b7e76ecb5d43886705db719d1090a3e8a64920`. No calibration or inferred hidden features.

## Candidate method and interfaces
Two cubic Bezier longitudinal edges (outer and inner) joined by straight transverse sections; u grows rearward, v grows inboard; open skin with outward/upward winding, legacy tone 1. All eight control points in parts/057-candidate.js are manually chosen design assumptions, not extracted coordinates. They stay in working body envelope and above static tire. No physical gap or thickness assigned.

| Interface | Proposed handoff | Verification / limitation |
|---|---|---|
| IF-05 (02/04: 027,029,057,059) | front edge surface(0,v), outer curve surface(u,0) to future flank | mock 02 G0 and tangent test only; outer crease intended but its actual mate/angle open |
| IF-06 (03/04: 049,052,055,057,068) | inner curve surface(u,1) as provisional shoulder/deck/roof study; actual split unknown | mock G0 only; no claim G1, glass thickness or actual 03 seam |
| IF-07 (04/05: 057,059,061,063,105,112) | static tire cylinder center [-.815,.386,1.478], r=.386, width=.290 | candidate convex hull entirely above cylinder; no dynamic sweep |
| Internal 04 | rear edge surface(1,v), future 059/065/068/070 | not paired, no geometry outside 057 |

G0 test limit 1e-9 m for analytical mock only; .00025 m negative control uses R1 proposed mesh criterion for intended G0. Tangent-angle study threshold .001° is a numerical mock threshold, not an approved body tolerance. No final coordinates or physical seam tolerances requested as approved. Actual neighboring modules must be tested after contract confirmation. Four views in renders/057-study.svg are generated from geometry with wireframe provisional tire; not photo match, not complete car.

## Reproduce
From repository root: `node 04-rear-and-spoiler/tests/057-candidate-smoke.mjs`. Test logic was executed in a JS isolate with the exact function bodies committed; Node import wrapper and root npm suite were not executed here. JSON output in tests/057-results.json. No merge, no publication, no approval change.
