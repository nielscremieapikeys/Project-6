# Cross-view vergelijking — Shared P0

## Camera- en frame-index

V3 heeft 16 nominale azimuth-labels in stappen van 22,5°. Frame 1 = 0°, 5 = 90°, 9 = 180°, 13 = 270°. Dit zijn labels, geen gekalibreerde camera-extrinsics. Elk frame heeft een eigen 354×257 px beeldcoördinatenstelsel.

| Originele foto | Relevante V3-frames | Vergelijkbare zichtbare kenmerken | Beperking |
|---|---|---|---|
| Front | 1, 2, 16 | neuscontour, hood edges, front light, intake, splitter | geen metrische kalibratie |
| Side | 5, 6, 7 en 13, 14, 15 | roof, windshield, side glass, shoulder, sill, arches, projected wheelbase | links/rechts zijn aparte perspectieven |
| Rear quarter | 7, 8, 10, 11, 14, 15 | shoulder, rear glass, rear light, fascia/diffuser | diepte en paneelnaden onbekend |
| Doors open | geen gelijkwaardige V3-interieurset | statische deur-open pose | geen gesloten cockpit of hinge-as |
| Top | geen gekalibreerd top-down V3-frame | oorspronkelijke planform/cockpit | geen V3 top-camera |
| Rear | 8, 9, 10, 11 | rear strip, plate zone, rear panel, diffuser, vier ronde openingen | functie en diepte van openingen onbekend |

## Herhaalde feature-ID's

Een herhaalde ID is een semantische visuele correspondentie, niet dezelfde pixelcoördinaat of automatisch hetzelfde productieonderdeel.

| Feature | Frames | Observaties | Pathlengte |
|---|---|---:|---:|
| SILHOUETTE | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16 | 16 | 568.0–800.2 px |
| ROOF | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16 | 16 | 97.1–256.7 px |
| FASCIA-R | 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16 | 14 | 34.1–50.0 px |
| HOOD-R | 1, 2, 3, 4, 12, 13, 14, 15, 16 | 9 | 47.0–103.4 px |
| LIGHT-F | 1, 2, 3, 4, 5, 13, 14, 15, 16 | 9 | 18.3–198.0 px |
| FASCIA-L | 1, 2, 5, 7, 8, 9, 10, 15, 16 | 9 | 31.3–44.7 px |
| SPLITTER | 1, 2, 3, 4, 5, 13, 14, 15, 16 | 9 | 22.0–207.4 px |
| WINDSHIELD | 3, 4, 5, 6, 7, 12, 13, 14, 15 | 9 | 62.4–108.4 px |
| SHOULDER-R | 8, 9, 10, 11, 12, 13, 14, 15, 16 | 9 | 31.4–271.4 px |
| HOOD-L | 1, 2, 3, 4, 5, 6, 15, 16 | 8 | 43.0–96.9 px |
| SHOULDER-L | 2, 3, 4, 5, 6, 7, 8, 9 | 8 | 45.9–229.9 px |
| GLASS-TAIL-R | 8, 9, 10, 11, 12, 13, 14, 15 | 8 | 36.2–96.3 px |
| COWL | 1, 2, 3, 4, 14, 15, 16 | 7 | 41.0–164.4 px |
| INTAKE | 1, 2, 3, 4, 14, 15, 16 | 7 | 162.4–383.6 px |
| SILL-L | 2, 3, 4, 5, 6, 7, 8 | 7 | 29.3–157.8 px |
| GLASS-TAIL-L | 3, 4, 5, 6, 7, 8, 9 | 7 | 32.7–114.4 px |
| LIGHT-R | 6, 7, 8, 9, 10, 11, 12 | 7 | 28.5–147.0 px |
| DIFFUSER | 6, 7, 8, 9, 10, 11, 12 | 7 | 33.4–373.6 px |

ROOF komt in alle 16 frames voor; de gemeten image-space pathlengte loopt van 97.1 tot 256.7 px. Dit is perspectief-/cropvariatie, geen fysieke lengterange.

## Overeenkomst met de zes primaire foto's

- Front: FRONT-annotaties en frames 1/2/16 geven front-contour, hood, lichtstrip en intake-context.
- Side: SIDE-annotaties en frames 5–7/13–15 tonen dezelfde semantische dak-, schouder-, sill-, arch- en wielzone; pixelcoördinaten zijn niet uitwisselbaar.
- Rear quarter: QUARTER-annotaties en frames 7/8/10/11/14/15 tonen de achterste schouder, glas- en lichtzone.
- Doors-open: de enige directe bron voor de open pose/interieurcontext. DOORS-15 markeert alleen een mogelijke pivotzone, niet het scharnier; DOORS-16 meldt dat interieurcontouren te donker zijn.
- Top: de originele TOP-foto bevat planform/cockpitcontext die niet door een gekalibreerde V3 top-view wordt vervangen.
- Rear: REAR-annotaties en frames 8–11 tonen de achterzijde; OUTLET-1…4 zijn zichtbare contouren, geen bewezen functionele uitlaten.

## Vergelijkingsregel

Gebruik feature-ID, lijnvorm en binnen hetzelfde frame genormaliseerde verhoudingen voor kwalitatieve vergelijking. Trek nooit pixels van verschillende camera's van elkaar af en fit geen 3D-curve zonder camera-calibratie. Zie FEATURE_EVIDENCE_MATRIX.json voor alle 263 observaties en hun punten, segmenthellingen, hoeken en lokale radii.
