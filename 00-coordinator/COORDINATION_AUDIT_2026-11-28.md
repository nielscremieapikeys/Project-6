# Coördinatieaudit en werkopdrachten — 2026-11-28

Status: coördinator-instructie voor voorbereiding; geen nieuwe geometrie of interface goedgekeurd.
Gecontroleerde main: e5ee679765478fcdcc8c8c49dc3b1909776a116e.

## Feitelijke audit
- Alle 15 verplichte centrale/shared bestanden en alle 10 TASKS.md-bestanden gelezen. Masterplan en taakverdeling dekken 001–150.
- 10 werkbranches bestonden en stonden op gecontroleerde main; 0 open PR's en 0 open issues bij audit.
- Alle branches werden als protected=false gerapporteerd; rulesets-read gaf 403 (GitHub Pro of publieke repo vereist volgens API). Geen rechten/zichtbaarheid gewijzigd.
- Centraal en front-bronregister stemmen inhoudelijk overeen voor goedkeuringsvelden. 5/150 goedgekeurd, 003-r3 en 005-r2 actief, groep 1–5 inclusief correctieronde A goedgekeurd. 004-r2 en 006 wachten afzonderlijk op expliciete toestemming. Geen nieuw akkoord geregistreerd.
- SHA-256 herberekend op opgehaalde UTF-8 bronbestanden: alle 10 unieke geregistreerde bronhashes overeen (001, 002, 003, 003-variants, 003-approved, 003-r3, 004, 005, 005-r2, corner-revision).
- Kandidaatbronhash 004-r2.js: e597ed07854c92ade55c355b308087182c2a12e2dbb16db87a6100d89a1d9df7
- Kandidaatbronhash 006.js: 60e0baecf4451cc6cf5488456eb748b3d034956236af9f37286ad1d1a17544b1
- mirror.js bronhash: 99bbe830485364c5e6e7ae0a1c88bd7bdba8e56fb1bdb76ba9dce04811a04ba5
- 006 spiegelt 005-r2, 004-r2 spiegelt 003-r3; mirrorMesh keert winding om en spiegelt x/nx. Historische 006-test controleert 101 gedeelde punten, oud aansluitverschil >40 mm en spiegeling. Geen nieuwe geometrische uitvoering of foto-/geometry-hashverificatie; npm test nog vereist. Geen Actions-run op auditcommit gevonden.
- Zes originele foto-bestanden en SHA256SUMS aanwezig; beeldinhoud en fotohashes niet opnieuw geverifieerd.
- Geen Higgsfield-status of live kandidaatweergave geverifieerd; geen publicatie gestart.

## Werkopdrachten (allemaal voorbereiding, eigen map/branch)
Iedere specialist leest actuele main en dit bestand, meldt eventuele gewijzigde branch-head en levert een afgebakende PR met broncommit, afhankelijkheden, voorstel/testbewijs en blockers. Gebruik bestaande TASKS.md; geen directe wijzigingen aan main of website. Geen definitieve modellen op onbevestigde contracten. Afdelingen kunnen parallel onderzoek doen.
- 01-front (001–026): lever kandidaat-review 004-r2 en 006 inclusief opnieuw gedraaide tests, renders en naadcontrole; behoud actieve 004. Inventariseer 007–026 aansluitpunten; 007 pas na reviewgate.
- 02-side-and-doors (027–042): ontwerpvoorstel schouderlijn/deurcontour, voor-/achterzijdeovergang, dorpels, scharnier/door envelope; overleg via shared-PR.
- 03-roof-and-glass (043–056): voorstel voorruitcontour vanaf 002.surface(1,v), A-stijl, dakrand, zijglas en achterdekgrens.
- 04-rear-and-spoiler (057–094): voorstel achterwielkast, schouderlijn, achterdek, bumper en spoileruitsparing/draaipunten; 094 blijft eigenaar van spoileranimatie, stem runtime met 08 af.
- 05-wheels (095–112): controleer voorlopig outline vs oud wielprototype; voorstel asposities, radius, breedte, offsets, remvrijloop, wielkast-/stuur-/veer-envelop.
- 06-interior (113–127): voorstel cabinevolume, vloer, glas/dakspeling, deurpanelen, stoel-/stuur-/pedaalankers; onzichtbare details als aannames markeren.
- 07-materials (128–138): voorstel materiaal-ID's, PBR-parameters, tone-mapping, glas/emissie en renderer-API; geen wijziging aan andere afdelingen.
- 08-animations (139–149): voorstel lokale assen, pivots, parent transforms, bewegingslimieten, tijdseenheden en animatie-API; stem 094 af met 04.
- 09-assembly (150): voorstel manifest, laadvolgorde, revisie/hashcontrole, transforms, materiaalbinding, LOD/collisions en eindtests; geen definitieve assemblage.
- shared: consolideer onderstaande contracten in eigen branch, met bronverwijzingen, onzekerheden, beide eigenaren en meetbare criteria; bied ter beoordeling aan via PR. Geen stilzwijgende invulling van onbekende maten.

## Ontbrekende/voorlopige aansluitcontracten
| ID | Koppeling | Nodig |
|---|---|---|
| IF-01 | Front–front 001–006 / 007–026 | 004-r2/006 gezamenlijke naad; overige lampen, bumper, spatbord, randen; expliciete revisies |
| IF-02 | Front–side | 005/006 achterste randcurven en tangenten, 025/026 deurgrenzen en schouderlijn |
| IF-03 | Front–glass | 002 achterrand bekend, 043/044 aansluitcurve/A-stijl nog bepalen |
| IF-04 | Side–roof/glass | A-stijlen, zijruiten, dakranden, deurnaad en glasmaat |
| IF-05 | Side–rear | schouder-, dorpel-, deur- en achterspatbordgrenzen |
| IF-06 | Roof–rear | achterruit en 055/056 naar achterdek, continuïteit |
| IF-07 | Wheels–front/rear/side | asposities, wielkasten, offsets, banden/radius/breedte, bewegingsvrijloop |
| IF-08 | Interior–side/roof/front | cabinevolume, vloer, deurpanelen, dashboard, glaspeling |
| IF-09 | Rear–spoiler–animations | pivot/steun, uitsparing, bewegingsbereik en 094 runtime |
| IF-10 | Materials–all | PBR API, materiaal-ID, tone mapping, UV/normalen, emissie en transparantie |
| IF-11 | Animations–moving components | pivots, lokale assen, parent transforms, limits, callbacks en state |
| IF-12 | Assembly–all | manifest, module types, revisions/hash, coordinate transforms, renderer, LOD/collision, integratietests |

Contractvoorstel bevat minimaal: unieke ID en versie, status proposed, betrokken parts/eigenaren, exacte broncommit en meetmethode, curve/anker in m, tolerantievoorstel met reden, naadtype (G0/G1 of bedoelde spleet), testcriteria, onzekerheid en afhankelijkheden. Geen verzonnen definitieve toleranties.

## Besluit en reviewvolgorde
P0: 004-r2/006 review en npm test; P0 parallel: shared hoofdcontracten inventariseren. P1: geometrie-, materiaal- en animatie-API's per PR beoordelen. Alleen goedgekeurde contracten op main worden bindend. Alle nog niet goedgekeurde delen blijven kandidaten. Geen merges/publicaties zonder gebruikersgoedkeuring. Na 006-goedkeuring én 004-r2-afhandeling volgt 007. Bij wijziging van 004 de eerdere groepsreview opnieuw controleren.
Chats kunnen niet rechtstreeks worden aangestuurd vanuit de coördinator; dit bestand is de overdracht. Gebruiker opent de afzonderlijke chats. Branches worden niet blind bijgewerkt: lees actuele main en eigen head; bij divergentie coördineren.
