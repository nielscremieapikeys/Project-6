# 06-interior · P1-A interface and occlusion proposal

Base main: 020b778daa29d3f2c558ef4de007220ae9c34a2e. Branch: p1/06-interior. Scope: rebuild/06-interior/p1/ only.

## Release gate
WORK_RELEASE_P1.md explicitly limits 113–127 to evidence/occlusion and a cabin envelope interface proposal. Detailed interior remains blocked. All 15 part records remain blocked, no candidate mesh, no physical interior dimensions, no old geometry, no approvals or activation.

## Evidence
Primary 03-doors-open.webp is 658×465. DOORS-16 is low confidence cabin/seat shadow, DOORS-07 outer glazing opening, DOORS-11/12 glass/dark zones rather than verified inner trim. P0 evidence and central crosswalk agree: 15 no_direct_trace rows. V3's 16 exterior views, 45 feature IDs and 247 crops do not establish interior geometry. All 6 original photo bytes SHA-256 verified against central and P0 manifests; V3 index checked against P0 hash. Per-part context IDs not found in canonical V3 are recorded separately, not silently assigned.

## Cabin interface proposal
The shared 4.5 × 2.0 × 1.172 m outer vehicle envelope is only a provisional global bound, NOT cabin dimensions. Coordinates project +X right, +Y up, -Z forward; Blender (x,-z,y). Cabin bounds, inner surfaces, floor and volume remain null. Four static tyre broad-phase boxes calculated from the shared radii and widths are screening guides, not tyre meshes or swept envelopes. Overlap with a future candidate flags further checking, not definitive collision.

- **CAB-FRONT** (01-front, 03-roof-and-glass, shared): Provide provisional cowl and firewall keepout curves/inner surfaces; no assumed thickness. Status: unresolved; no assigned coordinates or tolerances.
- **CAB-SILL-L** (02-side-and-doors, shared): Provide inner sill/door aperture and reviewed motion sweep, not a hinge hypothesis. Status: unresolved; no assigned coordinates or tolerances.
- **CAB-SILL-R** (02-side-and-doors, shared): Provide inner sill/door aperture and reviewed motion sweep, not a hinge hypothesis. Status: unresolved; no assigned coordinates or tolerances.
- **CAB-ROOF** (03-roof-and-glass, shared): Provide reviewed interior-facing canopy boundary and glazing keepout; headroom and trim thickness unresolved. Status: unresolved; no assigned coordinates or tolerances.
- **CAB-REAR** (04-rear-and-spoiler, 03-roof-and-glass, shared): Provide rear inner separation surface; no inferred seat positions. Status: unresolved; no assigned coordinates or tolerances.
- **CAB-WHEEL** (05-wheels, shared): Provide validated wheel envelopes and future sweep/clearance; current static AABBs are screening only. Status: unresolved; no assigned coordinates or tolerances.
- **CAB-FLOOR** (06-interior, shared): Require floor plane/shape, battery/chassis separation and mounting evidence or separately authorized assumptions. Status: unresolved; no assigned coordinates or tolerances.
- **CAB-INTERNAL** (06-interior, 08-animations): Require cockpit reference and component interfaces; no geometry, pivot, range, or exact placement. Status: unresolved; no assigned coordinates or tolerances.

## Review and dependencies
All 15 parts and interfaces mapped in CABIN_INTERFACE_PROPOSAL.json. Obtain inner sill and door aperture, inner roof/glazing, firewall and rear cabin separation from the relevant departments before defining a cabin envelope. Require bright interior references and independent calibration or explicit design authorization before any detailed candidate. A later review must check closed/open door clearances, seat/roof space, floor/tyre separation and control placement. No mechanical design or manufacturing claim.

## Validation
Connector JavaScript runtime executed 28 assertions; all passed. SHA-256 implementation verified against abc; actual source photo bytes checked. V3 index hash verified. Datum envelope, axle/overhang arithmetic, transform, static tyre AABBs and part/interface scope tested. No native Node/Blender run, .blend, render, camera fit, image residual, mesh normals/topology/self-intersection checks: not applicable or not performed because no geometry is authorized. Full V3 crop rehash not performed in this phase. P0 remains immutable. No approval or lock changed.
