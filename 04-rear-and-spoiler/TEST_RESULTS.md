# TEST_RESULTS

057 R1 candidate: 13841 assertions passed in JavaScript isolate (same function bodies as committed module/test); 1536 triangles, 4608 vertices, 152 expected boundary edges. Detailed metrics in `tests/057-results.json`. Mock seams only. Conservative static tire clearance lower bound 0.038 m, not physical clearance or sweep. Node import and root npm suite not executed. No browser/WebGL. Four geometry-derived SVG panels, not a photorealistic render.

## R2.1 cross-PR
24337 assertions passed in JS isolate, exact pinned source function bodies. Shared-compatible outer/glass curves pass but real 027 R1 seam fails as expected. Alternative matches 027 A/B at 9/9 edge vertices. Both static cylinder tests pass. Node wrapper not run. See tests/057-r2-results.json and tests/057-inputs.json.
