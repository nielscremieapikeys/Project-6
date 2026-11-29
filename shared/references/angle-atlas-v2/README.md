# Project-6 — Hoekenatlas V2

This directory contains the complete 16-frame angle and curvature reference package.

## Contents
- `source/frame_01.png` … `source/frame_16.png`: original supplied 360-degree frame images used by this measurement pass.
- `clean_01.png` … `clean_16.png`: neutral-background car cut-outs.
- `frame_XX_measurements.png`: annotated overview and measurements for each frame.
- `frame_XX_angle_details.png`: segment-by-segment slope, direction and corner detail sheets.
- `measurements.json`: central numerical register, frame metadata, feature points, segment slopes, corner turns, work dimensions and cross-view feature index.
- `features.csv`, `segments.csv`, `corners.csv`: tabular exports of the same measurements.
- `README.txt`: original package notes.
- `Project6_hoekenatlas_v2.zip`: original source package, retained unchanged.
- `SHA256SUMS.txt`: integrity checksums for the extracted package and source archive.

## Measurement rules
- Pixel coordinates use the source image coordinate system; image Y increases downward.
- Segment direction, unoriented slope, signed turn and local 2D corner angle are image-plane measurements, not physical 3D surface angles.
- A three-point circumcircle radius is a local 2D image-space proxy, not a calibrated CAD fillet radius.
- The images are uncalibrated generated 360-degree views. Hand-traced points have uncertainty; short segments are especially sensitive to pixel error.
- Physical 3D angles and radii that cannot be established from calibrated geometry remain null in the JSON.
- These frames supplement the six original user photographs. The original photographs remain the primary design evidence and override this atlas if they conflict.
- The work dimensions in the register are shared reconstruction reference values, not confirmed Tesla factory specifications. Do not silently replace them or derive new physical angles from 2D slopes.

## Required use by all departments
Read this directory before producing any part-level evidence matrix. Reuse the same feature IDs and work-dimension register across views. When a feature cannot be mapped confidently between views, record it as uncertain instead of inventing a correspondence.
