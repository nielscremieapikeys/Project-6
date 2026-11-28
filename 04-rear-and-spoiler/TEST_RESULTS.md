# TEST_RESULTS

057 R1 candidate: 13841 assertions passed in JavaScript isolate (same function bodies as committed module/test); 1536 triangles, 4608 vertices, 152 expected boundary edges. Detailed metrics in `tests/057-results.json`. Mock seams only. Conservative static tire clearance lower bound 0.038 m, not physical clearance or sweep. Node import and root npm suite not executed. No browser/WebGL. Four geometry-derived SVG panels, not a photorealistic render.

## R2.1 cross-PR
24337 assertions passed in JS isolate, exact pinned source function bodies. Shared-compatible outer/glass curves pass but real 027 R1 seam fails as expected. Alternative matches 027 A/B at 9/9 edge vertices. Both static cylinder tests pass. Node wrapper not run. See tests/057-r2-results.json and tests/057-inputs.json.

## R3
26,849 assertions passed in JS isolate using pinned actual source functions. Actual 027-r21 A/B to reviewed sharedR2 G0 1.11e-16 m; 5/13 reviewed edge points, 13/13 separate R3. R3 normals A 0.000216° vs reviewed 0.221151°. Old 027 to sideR1 9/9. Both actual Shared static cylinder and hypothetical +25 mm vertical separation proven. +50 mm inconclusive; +75 mm sampled intrusion sideR1; +100 mm both. Full shell and actual suspension unresolved. Earlier two test attempts aborted (small numerical derivative threshold and wall/skin normal mixing); final audit corrected. Reproduction wrapper not executed here. See tests/057-r3-results.json.

## R4
95,220 checks passed in JS isolate with exact pinned source function bodies. All four 058 mesh buffers double-reflect byte-exactly, correct winding/normals, analytic reflection error zero, canonical LE Float32 SHA-256 recorded. Actual 027 left and mirrored reference right: sharedR2 R3 13/13, reviewed-source 5/13, sideR1 9/9; actual 028 absent. Static unpadded mesh positive lower bounds ~36.99/36.46 mm; padded +50 mm sampled minimum ~17.12/10.70 mm, broad-phase candidates remain. Not dynamic collision clearance. See tests/058-r4-results.json. Node wrapper supplied, not run here.

## R5
Node v22.16.0 / V8 12.4.254.21-node.26, linux x64: 36,679 checks normal and 36,679 --jitless, both exit 0; 16 buffers identical raw and quantized hashes across modes. Eight 057/058 hashes match R4. Actual 027/028 A/B skin 13/13, backing 0/13, actual cap 26 nodes, .000179999925 m², offset .003m. Four 059 candidates 6000 triangles, 126/126 057 seam nodes, static radial lower bound ~39.90/59.91mm. +50mm padded bound negative/inconclusive. Separate native 125-cell overlap test passes for 8 candidate/grid pairs, open skins only. Exact source pins verified before native import, new source/test blob hashes verified against local executed bytes. First attempted run timed out (inefficient test loop fixed); full CI/photorealistic production rendering not run. See tests/059-r5-results.json.
