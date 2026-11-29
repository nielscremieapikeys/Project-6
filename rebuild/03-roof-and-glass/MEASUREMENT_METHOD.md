# Measurement method

- Original photos: native pixel grid per image; origin top-left, x right, y down.
- V3: 354×257 source pixels; feature points are source-frame coordinates, not crop-local coordinates.
- Segment slope: image-plane atan2(-dy,dx), degrees. Turns and local radii are 2D projected estimates only.
- Original SVG quadratic paths retain raw commands/control points; approximate curve lengths use 24 subdivisions per quadratic segment.
- V2 shared work dimensions are provisional reconstruction references, not Tesla factory specifications; not assigned to any component.
- Physical part dimensions, 3D angles, CAD radii, thickness, seam gaps, seals and surface curvature remain null.
- V3 upscaling/cropping adds no source detail. Original photos override V3 if they conflict.


## Signed corner convention and rounding

For vectors `a = P[i]-P[i-1]` and `b = P[i+1]-P[i]` in image coordinates (Y increases downward), the signed projected turn is `atan2(-(a.x*b.y-a.y*b.x), dot(a,b))`. Interior angle is `180° - abs(turn)`. Segment slopes use `atan2(-dy,dx)`. Segment/path lengths, slopes, turns, interior angles and three-point circumcircle radii are rounded to 0.1 in the published register. Local radii are image-space proxies only; the 73 null radius values are preserved. No physical angle, physical radius or 3D curvature is derived.
