# Originele bronnen en voorlopige annotaties

Alle zes originele gebruikersfoto’s behouden. ATLAS.json bevat 113 native-pixel-traces en zichtbare verhoudingen. annotated/*.svg bevat dezelfde lijnen boven de originele bytes, met legenda. De lijnen zijn handmatige schattingen bij lage resolutie. Onzichtbaar/ambigu blijft onbekend; geen pixelratio als exacte metrische maat gebruiken. De 16 gegenereerde 360°-beelden ontbreken.

## Supplemental 360-degree angle atlas V2
See `angle-atlas-v2/README.md` for the full package inventory and measurement rules. The package contains 16 supplied 360-degree frames, neutral-background cut-outs, per-frame measurement and angle-detail sheets, the central `measurements.json`, and `features.csv`, `segments.csv`, and `corners.csv`. Use the JSON as the central numeric register and preserve cross-view feature IDs. Its pixel slopes, turns and local radii are projected image-space estimates, not calibrated physical 3D angles or CAD radii. The six original user photographs remain primary and take precedence over these generated supplemental views. Importing this package does not approve, activate or create any vehicle part.

## Component visibility atlas V3
The download guide is in component-visibility-v3/README.md. The archive URL in that file provides 16 enlarged full-car views, 16 per-angle component sheets, and 247 individual crops for 45 distinct visible feature IDs, plus the JSON/CSV feature index. Download and extract the archive before using the images. V3 is a crop/upscale/annotation aid only: no new source detail or separate part geometry is created. The source cut-outs remain 354×257 px, traces are manual 2D projections, and hidden/occluded surfaces remain unknown. The six original user photos remain primary evidence.
