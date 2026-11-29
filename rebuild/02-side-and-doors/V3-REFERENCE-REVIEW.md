# P0 V3 referentieanalyse — afdeling 02 Side & Doors (027–042)

## Bronbasis en herstart
Exacte actieve bron: main `312aac3bf3e75705f8eeefaa00a7044194f10486`. De nieuwe rebuild-baseline vervangt alle eerdere geometrie/goedkeuringen/locks als actieve bron. Geen oude R5-modelcode gebruikt. V2/V3 alleen aanvullend; zes originele foto's blijven primair. Website Roadster Design Lab route `/roadster-front-test` geopend en V3-viewer-inventaris gecontroleerd. De pagina meldt 16 aanzichten, 16 sheets, 247 crops en 45 feature-ID's. Canonieke beelden en data zijn uit private GitHub main gebruikt; optimized WebP display assets zijn niet als bron gebruikt.

## Omvang en dekking
- 16 productieonderdelen: 027–042.
- 18 relevante feature-ID's; 101 feature/view-instances in 15 relevante V3-frames (frames 02–16; frame 01 bevat geen geselecteerde Side & Doors traces).
- 101 crop-paden en crop Git blob pins.
- 365 segmenten, 264 corner records.
- 335 evidence-matrix rijen; 256 part/frame visibility records.
- 16 V3 annotated frame overlays en 6 originele-foto overlays.
- Complete instance matrix in `evidence/feature-instance-matrix-v3.csv`; per-feature samenvatting in `evidence/feature-summary-v3.csv`.

## Zes originele beelden (eigen pixelcoördinaten per foto)
| Key | Bronbestand | Resolutie px | ATLAS-annotaties | Git blob SHA-1 |
|---|---|---:|---:|---|
| front | roadster-front-photo.webp | 275×169 | 6 | 26bcd2d0b70c630b1b91f1b93ca58e6149445f04 |
| side | 01-side.webp | 342×130 | 12 | 47d52e29a16a982a98ca6f1d8db69130808a2994 |
| quarter | 02-rear-quarter.webp | 342×123 | 10 | 7bbd82199ddfa0d6f3d45e3715075db02e8ac1df |
| doors | 03-doors-open.webp | 658×465 | 12 | 2bb59552362194251c5258706001e6d870f13a9b |
| top | 05-top.webp | 288×127 | 10 | 17b8f22c860e734688faaa25766bfcc2b6d5d5d7 |
| rear | 06-rear.webp | 179×159 | 11 | d3b7e76ecb5d43886705db719d1090a3e8a64920 |

De originele beelden en hun annotaties hebben afzonderlijke coördinatenstelsels; coördinaten worden nooit tussen foto's overgezet alsof het één camera is. Relevante Side & Doors annotations: side SIDE-01/03/09/11/12/13/14; quarter QUARTER-06/07/08/13/16/21; doors DOORS-09/10/11/12/13/14/15; top TOP-08/09/12; rear REAR-03/04/10/12/13. Front is contextueel, geen directe paneelgrensbron.

## Part-to-feature evidence matrix
| Part | Naam | Primair | Kandidaten | Context | Confidence |
|---|---|---|---|---|---|
| 027 | Linker schouderlijn | SHOULDER-L | geen | PILLAR-L, GLASS-SIDE-L, GLASS-TAIL-L, SILL-L, ARCH-F-L, ARCH-R-L | medium-high 2D; low physical |
| 028 | Rechter schouderlijn | SHOULDER-R | geen | PILLAR-R, GLASS-SIDE-R, GLASS-TAIL-R, SILL-R, ARCH-F-R, ARCH-R-R | medium generated 2D; low original cross-check |
| 029 | Linker deurpaneel | geen | DOOR-F-L, DOOR-R-L | SHOULDER-L, SILL-L, PILLAR-L, GLASS-SIDE-L, GLASS-TAIL-L, ARCH-F-L, ARCH-R-L | medium broad skin region; low seam |
| 030 | Rechter deurpaneel | geen | DOOR-F-R, DOOR-R-R | SHOULDER-R, SILL-R, PILLAR-R, GLASS-SIDE-R, GLASS-TAIL-R, ARCH-F-R, ARCH-R-R | medium open-door outline; low seam |
| 031 | Linker zwarte onderzijde | geen | geen | SILL-L, ARCH-F-L, ARCH-R-L | medium visible dark band; low part split |
| 032 | Rechter zwarte onderzijde | geen | geen | SILL-R, ARCH-F-R, ARCH-R-R | low |
| 033 | Linker dorpel | SILL-L | geen | SHOULDER-L, DOOR-F-L, DOOR-R-L, ARCH-F-L, ARCH-R-L | medium projected line; low volume |
| 034 | Rechter dorpel | SILL-R | geen | SHOULDER-R, DOOR-F-R, DOOR-R-R, ARCH-F-R, ARCH-R-R | medium-low |
| 035 | Linker deurnaad | geen | DOOR-F-L, DOOR-R-L | SHOULDER-L, SILL-L | low |
| 036 | Rechter deurnaad | geen | DOOR-F-R, DOOR-R-R | SHOULDER-R, SILL-R | low |
| 037 | Linker deurgreep | geen | geen | geen | not observed |
| 038 | Rechter deurgreep | geen | geen | geen | not observed |
| 039 | Linker zijmarker | geen | geen | geen | low / ambiguous |
| 040 | Rechter zijmarker | geen | geen | geen | not observed |
| 041 | Linker deurscharnier | geen | geen | geen | very low / hypothesis |
| 042 | Rechter deurscharnier | geen | geen | geen | very low / hypothesis |

Feature-ID ≠ productieonderdeel. Candidate traces zijn niet als bevestigde paneelranden behandeld.

## V3 per-feature meetbereik (beeldruimte)
| Feature-ID | Views | Frames | Segmenten | Corners | Padlengte px | Geprojecteerde helling ° | Signed turn ° | Lokale 2D-radius proxy px |
|---|---:|---|---:|---:|---:|---:|---:|---:|
| SHOULDER-L | 8 | 2, 3, 4, 5, 6, 7, 8, 9 | 31 | 23 | 45.9–229.9 | -154.5–21.3 | -109.7–7.6 | 10.2–733.4 |
| SILL-L | 7 | 2, 3, 4, 5, 6, 7, 8 | 21 | 14 | 29.3–157.8 | -54.5–36 | -51.8–14.9 | 31.1–644.6 |
| PILLAR-L | 5 | 3, 4, 5, 6, 7 | 12 | 7 | 40.1–77.2 | 17.4–40.6 | -11.1–5.9 | 87.9–295.1 |
| GLASS-SIDE-L | 5 | 3, 4, 5, 6, 7 | 21 | 16 | 103.2–223.4 | -9.5–9.9 | -14.2–3.8 | 134.3–690.7 |
| GLASS-TAIL-L | 7 | 3, 4, 5, 6, 7, 8, 9 | 17 | 10 | 32.7–114.4 | -130.2–-7.7 | -11.7–27.9 | 42.5–386.7 |
| ARCH-F-L | 5 | 3, 4, 5, 6, 7 | 29 | 24 | 66.2–110.8 | -83.7–84.6 | -58–-11.5 | 11–68.2 |
| ARCH-R-L | 6 | 3, 4, 5, 6, 7, 8 | 31 | 25 | 57.6–101.3 | -87–87.4 | -87.3–-12.5 | 9.5–86.5 |
| DOOR-F-L | 2 | 5, 6 | 4 | 2 | 48.2–53.2 | -96.3–-90 | -6.3–-0.4 | 240.4–240.4 |
| DOOR-R-L | 2 | 5, 6 | 5 | 3 | 53.5–56.9 | -105.9–-69 | -6.5–11.5 | 107.2–236.3 |
| GLASS-TAIL-R | 8 | 8, 9, 10, 11, 12, 13, 14, 15 | 17 | 9 | 36.2–96.3 | -69.4–28.3 | -22.3–0.8 | 46.7–638.1 |
| SHOULDER-R | 9 | 8, 9, 10, 11, 12, 13, 14, 15, 16 | 37 | 28 | 31.4–271.4 | -169.4–20 | -68.3–109.1 | 9.9–897.5 |
| PILLAR-R | 6 | 10, 11, 12, 13, 14, 15 | 12 | 6 | 39.2–69.9 | -30.5–152.7 | -54.2–12.5 | 22.4–597.6 |
| GLASS-SIDE-R | 6 | 10, 11, 12, 13, 14, 15 | 23 | 17 | 84.4–224.6 | -10.2–8.1 | -9.3–2.9 | 260.2–778.3 |
| SILL-R | 7 | 10, 11, 12, 13, 14, 15, 16 | 22 | 15 | 32.3–158.5 | -39.8–14 | -13.3–7.1 | 130.8–449.8 |
| ARCH-R-R | 6 | 10, 11, 12, 13, 14, 15 | 36 | 30 | 68–125 | -90–86.8 | -71.6–-14.9 | 8.7–64.5 |
| ARCH-F-R | 7 | 10, 11, 12, 13, 14, 15, 16 | 37 | 30 | 48–103 | -90–86.8 | -96.3–-14 | 5.4–83.1 |
| DOOR-R-R | 3 | 12, 13, 14 | 6 | 3 | 48.7–61.6 | -81.6–-54.2 | -22.6–2.4 | 78.5–384.2 |
| DOOR-F-R | 2 | 12, 13 | 4 | 2 | 51.1–51.8 | -94.4–-78.2 | -3.3–6.7 | 219–444.3 |

De volledige ankercoördinaten, alle segmenten en alle hoekpunten per instance staan in de detail-CSV. V3 bronuitsnedes zijn 354×257 px. V3 crops/upscaling vergroten alleen de uitsnede. Richtingconventie: oorsprong linksboven, x rechts, y omlaag; gerapporteerde richting is atan2(-dy,dx) in graden vanaf +X. Signed turn is de kortste richtingverandering. Local radius is een 2D circumcircle proxy, geen CAD-radius. Bijna rechte segmenten leveren onstabiele radii op.

## Cross-view bevindingen
- 027 SHOULDER-L verschijnt in frames 02–09; frame 05 (90°) is de meest zijwaartse linker referentie. Projected path lengths vary 45.9–229.9 px across views; this is perspective change, not physical length change.
- 028 SHOULDER-R appears in frames 08–16; frame 13 (270°) is the strongest right-side profile view. No original right-side profile photo exists.
- 033/034 SILL-L/R recur in 7 views each; only the lower trace is supported, not a sill cross-section or full dark-underbody boundary.
- 029/030 door skins are only broad visible regions. DOOR-F/R traces are candidates; no closed-door shutline or full perimeter is proven.
- PILLAR and GLASS-SIDE/TAIL are adjacent context for A-pillar/roof glass; feature IDs do not prove ownership or panel splits.
- ARCH-F/ARCH-R traces are contextual wheel-opening boundaries; no door/quarter panel split follows from their presence.

## Part-specific conclusions and uncertainty
- 027/028: visible projected shoulder traces. 027 has original side/quarter/rear/top context; 028 lacks a corresponding original right-side photo. Physical depth, surface width, cross-section, endpoints and factory dimensions unknown.
- 029/030: door skin regions, stronger open-door evidence for 030 in DOORS-10/12/14, but both closed perimeters and inner skins remain unknown. No production shutline is confirmed.
- 031/032: visible dark lower band; part split from sill/underbody cannot be resolved, right side weaker.
- 033/034: projected lower sill traces; depth, cross-section, attachment and underside transition unknown.
- 035/036: DOOR-F/DOOR-R possible seam traces only, low confidence.
- 037/038: no handle contour or handle-specific feature trace.
- 039/040: SIDE-23 bright region is ambiguous; not sufficient to establish separate side marker.
- 041/042: DOORS-15 possible pivot zone only; no visible hinge hardware, pivot axis or mechanical angle.

## Interfaces (non-binding adjacency only)
027/028 shoulder transitions: 025/026 front-side transition; 029/030 door skin; 055/056 rear deck transition; 057/058 rear shoulder; 059/060 rear fender; 017/018 upper front fender and 021/022 wheel arch edge. Door parts 029/030 adjacent to 031/032 lower band, 033/034 sill, 035/036 possible seam, 037/038 possible handles, 041/042 possible hinges, and 045/046 A-pillar, 047/048 side glass, 049/050 rear side glass. These are visual adjacency hypotheses only, not shared boundaries or dimensional interface contracts.

## Missing data / hard unknowns
No camera intrinsics/extrinsics, lens distortion, calibrated 3D registration or reliable scale. No original right-side closed-door photo. No high-resolution closed side view showing door shutlines. No verified door outline, inner skin, handle, marker, hinge hardware, hinge axis, pivot, opening sweep, seal, edge return, thickness, reveal/gap, material thickness or attachment. No underside cross-section. No reliable boundary separating lower black band and sill. Occluded areas remain unknown. V3's 1–3 px hand-trace uncertainty dominates short segments.

## Technical validation performed in this session
- Rechecked current main tree against 210 recorded Git blob pins across canonical files, original photos, selected V3 assets and V2 reference images.
- All 6 original photo pins matched ATLAS expectations and current main tree.
- All 101 selected crop Git blob pins matched the current main tree.
- Recomputed every selected instance segment length from endpoints and every projected slope from atan2(-dy,dx), checked endpoint continuity, point/segment cardinality, corner-angle consistency and physical-angle/radius null policy.
- Result: 1,882 in-session assertions passed; 101 instances, 365 segments, 264 corners, 18 feature IDs, 15 selected camera frames.
- The committed Node ESM verifier remains the reproducible local CLI check; this in-session validation was run in the Code Mode JS runtime, not claimed as local Node CLI execution. Run from repository root: `node rebuild/02-side-and-doors/tests/verify_evidence.mjs`.

## Scope and approval boundary
Only `rebuild/02-side-and-doors/` is changed. No geometry, 3D model, variants, user approvals, active locks, other departments, shared files, main or Higgsfield website changed. This is P0 reference evidence only.
