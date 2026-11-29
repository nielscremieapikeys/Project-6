# 06-interior — P0 referentieanalyse V3

**Epoch:** rebuild-2026-11-29 · **Main:** `312aac3bf3e75705f8eeefaa00a7044194f10486` · **Branch:** `rebuild/06-interior`  
**Scope:** parts 113–127, referentieanalyse only. No geometry, models, variants, approvals or locks.

## 1. Broninspectie
De actuele AGENTS, RESET_REBUILD, WORK_RELEASE_P0, DEPARTMENT_PROMPT_VISIBILITY_V3, CONCURRENCY en PROGRESS zijn vanaf main gelezen. Ook ATLAS.json, alle zes originele foto's en geannoteerde SVG's, V2 README/measurements en V3 README/importmanifest/index/measurements/CSV's zijn gecontroleerd.

Alle zes originele foto's zijn bekeken. De 16 V3-aanzichten zijn via de contact sheet bekeken; ze tonen de buitenkant met gesloten deuren. Acht V3 deurdetailcrops uit frames 05, 06, 12 en 13 zijn afzonderlijk bekeken en gehasht.

## 2. Kernbevinding: interieur niet zichtbaar
De enige originele bron met geopende deuren is `03-doors-open.webp` (658 × 465 px). De atlas noemt `DOORS-16` expliciet: “Cabine en stoelen sterk in schaduw; geen betrouwbare contouren” (confidence low). `DOORS-11` en `DOORS-12` zijn aangeduid als deurglas/donkere binnenzone; ze bewijzen geen binnendeurpanelen. `DOORS-07` is de donkere voorruit/cabineopening, geen dashboardrand.

V3 bevat 16 frames, 45 feature-ID's en 247 crops. Er is geen ID voor seat, headrest, belt, dashboard, touchscreen, steering wheel/column, console, pedal, footwell, floor of headliner. De deurfeatures zijn lage-confidence mogelijke buitenste naden, niet de binnenzijde van een deur.

Alle 15 parts 113–127 zijn opgenomen. Geen enkel onderdeel krijgt een direct V3-feature-ID. Schaduw- en donkere deurzones zijn alleen onzekere beeldregio's. Fysieke afmetingen, 3D-hoeken, CAD-radii en definitieve interfaces blijven null/onbekend.

## 3. Beeldruimtegegevens
Oorsprong linksboven, X naar rechts, Y naar beneden. Segmentrichting `atan2(-dy,dx)`; lokale hoekveranderingen zijn 2D-projecties, geen 3D-dihedrals.

| Regio | Pixel-bbox | Ratio | Betekenis |
|---|---:|---:|---|
| DOORS-16 | 296 × 67 px | 4.4179 | Schaduwzone, geen stoelcontour |
| DOORS-11 | 114 × 174 px | 0.6552 | Donkere linker deurzone |
| DOORS-12 | 109 × 173 px | 0.6301 | Donkere rechter deurzone |

DOORS-16 ankers: (223,180), (435,180), (476,247), (180,247). Segmentlengtes 212.00, 78.55, 296.00, 79.61 px; richtingen 0.00°, −58.54°, 180.00°, +57.31°. Perimeter 666.16 px. Dit is uitsluitend de handgetraceerde schaduwzone, niet een onderdeelmaat. Alle polygonankers, segmenten en lokale hoeken van DOORS-11/12 staan in de JSON-matrix.

## 4. Per onderdeel
| Part | Naam | Direct bewijs | Resultaat |
|---:|---|---|---|
| 113 | Interieurvloer | Geen | Verborgen |
| 114 | Bestuurdersstoel | DOORS-16 low | Ongescheiden schaduw |
| 115 | Passagiersstoel | DOORS-16 low | Geen aparte contour |
| 116 | Hoofdsteunen | Geen | Niet identificeerbaar |
| 117 | Veiligheidsgordels | Geen | Niet zichtbaar |
| 118 | Dashboard | DOORS-07/16 low | Donkere massa, niet scheidbaar |
| 119 | Touchscreen | Geen | Niet identificeerbaar |
| 120 | Stuur | Geen | Niet identificeerbaar |
| 121 | Stuurkolom | Geen | Verborgen |
| 122 | Middenconsole | Geen | Niet identificeerbaar |
| 123 | Gaspedaal | Geen | Voetruimte verborgen |
| 124 | Rempedaal | Geen | Voetruimte verborgen |
| 125 | Linker binnendeurpaneel | DOORS-11 ambiguous | Niet bewezen |
| 126 | Rechter binnendeurpaneel | DOORS-12 ambiguous | Niet bewezen |
| 127 | Binnenbekleding dak | Geen | Alleen buitenste dak/glascontext |

De matrix bevat per part bronfoto's, context-feature-ID's en frames, pixelankers of expliciet lege waarden, ontbrekende maten, zichtbare/verborgen zones, confidence en vereiste interfaces.

## 5. Cross-view context
ROOF: frames 01–16, buitenste daklijn. WINDSHIELD: 03–07 en 12–15, buitenste voorruit. COWL: 01–04 en 14–16, buitenste voorruitvoet. PILLAR-L/R: 03–07 / 10–15. GLASS-SIDE-L/R: 03–07 / 10–15. DOOR-F-L/DOOR-R-L: 05–06; DOOR-F-R/DOOR-R-R: 12–14. Dit is context, geen interieurmapping. De volledige frameazimuths, feature-index, crop paths en geselecteerde segment-/hoekgegevens staan in V3-CONTEXT.json.

## 6. Bronintegriteit
- 6/6 originele foto's: SHA-256 en Git blob gecontroleerd.
- 6/6 geannoteerde SVG's: embedded WEBP exact gelijk aan corresponderend origineel.
- 8/8 bekeken V3-deurcrops: SHA-256 gelijk aan manifest.
- V3 index, measurements, features.csv, segments.csv en corners.csv: SHA-256 komt overeen met canonieke manifestwaarden.
- V2/V3 measurement register: 16 frames, 263 features, 1,220 segments, 1,001 corners, 46 cross-view keys. Niet-gekalibreerde fysieke hoek/radiusvelden blijven null.

Exacte hashes staan in SOURCE-INTEGRITY.json.

## 7. Website
Higgsfield website_status rapporteerde deployed. De beschikbare browsersessie-tab toonde echter de legacy zes-foto-weergave en geen V3-bediening/crops; anonieme HTTP gaf 401. De V3-assets zijn daarom rechtstreeks vanaf GitHub main geïnspecteerd, conform de instructie dat GitHub main leidend is. De website is niet gewijzigd.

## 8. Tests
`node 06-interior/tests/p0-evidence.test.mjs` controleert originele SHA-256/Git blobs, de 113 atlasannotaties, DOORS-16 polygon en segmenten, DOORS-11/12 verhoudingen, alle 15 part-ID's, nul directe interieurfeature-ID's, null fysieke maten, V3 aantallen en bronintegriteit. Het script controleert ook SVG embeds en V3-checksumfiles wanneer die bestanden in de lokale clone beschikbaar zijn.

## 9. Ontbrekende gegevens
1. Heldere interieurfoto's met deuren open, links/rechts en voor/achter.
2. Bovenaanzicht van interieurvloer/console en zijaanzichten van dashboard/stoel/voetruimte.
3. Detailfoto's van stuur, touchscreen, gordels, pedalen, binnendeurpanelen en dakbinnenzijde.
4. Bevestigde referentiepunten voor firewall, dorpels, stoelrails, gordelankers en binnendak.
5. Indien foto's ontbreken: expliciete gebruikersbeslissing over ontwerpvoorstellen en aannames.

**Conclusie:** P0 referentieanalyse opgeleverd. Huidig bewijs ondersteunt “onbekend/verborgen” voor vrijwel alle interieurgeometrie. Geen modellen, fysieke afmetingen, varianten, approvals, locks of activaties aangemaakt.
