# Project-6 — Component Visibility Atlas V3

## Download the complete visual package

The full V3 archive is hosted at this verified download URL:

[Download Project6_component_visibility_atlas_v3.zip](https://d2ol7oe51mr4n9.cloudfront.net/user_3MPy66MzkVDVyQUyUdGkcAuSg1J/75dea31e-b09c-469a-835e-b9124b8c2e38.zip)

- SHA-256: `d4c9447e96f1bc296461659f49780a7ced4619bf0960ef4394b93af5b50d9935`
- Archive entries: 320
- Enlarged neutral-background full-car views: 16
- Per-angle component visibility sheets: 16
- Individual feature crops: 247
- Distinct feature IDs: 45
- Source frames: 16
- Neutral-background source cut-outs: 16

## Extract

Windows PowerShell:

```powershell
Invoke-WebRequest -Uri "https://d2ol7oe51mr4n9.cloudfront.net/user_3MPy66MzkVDVyQUyUdGkcAuSg1J/75dea31e-b09c-469a-835e-b9124b8c2e38.zip" -OutFile "Project6_component_visibility_atlas_v3.zip"
Expand-Archive -Path "Project6_component_visibility_atlas_v3.zip" -DestinationPath "Project6_component_visibility_atlas_v3" -Force
```

Linux/macOS:

```bash
curl -fL "https://d2ol7oe51mr4n9.cloudfront.net/user_3MPy66MzkVDVyQUyUdGkcAuSg1J/75dea31e-b09f-469a-835e-b9124b8c2e38.zip" -o Project6_component_visibility_atlas_v3.zip
unzip Project6_component_visibility_atlas_v3.zip -d Project6_component_visibility_atlas_v3
```

## Contents

- overview/: 16 enlarged full-car views on a uniform neutral background.
- component_sheets/: 16 per-angle sheets, each showing the full vehicle and enlarged detail crops for every traced visible feature in that view.
- feature_crops/frame_XX/: individual crops for every traced feature instance.
- source/: the 16 original 360-degree frames.
- clean_source/: 16 neutral-background cut-outs.
- component_visibility_index.json and component_visibility_index.csv: cross-view feature-to-image index.
- measurements.json, features.csv, segments.csv and corners.csv: V2 source-pixel measurements.
- SHA256SUMS.txt: per-file integrity manifest.

## Limits

The source cut-outs are 354×257 px. Cropping and upscaling improve visibility but do not add source detail. The 247 crops represent visible feature traces, not 247 separate production-part meshes or confirmed panel regions. The 263 source traces include 16 overall silhouettes. Hidden/occluded interior and underbody parts cannot be reconstructed from these exterior views.

Segment slopes, turns and local radii are image-space estimates, not calibrated physical 3D/CAD values. The six original user photographs remain primary evidence and override generated 360-degree frames if they conflict. This atlas does not approve, activate, lock, or modify any of the 150 parts.
