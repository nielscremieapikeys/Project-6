# Shared P0 — brongebonden referentieanalyse

Deze map bevat uitsluitend referentieanalyse en bewijs. Geen 3D-geometrie of productiegegevens zijn aangemaakt.

## Deliverables

- 150-ID part-to-feature crosswalk: PART_FEATURE_CROSSWALK.csv en PART_FEATURE_CROSSWALK.json.
- 263-observation feature evidence matrix: FEATURE_EVIDENCE_MATRIX.json.
- 46-key cross-view summary: FEATURE_CROSS_VIEW_SUMMARY.csv.
- 113 originele foto-annotaties met 619 geparste anchor/control points: ORIGINAL_PHOTO_EVIDENCE.csv en JSON.
- Originele pixelmetingen: ORIGINAL_PHOTO_MEASUREMENTS.csv.
- 16-frame index: FRAME_INDEX.csv en JSON.
- Camera-/coördinatenconventies: CAMERA_AND_COORDINATE_HARMONIZATION.md.
- Cross-view vergelijking: CROSS_VIEW_COMPARISON.md.
- Ontbrekende gegevens en kandidaatinterfaces: MISSING_DATA_AND_INTERFACES.md.
- Bronhash-audit: SOURCE_HASH_AUDIT.json.
- Technisch testverslag: P0_TEST_REPORT.md.
- Reproduceerbare checksum/count runner: tests/verify-reference-assets.mjs.
- 6 originele foto-overlays en 16 V3-frame-overlays onder overlays/.

## Bronprioriteit

De zes originele foto's zijn primaire referentie. V2/V3 zijn aanvullende 2D-beeldruimtebronnen. Feature-ID's zijn geen productieonderdelen. Alle fysieke partmaten, fysieke hoeken en CAD-radii blijven null wanneer niet gekalibreerd.

## Broncommits

Main waarop deze P0-run is gebaseerd: 312aac3bf3e75705f8eeefaa00a7044194f10486.
Original ATLAS source commit: 7fe56c1bda525d03f32168c9ea7682710415125d.
rebuild/shared is fast-forwarded naar de genoemde main-basis en bevat alleen Shared-bestanden.

## Status

150/150 productie-ID's zijn opgenomen in de crosswalk. Dit betekent niet dat 150/150 onderdelen geometrisch volledig zichtbaar zijn. Onzichtbare en niet-getraceerde details blijven expliciet unknown. P0 only; geen modelling.
