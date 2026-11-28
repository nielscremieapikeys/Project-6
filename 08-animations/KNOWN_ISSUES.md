# KNOWN_ISSUES

- #10: branch sync and prototype permission resolved; final 111 hub, effective rolling radius, camber/toe, offsets, mesh/node IDs and dynamic clearance still open. Coordinate with 05-wheels and 09-assembly via coordinator.
- Mock radius .359 m and pivots ±.815/.359/-1.411 m are provisional static IF-07 values, not official or measured Tesla dimensions. No actual wheel mesh, clearance sweep, source mesh mutation or renderer integration performed.
- Parent transform integration and renderer mapping are not yet validated; logical separation and mock point transforms tested only. Slip and tire deformation not simulated.
- 094 remains outside scope; final mechanical pivot and motion limits unresolved. 140 not started.

R3: actual 095 and 002/005-r2/006/027 candidate meshes tested in hypothetical yaw/heave states. 002 has proxy overlap witnesses at +50 mm heave and inward 30-degree yaw on both sides. Not a real collision proof. Missing actual tire/arch/hub/caliper/kingpin/ride-height/travel; 50 mm below-ground proxy in negative heave is diagnostic, not approved motion. Full continuous clearance and production renderer binding remain blocked. No approved source change.

R4: 140 real rear rim/assembly/hub/tire/caliper/steering-travel/renderer missing; mock only. 002 proxy overlap still open, expanded ±35 deg study adds unpadded witness poses; no actual collision or mechanical limit claim. Need full arches and actual kinematics, narrow-phase sweep and containment. No next part.

R5: 141 actual steering axis, pivot, range/travel, rack linkage, knuckle, brakes/tire and actual arch unknown; 097 unavailable at checked head. 002 actual triangle vs solid proxy narrow phase detects 4 sample overlaps and continuous cells unresolved. No physical clearance, no final renderer binding. Full native adaptive wrapper pending; eight native subset groups passed. 139/140 preserved.
