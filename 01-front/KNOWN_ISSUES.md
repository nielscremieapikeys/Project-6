# KNOWN_ISSUES

- #3: branchsync opgelost, inhoudelijke review 004-r2/006 open; beide pending en groepsreview 001–005 vereist.
- Max normaalhoek 30.88° langs naad; G0 exact maar PBR reflectie nog te beoordelen.
- 004-r1/006 tipgap 89.493 mm; geen activering 006 naast oude 004.
- Shell-interferentie, zelfdoorsnijding en fotokalibratie niet getest; statische previews zijn geen PBR.
- IF-01 lampcontour, IF-02 front-side curves, IF-07 wielkast en dynamische vrijloop open. Definitieve 007 wacht op expliciete reviewgate.

- R2 shell interference: strict crossings at 004-r2/006 (707 pairs), approved 003-r3/005-r2 (707), 002/003-r3 and 002/004-r2 (105 each). Preserve approvals; require explicit revision and joint allowance decision. Counts not penetration depth/volume.
- Actual PBR CPU preview too light/flat versus reference; camera/lighting not calibrated. GPU WebGL blocked in environment; no production GPU validation. Separate 004-r2/006 and group 001–005 review still required.

R3: actual shared interior in both diagonal/cheek closed shells, not just G0 contact. 0 outer/outer strict crossings in five scans, not proof of no exterior coplanar overlap. Hood-wall/tessellation uncertainty remains. Need IF-01 joint allowance or separate repair authorization. No new approval needed for unchanged e432fcc user-reviewed snapshots; technical release remains false. 043 A direct datum matches; B cowl offset intentional/unresolved. No wheel/door shell clearance claim.

R4: 002/diagonal 105 strict crossings per side unresolved; candidate miter variable projected thickness min .409603 mm, 392 intended wall/wall coplanar pairs each side, nonexhaustive containment. Need technical acceptance and independent robust checks. 007 not calibrated, actual cut/lamps not authorized. 019/020 arch and tire absent, 002 cylinder proxy conflict at inward ±30/35° +50 mm; no physical clearance. Production WebGL/photo calibration open.

Current R4 user approval for reviewed 007 and 005/006 miter does not resolve technical gates. Actual 044 A nested grid matches 002 but no physical seal or topology welding; B cowl unknown; no variant choice. Previous R4 shell/coplanar/thickness and wheel proxy blockers remain.

R5: 008 review-only A/B, no cut/depth or lamp; final selection unknown. Hood bevel strict 147 per side near Float32 seam, not certified; candidate thickness sampled only. R4 cheek miter 392 coplanar wall pairs per side and .409603mm sampled projection remain open. Actual 095/096 sampled AABBs disjoint hood but tire proxy conflicts remain; no actual tire/arch/suspension or continuous collision. Chromium timed out.
