# Measurement method

- Original photos: native pixel grid per image; origin top-left, x right, y down.
- V3: 354×257 source pixels; feature points are source-frame coordinates, not crop-local coordinates.
- Segment slope: image-plane atan2(-dy,dx), degrees. Turns and local radii are 2D projected estimates only.
- Original SVG quadratic paths retain raw commands/control points; approximate curve lengths use 24 subdivisions per quadratic segment.
- V2 shared work dimensions are provisional reconstruction references, not Tesla factory specifications; not assigned to any component.
- Physical part dimensions, 3D angles, CAD radii, thickness, seam gaps, seals and surface curvature remain null.
- V3 upscaling/cropping adds no source detail. Original photos override V3 if they conflict.
