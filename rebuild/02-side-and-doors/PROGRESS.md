# P0 referentieanalyse — Side & Doors (027–042)

## Uitgevoerde inspectie
- Alle zes originele referentiefoto's bekeken: front, side, rear-quarter, doors-open, top en rear.
- V3 360-contact sheet bekeken voor alle 16 azimuths (0°–337,5°). Alle geselecteerde relevante cropsets voor shoulder, sill, mogelijke deurnaden, pillar, zij-/achterzijruit en wielkast zijn visueel gecontroleerd.
- Canonieke V3 index, measurements.json, CSV exports, V2 register, README's, manifest en parts catalog gelezen.
- Browser-tab toonde de originele atlas en 150-delenlijst; V3-viewer niet afzonderlijk zichtbaar in de tekstuele tabinspectie. Canonieke V3 GitHub assets zijn rechtstreeks geïnspecteerd. Website niet gewijzigd.

## Originele fotoafmetingen en pixelmetingen
| Foto | Resolutie | ATLAS-beeldmetingen |
|---|---:|---|
| front | 275×169 | Zichtbare frontbreedte: 213 px; Centrale motorkaprand: 144 px; Kaprand / frontbreedte: 67.6 % |
| side | 342×130 | Wielbasis in beeld: 220 px; Zichtbare lengtespan: 339 px; Wielbasis / zichtbare lengte: 64.9 %; Voorste wiel diameter (schatting): 54 px; Achterste wiel diameter (schatting): 56 px; Zichtbare dakhoogte boven grond: 90 px |
| quarter | 342×123 | Zichtbare achterlichtlijn: 96 px; Geprojecteerde afstand wielcentra: 162 px |
| doors | 658×465 | Zichtbare neusbreedte: 426 px; Zichtbare lichtstripspan: 328 px |
| top | 288×127 | Zichtbare lengte: 235 px; Zichtbare breedte: 105 px; Lengte / breedte in beeld: 2.24 ratio; Voorste glasbreedte: 81 px; Achterste glasbreedte: 26 px |
| rear | 179×159 | Zichtbare achterlichtspan: 145 px; Glasbreedte aan onderrand: 41 px; Achterruit onderrand / lichtstripspan: 28.3 % |

Deze zijn beeldruimtewaarden. Side: wielbasis-in-beeld 220 px / zichtbare lengte 339 px = 64,9%; quarter: geprojecteerde wielcentra 162 px; top: zichtbare lengte/breedte 235/105 px = 2,24. Geen fysieke schaal volgt hieruit.

## V3-register
16 frames, 354×257 px, 45 feature-ID's, 247 crops. Complete register: 263 features, 1.220 segmenten, 1.001 hoekpunten. Afdelingsselectie: 18 relevante feature-ID's, 101 view-instances. V2-register: 263 features, 1.220 segmenten, 1.001 hoekpunten.

## Bevindingen
- 027/028: SHOULDER-L/R zijn terugkerende geprojecteerde schoudertraces; frame 05 (90°) links en frame 13 (270°) rechts zijn de meest zijwaartse views. In sterk verkorte hoekviews veranderen trace-eindpunten; geen 3D-continuïteit aangenomen.
- 029/030: deurhuid zichtbaar als regio in SIDE-11/QUARTER-07 en als open deurcontour in DOORS-09/10/13/14. Geen bewezen gesloten paneelgrens of binnenhuid.
- 031/032: zwarte onderzijde is een zichtbare zone en niet automatisch gelijk aan dorpel 033/034.
- 033/034: SILL-L/R zijn geprojecteerde onderste lijnen; doorsnede/diepte onbekend.
- 035/036: DOOR-F/DOOR-R zijn expliciet low-confidence mogelijke naden, geen bewezen shutlines.
- 037/038: geen betrouwbare deurgreepfeature.
- 039/040: SIDE-23 is een ambigue heldere zone, geen bevestigde zijmarker.
- 041/042: DOORS-15 toont mogelijke draaizones, niet de scharnieren zelf.

## Conventies en technische controles
V3: oorsprong linksboven, X naar rechts, Y naar beneden; segmentrichting atan2(-dy,dx). Hoeken/radii zijn 2D beeldruimtewaarden; fysieke 3D-hoeken en radii blijven null. 1303 in-session checks valideerden anker-/segmentaantallen, segmentendpoints, Euclidische pixel-lengtes, geprojecteerde hellingen en null physical fields. Originele foto Git blob SHA-1 pins matchen ATLAS.json 6/6. SHA-256 herberekening is opgenomen in het lokale Node-testscript maar niet uitgevoerd als lokale Node CLI in deze sessie.

## Scope
Alleen rebuild/02-side-and-doors. Geen geometrie, goedkeuringen, locks, andere afdelingen, shared assets, main of Higgsfield gewijzigd.

Status: alle 16 toegewezen productie-ID's opgenomen; geen 3D-model, approval of lock aangemaakt.

## V3 full evidence verification update
- Added `V3-REFERENCE-REVIEW.md`, full 101-row `feature-instance-matrix-v3.csv`, 18-feature `feature-summary-v3.csv`, and reproducible `tests/verify_v3_matrix.mjs`.
- Revalidated 210 exact Git blob pins against current main tree, including 6/6 original photos and 101/101 selected V3 crop pins.
- 1,882 in-session JS assertions passed: all 365 segment lengths/slopes/endpoints, 264 corner-angle records, 101 feature instances, null physical fields and all pinned source paths.
- Code Mode V8 isolate validation only; local Node CLI execution remains pending and is not claimed.
- Latest P0 PR #26 head `1ce02a58a2ba9055233e5790f2986623a88e5d89`; 46 files, all exclusively under `rebuild/02-side-and-doors/`.
