# 05-wheels P1-A r01
Fresh provisional indexed quad mesh candidates. Sources SIDE-17–20, QUARTER-17–19 and V3 WHEEL-*; original photos take precedence. Metres; +X right, +Y up, -Z forward. Exact shared wheel origins; Blender transform (x,-z,y), no scale.

Run from repo root: `node rebuild/05-wheels/p1/generate.mjs /tmp/p1-wheels.json` then `node rebuild/05-wheels/p1/render_technical.mjs /tmp/p1-wheels.json /tmp/wheels-svg` and `blender -b -t 4 --python rebuild/05-wheels/p1/build_blender.py -- /tmp/p1-wheels.json /tmp/wheels-render`.

No old geometry. Open envelope and visible face regions only. Five direction regions do not confirm spoke count. No hub, brake, tread, barrel, thickness or full wheel assembly. 098/102/111/112 are partial groupings, not duplicate geometry. Local preview materials are reversible, not calibrated. See CANDIDATES.json, VALIDATION.json and SOURCE_CHECKS.json.

Blender not available in this execution environment; script supplied, no native render or .blend claimed. Technical projections sampled from the actual meshes; not fitted camera residuals, not photorealistic. No global intersection solver, cross-department collision or dynamics test performed. Source identity checked via pinned Git blob SHA-1, not fresh SHA-256 byte checks; P0 numeric data recomputed. Native SHA-256 verifier remains in P0. No approval, lock, merge or activation.
