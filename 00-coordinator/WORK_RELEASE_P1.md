# P1-A — provisional 3D reconstruction release
User explicitly authorized P1 on 2026-11-29. This release supersedes the P0-only modelling prohibition solely for the work below. P0 remains immutable evidence. No previous geometry or old approvals may be reused. Target: silver angular Roadster concept shown in the six original photos, project label 2027 Tesla Roadster Refresh; not verified factory CAD.

## Common contract
Read current main, P0 department evidence, shared/p0/PART_FEATURE_CROSSWALK.csv and shared/p1/DATUM_CONTRACT.json. Use the six original photographs as primary evidence; V2/V3 are supplemental uncalibrated projections. Work in metres, right-handed +X right, +Y up, -Z forward; Blender coordinates (x,-z,y). The provisional envelope and wheel centres are common working hypotheses, not measurements or locked interfaces. Never turn a projected pixel angle/radius into a physical one. No hidden surfaces, precise mechanical parts or factory dimensions claimed without evidence.

## Parallel assignments
| Department | IDs | P1-A deliverable |
|---|---|---|
| 01-front | 001–026 | Visible hood/neus/bumper surfaces, light regions, arch envelope; keep ambiguous seams and hidden mounts unresolved. |
| 02-side-and-doors | 027–042 | Outer side silhouette, shoulder, sill and visible door skin; no guessed hinges, handles or shutline topology. |
| 03-roof-and-glass | 043–056 | Canopy envelope, windshield and visible glass regions; no glass thickness/seal geometry. |
| 04-rear-and-spoiler | 057–094 | Visible rear shoulders, deck, lights, rear fascia, lower visible regions; 087–094 blocked pending spoiler evidence. |
| 05-wheels | 095–112 | Provisional tyre envelopes and visible rim-face candidates; no invented tread, hubs, brakes or confirmed spoke count. |
| 06-interior | 113–127 | Evidence/occlusion and cabin envelope interface proposal only; detailed interior blocked. |
| 07-materials | 128–138 | Separate reversible preview materials based on observed colour regions; no calibrated PBR/factory material claims; unsupported material IDs remain blocked. |
| 08-animations | 139–149 | Draft wheel rotation preview using provisional axle guides; door/light motion hypotheses and dependencies only; no fabricated pivot/limit or suspension mechanics. |
| 09-assembly | 150 | Provisional guide scene, reference camera fit and non-production integration checks; no final assembly. |
| shared | all | Datum contract maintenance, source hashes, camera fit and interface register; do not lock physical dimensions. |

## Deliverables and review gates
Use fresh branch p1/<department> from latest main; preserve all P0 files. Output only under rebuild/<department>/p1/ (Shared under shared/p1/contributions/). Avoid touching central files or other departments. Candidate meshes and Blender source scripts must be reproducible, uniquely named by part ID/revision, with source photo/annotation/feature IDs, assumptions, unobserved regions, open interfaces and dependency list. Include .blend or export only when actually generated and inspected; provide front/side/rear/top and quarter renders at comparable camera framing, neutral lighting, silhouette overlays and close-ups. Never reuse old part meshes. Prefer continuous curvature, clean topology, appropriate subdivision and independently inspect surface transitions. Low-poly placeholders are not acceptable as final models; guides are explicitly not model candidates. Do not select a final variant.

Before PR: validate source hashes and relevant P0 data locally, check dimensions against the provisional datum (not truth), finite vertices, valid indices, normals, duplicate geometry, self-intersections as applicable, transforms, intended open boundaries, names, units, interfaces and reproducible generation. Quantify image-space residuals only for explicitly fitted camera projections. Record exact commands, versions, results and any test not run. Missing evidence must remain blocked, not filled in silently. PR to main for coordinator review; no direct main edit, no automatic merge, user approval, production activation or lock. P1-A permits only provisional candidate construction and shared guides; subsequent review/variant decisions and final assembly remain separate.

No release of old geometry, no automatic change to APPROVALS.json. Status stays 0/150 developed until actual candidate delivery has been verified, 0/150 approved, 0/150 active.
