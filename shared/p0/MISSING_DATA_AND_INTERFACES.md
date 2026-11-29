# Ontbrekende gegevens, zichtbaarheid en kandidaatinterfaces — P0

## Niet bewezen door de beelden

- Camera-intrinsics/extrinsics, focal length, camera-afstand/elevatie, distortion en metrische beeldschaal.
- Fysieke 3D-hoeken, paneel-dihedralen, CAD-filletstralen en per-onderdeel millimeterafmetingen.
- Volledige paneeloppervlakken, dikte, achterzijden, naden/gaps, overlappingen, bevestigingen en verborgen contactvlakken.
- Glasoppervlakken, dikte, afdichtingen, tinttransmissie en optische eigenschappen.
- Deurhardware, hinge-as, openingshoek, gesloten naad en swept volume. De deuren-open foto toont alleen een statische pose; DOORS-15 noemt een mogelijke pivotzone maar zegt dat het scharnier zelf niet zichtbaar is.
- Interieur: stoelen, dashboard, stuurkolom, pedalen, headliner en cabinevloer. DOORS-16 meldt dat cabine en stoelen te donker zijn voor betrouwbare contouren.
- Onderzijde, ophanging, remmen, wielnaaf, offset, bandprofiel en verborgen wielkastdelen.
- Spoiler, endplates, supports, recess en deployment: geen directe feature trace.
- PBR-/materiaalwaarden: geen kleurkaart, belichtingskalibratie, BRDF, metallic/roughness of transmissiemeting.
- Functie van de vier ronde achteropeningen en heldere driehoekige frontvlakken niet bewezen.
- Bewegingsassen, stuurhoek, wielrotatiesnelheid, deurkinematica en dynamische verlichting niet afleidbaar uit statische beelden.

## Interfacekandidaten

candidate_interfaces_part_ids in PART_FEATURE_CROSSWALK.json zijn semantische buren om samen te reviewen. Het zijn geen goedgekeurde seams, aansluitmaten of geometrische constraints. Er zijn geen bindende 3D-datums of interfacewaarden aangemaakt.

## Feature-index grenzen

- 45 V3 feature-ID's dekken zichtbare handgetraceerde lijnen/contouren.
- 247 V3 crops zijn zichtbaarheidshulpmiddelen, geen 247 productiemeshes.
- De 16 silhouettraces zijn deel van de 263 V2 feature-observaties, maar geen aparte crop in de 247-row V3-index.
- Een ontbrekende feature betekent niet dat het onderdeel niet bestaat; alleen dat het in deze beelden niet afzonderlijk bewezen is.

## Materiaal- en functionele labels

LIGHT-F, LIGHT-R, INTAKE, DIFFUSER en OUTLET-1…4 zijn visuele atlaslabels. Ze bewijzen geen interne constructie, airflow, lichtbron of uitlaatfunctie.

## P0-grens

Geen geometrie, productieassemblage, goedkeuring, lock of activatie. Nieuwe fysieke maten en ontwerpkeuzes vereisen aanvullende gekalibreerde bronnen en expliciete coördinator-/gebruikersreview.
