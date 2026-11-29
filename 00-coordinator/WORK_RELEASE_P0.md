# Nieuwe reconstructie — Fase P0 (referenties eerst)

Alle eerdere geometrie, gebruikersgoedkeuringen, actieve locks, varianten en technische releases zijn voor deze nieuwe reconstructie vervallen. De vorige versie blijft alleen historisch beschikbaar via archive/pre-rebuild-2026-11-29 en de oude branches. Gebruik geen oude modelcode als startpunt. 0/150 ontwikkeld, 0/150 goedgekeurd, 0/150 actief.

Lees AGENTS.md, 00-coordinator/RESET_REBUILD.md, 00-coordinator/WORK_RELEASE_P0.md, shared/references/ATLAS.json, shared/references/annotated/*.svg en alle relevante originele foto's. De zes oorspronkelijke foto’s zijn leidend. De 113 handgetraceerde lijnen zijn voorlopige pixelobservaties, geen absolute 3D-maten. Verbeter en verifieer ze tegen de originele beelden, leg eventuele afwijkingen vast. De oude 360-masterprompt is aanvullende visuele intentie, geen override. De 16 gegenereerde afbeeldingen ontbreken nog.

Werk uitsluitend op rebuild/<afdeling> in eigen map. Maak eerst een brongebonden evidence matrix voor elk toegewezen onderdeel: foto/annotatie-ID, pixelanker(s), zichtbaar/onzichtbaar, vergelijking met andere beelden, verhoudingen, confidence, projectie-aannames, ontbrekende gegevens, gewenste vorm en aansluitingen. Lever eigen geannoteerde overlays/JSON, reproduceerbare pixel- en bronhashcontroles en een rapport; geen 3D-geometrie vóór expliciete volgende werkvrijgave. Open nieuwe PR naar main; nooit oude PR heropenen/mergen. Geen eigen variantkeuze of definitieve afmetingen. Alleen coördinator beheert main en website.

## Taken per afdeling
- 01-front: Front: front/doors/top/side. Traceer neusbreedte, motorkap, diagonale vlakken, LED-strip, frontzone, splitter en voorste wielkast. Meet dezelfde ankers in meerdere foto's. Geen 001-geometrie.
- 02-side-and-doors: Side: side/quarter/top/doors. Traceer schouderlijn, deurhuid, dorpel, paneelgrenzen en A-stijl-overgang; onzekerheid bij verborgen deurnaden/grepen.
- 03-roof-and-glass: Roof: side/top/front/rear/doors. Traceer voorruit, lage daklijn, zijruit, taps toelopende achterruit en A-stijlen. Deuren-open beeld is geen gesloten cockpit.
- 04-rear-and-spoiler: Rear: rear/quarter/top/side. Traceer brede schouders, achterspatbord, LED-strip, kentekenplaat, diffuser en vier ronde openingen; geen onbewezen technische functie.
- 05-wheels: Wheels: side/quarter. Traceer wielcentra, buitenband, velgrand, spaken en zichtbare wielkasten. Beeldellipsen/perspectief scheiden van fysieke cirkels; geen definitieve band/naaf/offset.
- 06-interior: Interior: doors. Inventariseer alleen zichtbare cockpitdetails; niet-zichtbaar blijft onbekend. Geen stoel-, dashboard- of cabinegeometrie gokken.
- 07-materials: Materials: alle zes foto's. Leg zichtbare kleurzones, glastint, bandrubber, lichtstrip en reflecties vast. Geen PBR-waarden uit ongekalibreerde pixels afleiden.
- 08-animations: Animations: doors/side/quarter. Analyseer zichtbare deurpose, wieloriëntatie en mogelijke bewegingsassen als hypotheses. Geen scharnier, mechanische hoek of animatiemodel ontwerpen.
- 09-assembly: Assembly: alle zes. Maak cross-view ankerregister en 150-ID evidence matrix met bron-ID, zichtbaarheid, onzekerheid en ontbrekende interfaces. Geen productieassemblage.
- shared: Shared: alle zes. Harmoniseer beeldcoördinaten, source hashes, pixelankers, verhoudingstabellen, cameraprojectie en ontbrekende maatvoering. Geen nieuwe bindende 3D-datums zonder coördinator en gebruikersreview.
