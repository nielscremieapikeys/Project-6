# Fase P0 — shared

Shared: alle zes. Harmoniseer beeldcoördinaten, source hashes, pixelankers, verhoudingstabellen, cameraprojectie en ontbrekende maatvoering. Geen nieuwe bindende 3D-datums zonder coördinator en gebruikersreview.

## Afgerond

- [x] Actuele main, reset, release, concurrency, V2 en V3 instructies gelezen.
- [x] Zes originele foto's visueel gecontroleerd; 6/6 SHA256 en Git blob gecontroleerd.
- [x] 113 originele annotaties en 619 padanker-/control points geparseerd; alle punten binnen native fotoresoluties.
- [x] V2: 16 frames, 263 feature observations, 1.220 segmenten, 1.001 hoekrecords, 46 feature keys.
- [x] V3: 16 frames, 247 crop rows, 45 distinct feature IDs; relevante crops visueel gecontroleerd.
- [x] 150-ID part-to-feature crosswalk met candidate status, confidence, foto-context, kandidaatinterfaces en null fysieke maten.
- [x] 6 originele foto-overlays en 16 V3-frame-overlays.
- [x] Camera-/coördinatenconventies, cross-view analyse, ontbrekende data en checksumrunner.
- [x] P0-bronhashaudit en testrapport toegevoegd onder shared/p0/.
- [x] Pull request #30 geopend naar main; coördinatorissue #23 bijgewerkt.

## Open voor coördinatorreview

- [ ] Valideer de 150-ID crosswalk en semantische feature-to-part-kandidaten.
- [ ] Volledige lokale checksum replay van de 318 V3-assets uitvoeren met node shared/p0/tests/verify-reference-assets.mjs.
- [ ] Camera-calibratie en extra fysieke maatvoering vereisen aanvullende primaire bronnen.
- [ ] Geen 3D-modellen of geometriewijzigingen tot aparte P1-release.
