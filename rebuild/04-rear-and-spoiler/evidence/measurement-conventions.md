# Measurement conventions

- Primary evidence: six original user photos and `shared/references/annotated/*.svg`. V2/V3 generated frames are supplemental and never override originals.
- Source-frame origin top-left; X right; Y down. All V2/V3 points are in original 354×257 source-frame coordinates, not crop-local coordinates.
- Segment slope is a directed image-plane angle relative to +X; source convention inverts image Y, so positive means visually rising to the right. Preserve directed and unoriented values.
- Path length is the sum of segment lengths in pixels; chord is endpoint distance for open traces. BBox is axis-aligned pixel width/height. Percentages are feature bbox relative to visible silhouette bbox.
- Corner turn is signed 2D direction change; interior angle is image-plane; local radius is a three-point 2D circumcircle proxy in pixels, not physical/CAD radius.
- Physical angles/radii remain null without calibration. No pixel-to-mm conversion was performed.
- Work-register dimensions are reconstruction references only, not verified factory specifications.
- Feature IDs are visual traces, not production-part IDs. Mapping is many-to-many. Hidden, occluded and ambiguous geometry remains unknown.
