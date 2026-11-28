# Werkvrijgave R1 — 2026-11-28

Geldt voor alle werkchats. PR #1 gemerged op 779a786c1402e05c016a8151e06187a2abf2cb6c als voorstel/documentatie. Deze vrijgave geeft technische toestemming voor afgebakende kandidaten, prototypes en tests, NIET voor definitieve modelgoedkeuring of activering van onbekende maten. Centrale APPROVALS.json blijft ongewijzigd. Alle negen specialisten en shared mogen schrijven in eigen map en branch binnen onderstaande scope, ook wanneer een latere main-only wijziging slechts coördinatordocumentatie betreft (CONCURRENCY R2). Geen automatische publicatie.

## Contractbesluiten
- IF-01: analytische front-randrelaties technisch geaccepteerd als brongegevens; 004-r2/006 analytisch exact, maar beide pending; 004-r1 blijft actief. G0 rekenresidu <=1e-9 m, 1001 samples inclusief knikpunten als werkcriterium. 0.25 mm meshcriterium voorlopig voor bedoelde G0-joins, niet fysieke voeg of fotonauwkeurigheid. Geen G1-eis bij bedoelde vouw. Lampcontour en shell-interferentie open.
- IF-02: bestaande achterrandcurves 003/005 en rechter pendant als datums geaccepteerd; geen directe deurverbinding aangenomen. Proposeer 017/025→027 en 018/026→028.
- IF-03: motorkapdatum B(t)=[-.58+1.16*t,.657,-1.48] technisch bevestigd. Directe glasverbinding niet bevestigd. 043 mag A/B contourstudies maken (direct versus cowl), met expliciete aannames; geen definitieve glasvorm.
- IF-04: gesloten deur/glas en swept-envelope methodiek geaccepteerd; curves, splitsing, scharnier en vrije ruimte open.
- IF-05: gedeelde schouder/dorpelcurves en G0/G1/knik afzonderlijk documenteren; metrische grenzen open.
- IF-06: gedeelde glas/achterdekgrens methodiek; geometrische grenzen open.
- IF-07: outline asposities/radii/breedte/spoor als PROVISIONELE werkmaten voor statische prototypes: Z -1.411/+1.478, r .359/.386, w .255/.290, absX .815, Y=r op vlakke grond. Oud prototype afgewezen als definitieve bron (2.820 m wielbasis). Statische envelop uit Shared R1 technisch correct; geen garantie op dynamische vrijloop. Velgrand OD .590 m uitsluitend ontwerpvariant, niet gemeten/definitief. Hub, bead-seat, offset, camber, wielkast en stuur/veerbereik open.
- IF-08: cabine-envelop methodiek geaccepteerd; onzichtbare details mogen als ontwerpvarianten worden onderzocht, geen claim van foto-exactheid. Werk geen definitieve vloer, rails of dashboardankers uit vóór grensvoorstel.
- IF-09: 04 bezit 094 spoileranimatie; 08 bezit algemene runtimeafspraken, geen dubbele animatie. Mechanische pivots/ranges open.
- IF-10: legacy 7-float buffer/tone behouden; opt-in semantische materiaaladapter met lineaire PBR-waarden, geen impliciete shadervervanging. 128 parameters uit #9 zijn testvariant, geen gemeten lak. Vergelijk T=.82/1, behoud niet-lak en tonemap, test WebGL indien beschikbaar. Glas blend/transmission nog open.
- IF-11: m/s/rad, lokale +X spin-as beide wielen, vooruit -Z met negatieve spin; deltaAngle=-signedDistanceM/rollingRadiusM, radius>0 en finite input; stuur/veer afzonderlijke parents, remklauw geen spin. Rigid pivottransform p'=R(p-pivot)+pivot+translation, normals Rn; geen dubbele offsets. Voor 139 prototype goedgekeurd; definitieve hub/pivots/sweep open. 094 volgt dezelfde eenheden, 04 eigenaar.
- IF-12: manifest/validator voor 150 IDs, expliciete actieve revisie/bron- en geometriehashes, afhankelijkheden, materiaal/animatiebinding, voertuigruimte zonder rescaling, kandidaten gescheiden, fail closed. Technisch akkoord voor validator-prototype; definitieve assemblage, renderer/LOD/collision budget open.

## Concrete opdrachten (één afgebakende voorbereiding of kandidaat-PR per afdeling)
| Afdeling / issue | Uitvoerbare opdracht | Afhankelijkheid voor definitieve lock |
|---|---|---|
| 01-front #3 | Reviewpakket 004-r2/006: bestaande bron gebruiken, onafhankelijke tests/geometry-hashes, front/top/zij/perspectief en gezamenlijke 001–006 vergelijking; 007 aperture-studie toegestaan zonder actieve geometrie te veranderen | expliciete gebruikersreview 004-r2 en 006, groepsreview 001–005; definitieve lampcontour |
| 02-side-and-doors #2 | 027 kandidaat-curvevarianten met bronankers en aannames, voorstel overgang 025/027/057 en glasgrens; numerieke G0/G1-test op mock curves; geen final lock | IF-02/04/05 en dynamische vrijloop |
| 03-roof-and-glass #8 | 043 twee contourstudies A/B vanaf geaccepteerde motorkapdatum; zij/top/front projecties, expliciete A-stijlankers als voorstel | cowl/direct-keuze, IF-04/06/08 |
| 04-rear-and-spoiler #4 | 057 kandidaat-schoudercurve met 02/03 aansluiting en voorlopige achterwielenvelop; mock naadtests, render indien mogelijk | IF-05/06/07 finale grenzen |
| 05-wheels #6 | 095 zelfstandige parametrische velgrand-kandidaat met .590 m OD als testvariant en instelbare profielwaarden; 256 segmenten als startpunt, mesh- en enveloptests; geen 096/097 definitief vastleggen | bead-seat, offset, velgbreedte, rem-/wielkastvrijloop |
| 06-interior #5 | 113 cabine-envelop/ vloer-ontwerpvarianten met expliciete onzichtbare aannames en doorsnede; mock overlaptests, geen definitieve vloer | IF-08 grenzen, stoelrails, deuren/wielen |
| 07-materials #9 | 128 opt-in materiaaldescriptor/adapter-prototype met voorgestelde waarden en regressietests voor .82/1 en legacy niet-lak; shaderbron intact | visuele vergelijking, rendererbinding en materiaalgoedkeuring |
| 08-animations #10 | 139 onafhankelijke pure JS spincontroller + unit tests voor voor/achteruit, fps, nul/reset, ongeldige inputs en caliper-separatie; mock pivots op IF-07, geen bronmeshmutatie | definitieve 111 hub/mesh/pivot en dynamische clearance |
| 09-assembly #7 | 150 manifest/validator-prototype met 150 slots, 5 actieve, 2 kandidaten (004-r2/006), overige missing; tests op duplicate/missing/hash/approved gate; geen volledige assemblage | alle goedgekeurde assets en runtimecontracten |
| shared PR #1 | R2 contractvoorstellen met gepaarde curves/ankers en eigenaren voor IF-02/04/05/06/07/08; verwerk bovenstaande besluiten zonder voorlopige waarden als finale feiten te registreren | eigenaarsovereenstemming, gebruikersgoedkeuring voor finale contracten |

Ieder issue blijft open tot inhoudelijke deliverable en resterende blockers afgehandeld. Branchsync is geen reden voor een gesloten technisch issue. P0 visuele kandidaat-review blijft vereist. Geen nieuwe goedkeuring impliciet uit deze werkvrijgave.
