# Technische audit shared — 2026-11-28
Status: voorstel, geen goedkeuring. Bron e5ee679765478fcdcc8c8c49dc3b1909776a116e; main tijdens analyse aangevuld met coördinatieaudit 364fc55373bb2744d32304fd6d30745fcb689fb6 (alleen coördinatordocument). Eigen branch bij start en laatste controle e5ee679765478fcdcc8c8c49dc3b1909776a116e. Geen wijziging buiten shared/.

## 1. Bronbasis en bestaande aansluitingen
Verplichte AGENTS, CONCURRENCY, MASTERPLAN, APPROVALS, shared AI_INSTRUCTIONS/TASKS/PROGRESS en COORDINATES/DIMENSIONS/INTERFACES/MODELING_STANDARDS gelezen. Ook frontbronnen 001–006 inclusief revisies, corner-revision, mirror, group, bronregister, test 006 en materiaalshader ingezien. Centrale register heeft 5 goedgekeurde IDs; actieve entries 003-r3 en 005-r2, 004 blijft r1. 004-r2 en 006 wachten review. Statusveld in modules zelf kan verouderd zijn; centraal register is leidend.
- 001–002: x-line op y=.488 z=-2.190. 002–003: herschaling .06+.94*t; verlengde deel volgt 001-eindprofiel, inclusief knik op u=.06/9. 002–004: actieve r1 direct; kandidaat r2 gebruikt herschaling.
- 003-r3–005-r2: G0 exact door functieaanroep; G1 niet overal. Bij 1001 samples van gereproduceerde formules loopt normaalhoek van ca. 0 tot 30.88 graden. Voorbeelden u=.2: 10.11°, .5: 20.00°, 1: 30.88°. Dit kan bedoelde vouw zijn; niet automatisch gladstrijken.
- 004-r2–006: identieke gespiegelde curve, beide pending. Oude 004–006 bij t=0: delta y=.028, z=.085, afstand .089493 m. Niet combineren als goedgekeurde set.
- Achterrand 005-r2 = surface(1,v), punten v=0,.38,1: [-.99,.742,-1.6],[-.997,.724,-1.628],[-.997,.19,-2]. Spiegel 006 alleen kandidaat. Achterrand 002: [-.58+1.16*v,.657,-1.48]. Dit is motorkapdatum, geen bewezen voorruit- of deurnaad.
- Beide huiden hebben 4 mm directionele extrusie, verschillende richtingen; geen garantie op naadloze volumetrische aansluiting. Check shell overlap.
- Bronhashes: coördinatieaudit meldt overeenstemming van 10 bronhashes; hier niet opnieuw gehasht. Geen live renderer of oorspronkelijke npm-suite uitgevoerd. Numerieke reconstructie 1001 samples: 002–003 max 4.44e-16 m, 002–004 max 0, 003–005 max 0. Nieuwe testbestand controleert echte modules zodra lokaal uitvoerbaar; nog niet uitgevoerd.

## 2. Foto's en onzekerheden
Zes originele WebP's opgehaald en visueel bekeken; originele bytes niet aangepast. Index meldt afmetingen hieronder. Git blob SHA's traceerbaar; SHA256SUMS aanwezig, niet zelfstandig geverifieerd. Oorspronkelijk aangeleverd is niet hetzelfde als geverifieerde fabrieksfoto.
| Bestandsnaam | px (index) | Observatie | Onzekerheid |
|---|---|---|---|
| 01-side.webp | 342×130 | lage wig, grote wielen, schouder, donkere dorpel | perspectief, asmiddens, exacte z en profiel |
| 02-rear-quarter.webp | 342×123 | brede rode strip, donkere bumper, achterspatbord | diepte, cameraperspectief, ronde openingen |
| 03-doors-open.webp | 658×465 | deuren omhoog, donkere cockpit, witte frontstrip | scharnieras, draaihoek, glas, interieur |
| roadster-front-photo.webp | 275×169 | driehoekige lichtzones, centrale motorkap, donkere fascia | aperture contour en diepte, stripbreedte |
| 05-top.webp | 288×127 | donker taps glasvlak en hoekige buitenrand | camera niet gekalibreerd, lengte/breedteverhouding |
| 06-rear.webp | 179×159 | centrale nummerplaat, rode strip, vier ronde openingen | achteraanzicht verhoogd, spoileruitsparing, materiaal |
Voorzijde met open deuren is geen orthografisch front. Geen betrouwbare schaal uit pixels zonder camera/landmarks. De baseline front-reference noemt 335×597 en andere pixelcoördinaten, niet gelijk aan het 275×169 origineel; bronherkomst van studie eerst bevestigen. Study roof 1.15 vs outline 1.172 = 22 mm verschil; studie hood front half .68 en rear half .50 vs actuele bron .62/.58 = 60/80 mm verschillen; niet stilzwijgend vervangen. Alle zes bronnen bewaren. Geen gegenereerde beelden als meetwaarheid.

## 3. Maatvoering
Frame 4.5 × 2 m, wheelbase 2.889 m; oorsprong midden op grond, -X links en -Z voor (modelconventie). Let op: +X naar rechts volgens model, geen alternatieve conventie introduceren. Provisional outline front/rear z -1.411/+1.478; oud -1.41/+1.41 = 2.82 m, 69 mm tekort. Radii outline .359/.386 vs oud .3462/.3582: 12.8/27.8 mm verschil. Shader grondschaduw gebruikt x=.84, z=±1.41 als visuele benadering, niet wielanker. Voorlopige tire-envelope IF-07 is exact afgeleid van outline, maar geen goedgekeurde fysieke maat of wheel arch. Rear outside x=.960 en front .9425; verschil tot werkbreedte x=1 is 40/57.5 mm, geen vrijloopgarantie. Geen verandering aan COORDINATES/DIMENSIONS.

## 4. Prioriteiten en ontbrekende contracten
P0: IF-01 reviewgate + 007 aperture/strip study; IF-02 front-side echte curves; IF-03 hood datum; IF-07 voorlopige wiel-envelop. P1: IF-04/05/06 glas/zij/achter, IF-08 cabine, IF-09 spoiler, IF-10 materialen, IF-11 animatie, IF-12 montage. Alle 12 in INTERFACE_PROPOSALS_R1.json, met owners, part-ranges, criteria, onzekerheid. Null = blokkade.
Eerste deel per afdeling: 01-front 007 uitsluitend na gate en aperture; 02-side 027 schouderlijn (IF-02/05); 03-roof 043 contour vanaf hood datum (IF-03/04); 04-rear 057 shoulder (IF-05/06/07); 05-wheels 095 velgrand (IF-07, rim diameter onbekend); 06-interior 113 floor (IF-08, cabine onbekend); 07-materials 128 silver (IF-10); 08-animations 139 front roll (IF-07/11); 09-assembly 150 manifest (IF-12). Studies kunnen parallel, geen definitieve lock met onbekende contracten.
Geen exacte curves, dikte, naad of beweging voor onzichtbare/ongeconstrueerde delen verzonnen. Nieuwe toleranties uitsluitend voorstellen voor digitale geometrie, niet maatnauwkeurigheid. Front 004/006 review en npm test zijn P0; daarna 007. Bij 004 wijziging groep 1–5 herbeoordelen.
