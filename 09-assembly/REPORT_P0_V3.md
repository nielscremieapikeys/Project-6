# P0 — 09 Assembly V3 evidence

Baseline main `312aac3bf3e75705f8eeefaa00a7044194f10486`. Coordinator repair: original Assembly matrix is preserved in Git history. The part-specific candidate mapping now follows the merged Shared crosswalk (source commit `817b13defb4b2f0a4bfbfa18b13c645d20902e8e`); former broad Assembly feature associations remain in `prior_assembly_feature_ids` for traceability, not part-boundary evidence.

150/150 exact catalogue IDs/names. The global V3 observation register contains 45 feature IDs, 247 unique crop observations and 16 azimuths, including the three feature IDs omitted by the previous broad association index. Crop paths, bbox, path/chord, segment/slope/corner summaries are copied from the canonical V3 index; detailed points/segments/corners remain in the linked V2 register. Physical dimensions, angles, CAD radii, hidden surfaces and mating interfaces are not inferred. Candidate adjacent IDs are not proven interfaces.

Six original photos are committed under `shared/references/original/`. The coordinator fetched all six at the pinned baseline and verified their Git blob IDs against ATLAS.json and Assembly's original photo records. Expected SHA-256 values are copied from the original manifest; no new byte-level SHA-256 recomputation or full pixel retrace is claimed. The full individual visual audit of all crops remains open.

## Coordinator validation
- PASS: 150 unique catalog IDs and exact names
- PASS: all part features exist in V3
- PASS: part frame references match candidate observations
- PASS: 45 global features
- PASS: 247 unique canonical crop observations
- PASS: 16 frames
- PASS: physical values null
- PASS: six primary source records
- PASS: CSV shape
- PASS: CSV exact IDs and null physical fields

All ten validation groups executed on the generated data in the JavaScript analysis runtime. The matching native Node verifier is supplied but was not run in a local clone. CSV fields are quoted consistently and parsed back to verify alignment. No geometry, approvals, locks or website changes. P0 provisional evidence only.
