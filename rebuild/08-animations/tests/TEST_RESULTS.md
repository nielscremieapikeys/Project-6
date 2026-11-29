# P0 test results

Executed 2026-11-29 in functions.exec V8 isolate; exact engine version is not exposed. A dependency-free Node ESM reproduction script is committed; it was not executed under a local Node binary in this session.

- Exact Git blob SHA-1 values for 6 original photos and 4 embedded V3 frames matched the pinned main tree.
- SHA-256 entries for all 6 original photos, all 16 V3 source frames and all 21 direct DOOR/WHEEL/WB crops are recorded from committed checksum manifests. The local Node script independently recomputes all asset bytes.
- All 21 direct crops were visually reviewed.
- Recomputed projected path lengths, chords, segment lengths and slopes from extracted feature points; coordinates remain within 354×257 px.
- Physical 3D angles and CAD radii remain null.
- 11/11 assigned production IDs 139–149 present exactly once.
- Five annotated SVG overlays embed the exact base64 source strings fetched from pinned main.
- No 3D geometry or animation implementation created.

These checks validate source identity and image-space consistency only. They do not prove hinge kinematics, physical wheel axes, suspension, CAD geometry or runtime animation.
