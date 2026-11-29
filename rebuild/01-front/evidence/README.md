# Evidence data schema

- `part_feature_map.json`: mapping from production IDs 001–026 to original annotation IDs, V3 feature IDs, frame availability, interfaces, confidence and missing data.
- `original_annotations.json`: exact source-photo annotation paths and part associations from ATLAS.json.
- `feature_observations.json`: per-feature/per-frame native pixel anchors, line segments, slopes, turns, local 2D radii, bbox, path/chord length and silhouette ratios.
- `cross_view_summary.csv`: one row per selected feature instance; all lengths/angles remain image-space.
- `cross_view_comparisons.json`: nominal opposing-azimuth comparisons; pixel ratios only.
- `source_manifest.json`: main commit, Git blob SHA-1 references, SHA-256 manifest entries and actual rehash results.
