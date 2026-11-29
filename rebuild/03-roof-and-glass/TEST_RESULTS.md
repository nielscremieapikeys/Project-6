# P0 test results

The validator `tests/validate_p0.mjs` performs structural checks on the matrix and, when run against a full repository clone, recomputes original-photo, V3 crop, source-frame, clean-source, overview and component-sheet SHA-256 values. A preview mode verifies exact Atlas/measurement JSON blobs and original-photo byte hashes against the website checkout; it does not substitute optimized WebP hashes for canonical PNG/JPG hashes.

Initial authoring checks: 14 parts, 96 feature observations, 341 projected segments, 245 projected corner records, 16 frames. Native test execution is recorded in the follow-up test-results commit after replay.
