# TEST_RESULTS

139 R1 | baseline ef9b4f5f277a0f40941997a4d655317e0bd47212

Executed 21 tests in JavaScript V8 tool runtime, using the same function declarations serialized into parts/139.mjs and tests/139.test.mjs. No Node process or CI job was run here; coordinator can rerun `node 08-animations/tests/139.test.mjs`. Tolerance 1e-10 rad or m for synthetic numeric comparisons, not physical tolerance. SVG snapshots generated using the same controller and point transforms; not a photorealistic render. No real mesh collision or renderer test.

- PASS zero state and zero distance
- PASS forward negative +X spin
- PASS reverse positive +X spin
- PASS one revolution circumference
- PASS independent distances in turns
- PASS per-wheel radius
- PASS 30 FPS over two seconds
- PASS 60 FPS over two seconds
- PASS 144 FPS over two seconds
- PASS irregular dt
- PASS forward then reverse
- PASS zero time and explicit reset
- PASS invalid radii and distances rejected
- PASS invalid time, speed and state rejected
- PASS unwrapped interpolation and bounds
- PASS both mock pivots invariant
- PASS identity, inverse, translation and unchanged source
- PASS normal rigid transform and unit length
- PASS rolling contact velocity zero at no slip
- PASS caliper excluded from spin groups both sides
- PASS mock caliper point stays fixed while rotor moves
