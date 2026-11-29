# P0 validation

Validator: tests/validate_p0.mjs (Node built-ins only).

- Matrix-only mode checks 14 parts, 96 V3 feature observations, 341 projected segments, 245 projected corners, 16 azimuth frames, null physical dimensions and anchor bounds.
- Preview mode verifies exact Git blob IDs for ATLAS.json and measurements.json, all six original-photo SHA-256 hashes, all 96 WebP crop records, and the 16 source/clean/overview/component-sheet display assets. Preview WebP hashes are not substituted for canonical PNG/JPG hashes.
- Full-clone mode recomputes Git blob SHA-1 for all pinned text sources, and SHA-256 plus Git blob SHA-1 for original photos, 96 canonical feature crops, 16 source frames, 16 clean sources, 16 overviews and 16 component sheets. It also compares all stored points, segments and corners with canonical measurements.json.

The original V2 binary measurement/angle PNGs could not be decoded by the GitHub connector. Their canonical JSON/CSV were read; department overlays were generated from the coordinate register and V3 clean-source views.
