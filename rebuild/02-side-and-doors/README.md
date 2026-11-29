# P0 — afdeling 02 Side & Doors

Status: referentieanalyse only; geen geometrie. Source main `312aac3bf3e75705f8eeefaa00a7044194f10486`; branch `rebuild/02-side-and-doors`.

- `evidence/part-feature-map.json`: productie-ID 027–042 en feature-rolmapping.
- `evidence/evidence-matrix.csv`: pixelankers, lengte/koorde, bbox, ratio, segmenthellingen, turns, lokale 2D-radii en confidence.
- `evidence/part-frame-visibility.csv`: 16×16 zichtbaarheidmatrix.
- `evidence/feature-evidence.json`: volledige selected feature/segment/corner records.
- `evidence/segments.csv`, `evidence/corners.csv`: meetdetail.
- `evidence/original-photo-annotations.json`: originele ATLAS annotaties.
- `evidence/cross-view-comparison.json`, `cross-view-analysis.md`, `interfaces.md`, `missing-data.md`.
- `evidence/source-pins.json`, `test-results.json`, `tests/verify_evidence.mjs`.
- `overlays/`: 16 V3-frame overlays en 6 originele-foto overlays.

Zes originele foto's zijn leidend. V3 heeft 16 views, 45 feature-ID's, 247 crops. V2/V3 maten zijn beeldruimte, niet fysieke 3D. Geen mm, 3D-hoeken, CAD-radii, diktes of gaps afgeleid.
