# 01-front · ontbrekende gegevens en onzekerheden

## Globale meetbeperkingen
- Geen camera-intrinsics, extrinsics, focal length, distortion profile of per-frame pose calibration.
- Geen gemeenschappelijk 3D-datumstelsel of gekalibreerde pixel-naar-mm-transformatie.
- Geen dieptekaart, CAD/engineering drawings, panel thicknesses, underside views, section cuts or scan data.
- Original photos have different resolutions and projections; their pixels cannot be aligned to V3 pixels by a single scale factor.
- V3 clean/source frames are 354×257 px; enlargement improves framing only.
- The V2 work dimensions are shared reconstruction reference values, not factory-certified measurements.

## Per-part blockers
- **001 Centrale neusrand:** Geen gekalibreerde frontcamera, doorsnede of middennaadmaat. De stripdiffuser, paneeldiepte en de exacte grens achter de heldere lijn zijn verborgen.
- **002 Centrale motorkapplaat:** Geen gesloten kapcontour, dieptekaart of fysieke doorsnede. De volledige kapomtrek, paneelnaad met spatborden en oppervlaktekromming zijn niet volledig getraceerd.
- **003 Linker diagonale motorkapplaat:** Geen fysieke dihedraalhoek, dikte of volledige oppervlaktegrens. De onderliggende plaatrand en exacte aansluiting onder de reflectie zijn onzeker.
- **004 Rechter diagonale motorkapplaat:** Geen fysieke dihedraalhoek, dikte of volledige oppervlaktegrens. De lijn is perspectiefgevoelig; geen gekalibreerde symmetrie of exacte spiegeling bewezen.
- **005 Linker buitenste neusplaat:** Geen diepte, materiaaldikte of bevestigingsrand. Vlakgrens kan samenvallen met reflectie; volledige plaatranden en achterzijde niet zichtbaar.
- **006 Rechter buitenste neusplaat:** Geen fysieke diepte, dikte of bevestigingsrand. Geen originele rechterzijfoto; afhankelijk van V3 voor de rechterzijde.
- **007 Linker koplampuitsparing:** Geen dedicated feature-ID, diepte, lensgrens of bevestiging. V3 LIGHT-F traceert de strip, niet een aparte recessomtrek; recessdiepte en interne behuizing verborgen.
- **008 Rechter koplampuitsparing:** Geen dedicated feature-ID, diepte, lensgrens of bevestiging. Geen afzonderlijke recess-trace; geen originele rechterzijfoto; spiegeling niet bewezen.
- **009 Linker koplamp:** Geen lampmodule, emittergrens, optische diepte of fysieke maat. Afzonderlijke emitter, optiek en grens van de koplampunit zijn niet zichtbaar.
- **010 Rechter koplamp:** Geen lampmodule, emittergrens, optische diepte of fysieke maat. Afzonderlijke emitter en behuizing niet te onderscheiden van de strip/recess.
- **011 Horizontale lichtstrip:** Geen doorsnede, emitterdata, stripdiepte of gekalibreerde breedte. Dikte, lensprofiel, LED-pitch, achterliggende diffuser en exacte eindstukken zijn niet zichtbaar.
- **012 Zwarte centrale frontplaat:** Geen afzonderlijke paneelnaad, materiaaldoorsnede of achterconstructie. Of dit één plaat, grille of samengestelde zone is, is niet bewezen; interne steun en achtervlak verborgen.
- **013 Onderste luchtopening:** Geen diepte, binnenwand, doorsnede of functionele bevestiging. Binnenste duct, diepte, afsluiters en functie niet zichtbaar; INTAKE-trace omsluit een bredere zone.
- **014 Onderste splitter:** Geen underside, dikte, bevestiging of fysieke grondspeling. Onderzijde, dikte, montagepunten en exacte aansluiting op bumper ontbreken.
- **015 Linker bumperhoek:** Geen bumperwanddikte, binnenstructuur of bevestigingspunten. FASCIA-L wordt in achteraanzichten ook voor achterzijde gebruikt; alleen frontgerichte frames zijn geldig.
- **016 Rechter bumperhoek:** Geen bumperwanddikte, binnenstructuur of bevestigingspunten. FASCIA-R wordt in achteraanzichten ook voor achterzijde gebruikt; alleen frontgerichte frames zijn geldig.
- **017 Linker spatbord bovenoppervlak:** Geen depth map, binnenscherm, echte wielkastdiepte of oppervlaktesampling. Het volledige spatbordoppervlak en de 3D-kromming zijn niet als oppervlak gemeten.
- **018 Rechter spatbord bovenoppervlak:** Rechterzijfoto, 3D-oppervlak en gekalibreerde wielkastmaat ontbreken. Geen originele rechterzijfoto; oppervlak is slechts door contourlijnen begrensd.
- **019 Linker wielkastopening:** Geen echte wielkastdiepte, liner, veerweg of stuurhoek. Binnenste wielkastliner, verborgen bovenboog en bandvrijloop niet zichtbaar.
- **020 Rechter wielkastopening:** Rechter zijreferentie, liner, veerweg, stuurhoek en fysieke diameter. Geen originele rechterzijfoto; perspectief en occlusie beïnvloeden boogvorm.
- **021 Linker wielkastrand:** Geen afzonderlijke lipfeature, randdoorsnede of dikte. Openinggrens en buitenste lip zijn niet afzonderlijk getraceerd; randdikte verborgen.
- **022 Rechter wielkastrand:** Geen afzonderlijke lipfeature, randdoorsnede of dikte. Opening en lip zijn in dezelfde trace samengevoegd; rechter originele side view ontbreekt.
- **023 Linker overgang naar motorkap:** Geen fysieke naadpositie, hoogte of hoek. De exacte paneelnaad onder de voorruit en reflectiegrens zijn niet betrouwbaar scheidbaar.
- **024 Rechter overgang naar motorkap:** Geen fysieke naadpositie, hoogte of hoek. Geen originele rechterzijfoto; cowl en kapvlakgrens deels overlappend.
- **025 Linker overgang naar deur:** Gesloten deurbeeld, echte naad, scharnier/draaipunt en paneelspeling. De deurenfoto toont geopende deuren; gesloten naad, flushness en scharnierpositie zijn niet zichtbaar.
- **026 Rechter overgang naar deur:** Gesloten rechterzijfoto, echte naad, scharnier/draaipunt en paneelspeling. Geen originele rechterzijfoto; open deurbeeld en feature-traces bewijzen geen gesloten paneelnaad.

## Feature-ID ambiguities
- A feature ID is not a production part ID. The 21 selected IDs cover 150 visible instances, not 150 physical parts.
- FASCIA-L/R appears on rear-facing frames 06–11. These instances are rear bumper/quarter traces and are not mapped to front bumper parts.
- SHOULDER-L/R spans long side-body traces; front and rear portions are not separable from every angle.
- ARCH-F-L/R combines the visible arch opening/lip line; the lip is not separately measured.
- LIGHT-F does not split the two headlamp recesses, emitter modules, and central light strip into separate traces.
- INTAKE traces the dark opening zone; no duct interior or depth is visible.

## Website
The connected browser tab did not expose the V3 section and an unauthenticated open did not return the page. Canonical V3 GitHub sources were used; live website content remains unverified by this department.
