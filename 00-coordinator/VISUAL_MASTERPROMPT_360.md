# PROJECT-6 | MASTERPROMPT 360° VEHICLE RECONSTRUCTION

## 1. Algemene opdracht

Reconstrueer de exacte zilvergrijze, futuristische Tesla Roadster-conceptauto van Project-6 op basis van de vijf oorspronkelijke referentiebeelden en de zestien gegenereerde 360°-frames.

Maak geen willekeurige sportwagen en gebruik niet het bestaande rode Tesla Roadster-model uit 2017. De oorspronkelijke referentiebeelden hebben altijd voorrang op automatisch gegenereerde tussenframes.

Behandel alle zestien frames als verschillende camerastandpunten rondom één identieke driedimensionale auto. De geometrie, proporties, materialen en constructie mogen niet veranderen tussen de frames.

Het eindresultaat moet eruitzien als een hoogwaardige, fotorealistische automotive CAD-reconstructie met nauwkeurig ontwikkelde oppervlakken, gecontroleerde krommingen en gedetailleerde carrosseriepanelen.

## 2. Algemene afmetingen

Gebruik millimeters voor de onderstaande maatvoering en meters voor het uiteindelijke 3D-coördinatenstelsel.

| Eigenschap | Afmeting | Status |
|---|---:|---|
| Totale lengte | 4.500 mm | Projectwerkmaat |
| Totale breedte | 2.000 mm | Projectwerkmaat |
| Totale hoogte | 1.172 mm | Voorlopig |
| Wielbasis | 2.889 mm | Projectwerkmaat |
| Spoorbreedte | 1.630 mm | Voorlopig |
| Voorwieldiameter | 718 mm | Voorlopig |
| Achterwieldiameter | 772 mm | Voorlopig |
| Voorbandbreedte | 255 mm | Voorlopig |
| Achterbandbreedte | 290 mm | Voorlopig |
| Voorste overhang | 839 mm | Afgeleid |
| Achterste overhang | 772 mm | Afgeleid |
| Bodemvrijheid | Circa 105 mm | Ontwerpstartwaarde |

Verhoudingen:

- Lengte/breedte: 2,25.
- Lengte/hoogte: 3,84.
- Breedte/hoogte: 1,71.
- Wielbasis: 64,2% van de totale lengte.
- Hoogte: 26,0% van de totale lengte.
- Voorwieldiameter: 61,3% van de voertuighoogte.
- Achterwieldiameter: 65,9% van de voertuighoogte.
- De achterwielen zijn ongeveer 7,5% groter dan de voorwielen.

## 3. Coördinatenstelsel

Gebruik het bestaande coördinatenstelsel van Project-6:

- X = breedte.
- Y = hoogte.
- Z = lengte.
- Negatieve X = linkerzijde.
- Positieve X = rechterzijde.
- Negatieve Z = voorkant.
- Positieve Z = achterkant.
- Oorsprong = voertuigmiddelpunt op grondniveau.

| Referentiepunt | X (mm) | Y (mm) | Z (mm) |
|---|---:|---:|---:|
| Uiterste voorkant | 0 | Variabel | -2250 |
| Uiterste achterkant | 0 | Variabel | 2250 |
| Linkervoorwielcentrum | -815 | 359 | -1411 |
| Rechtervoorwielcentrum | 815 | 359 | -1411 |
| Linkerachterwielcentrum | -815 | 386 | 1478 |
| Rechterachterwielcentrum | 815 | 386 | 1478 |
| Hoogste dakpunt | 0 | 1172 | Nog te bepalen |
| Uiterste linkerzijde | -1000 | Variabel | Variabel |
| Uiterste rechterzijde | 1000 | Variabel | Variabel |

De wielposities en hoogte zijn voorlopige werkwaarden. Verander goedgekeurde aansluitpunten niet zonder technische validatie.

## 4. Algemene carrosseriegeometrie

### 4.1 Hoofdvorm

De auto heeft een extreem lage, brede en langgerekte carrosserie met een futuristisch wigvormig silhouet.

De voorzijde is laag en scherp. De neus loopt geleidelijk omhoog richting de voorste wielkasten en de onderkant van de voorruit.

De achterzijde is hoger, breder ogend en abrupt afgesneden. De bovenkant van de carrosserie loopt vanuit de achterste wielkasten naar een relatief rechte, horizontale achterrand.

Combineer vloeiende driedimensionale krommingen met scherpe, doelbewust geplaatste karakterlijnen.

Vermijd een volledig afgeronde carrosserie, maar vermijd eveneens een eenvoudige low-poly-constructie.

De carrosserie bestaat visueel uit meerdere grote oppervlakken:

1. Een centraal motorkapoppervlak.
2. Twee verhoogde voorste spatbordoppervlakken.
3. Twee aflopende buitenste neusoppervlakken.
4. Twee langgerekte zijpanelen.
5. Twee brede achterste schouderoppervlakken.
6. Een doorlopende donkere glazen cockpit.
7. Een vrijwel verticale achterste afsluiting.
8. Een zwarte aerodynamische onderzijde.

### 4.2 Motorkap

De motorkap heeft een brede, geometrisch gedefinieerde centrale zone.

De voorste rand is laag, scherp en bijna horizontaal. De motorkap stijgt naar achteren richting de voorruit.

In het midden is het oppervlak relatief vlak, maar niet mathematisch plat. Gebruik een subtiele convexe kromming in de breedterichting.

Links en rechts bevinden zich diagonale overgangsvlakken die de centrale motorkap verbinden met de verhoogde wielkasten.

Deze overgangsvlakken vormen langgerekte driehoekige en trapeziumvormige oppervlakken.

Gebruik het eerder vastgelegde aansluitdatum van de motorkap:

- X = ±580 mm.
- Y = 657 mm.
- Z = -1480 mm.
- Breedte tussen de aansluitpunten = 1160 mm.

Dit is niet automatisch de definitieve onderrand van de voorruit.

### 4.3 Voorbumper

De voorbumper bestaat uit een zilvergrijze bovenstructuur en een zwarte onderstructuur.

De centrale zwarte zone is breed en heeft de vorm van een horizontaal trapezium.

De zijkanten bevatten scherp aflopende vlakken die aansluiten op de voorste wielkasten.

De onderste splitter is dun, breed en bijna horizontaal. De buitenste uiteinden volgen de hoekige buitencontour van de neus.

De voorzijde mag geen conventionele radiatorgrille bevatten.

### 4.4 Voorverlichting

Een dunne, doorlopende witte LED-lichtstrip vormt de belangrijkste visuele grens tussen de motorkap en de zwarte voorbumper.

De strip moet:

- Horizontaal georiënteerd zijn.
- Vrijwel ononderbroken doorlopen.
- Nauw aansluiten op het carrosserieoppervlak.
- Een subtiele kromming in bovenaanzicht volgen.
- Zeer dun ogen tegenover de hoogte van de bumper.
- Geen afzonderlijke ronde koplampen bevatten.

### 4.5 Wielkasten

De voorste wielkasten volgen een vrijwel cirkelvormige boog rondom de voorbanden.

De carrosserie boven de voorwielen vormt een duidelijke, vloeiende uitstulping.

De achterste wielkasten zijn groter en visueel krachtiger. Ze vormen samen met de achterste schouders een brede, gespierde carrosserie.

De wielkasten mogen geen losse cilinders, eenvoudige polygonale gaten of rechthoekige uitsparingen lijken.

Gebruik nauwkeurig gemodelleerde binnenranden en natuurlijke overgangskrommingen.

### 4.6 Zijpanelen en deuren

De zijkant bestaat uit grote, langgerekte geometrische oppervlakken.

De bovenste schouderlijn loopt vanaf het voorste spatbord geleidelijk omhoog richting het achterste spatbord.

Het centrale deurpaneel is breed en relatief glad. Het bestaat uit een licht convex buitenoppervlak met subtiele veranderingen in kromming.

De onderste deurcontour loopt schuin omhoog naar achteren.

Onder de deuren bevindt zich een doorlopende zwarte dorpelstructuur. Deze vormt een donkere, visueel verzonken zone tussen de voorste en achterste wielkasten.

De deuren moeten geïntegreerd zijn in de carrosserie, met dunne, nauwkeurige paneelnaden.

Gebruik geen uitstekende traditionele deurhendels tenzij die aantoonbaar aanwezig zijn in de originele referentie.

### 4.7 Dak en cockpit

De cockpit bestaat uit één langgerekte, aerodynamische glazen hoofdvorm.

De voorruit is sterk achteroverhellend en gaat vloeiend over in het lage dak.

De daklijn bereikt haar hoogste punt in het voorste tot middelste gedeelte van de cockpit en loopt daarna geleidelijk af richting de achterkant.

Het bovenaanzicht van de glazen cockpit is breed aan de voorzijde en wordt smaller richting de achterzijde.

Het glas heeft een donkere, licht bronskleurige tint.

De cockpit mag geen hoge, bolvormige koepel worden. De totale dakhoogte moet de lage sportwagenproporties behouden.

### 4.8 Achterste carrosserieschouders

De achterste schouders behoren tot de belangrijkste vormelementen van de auto.

Ze beginnen achter de deuren en lopen omhoog over de achterwielen.

Van bovenaf gezien vormen ze brede zilvergrijze gebieden links en rechts van de versmallende glazen cockpit.

De binnenste randen lopen schuin naar achteren en creëren langgerekte driehoekige overgangsvlakken naast de achterruit.

Gebruik gecontroleerde convexe krommingen aan de buitenzijde en scherpere karakterlijnen richting de achterste afsluiting.

### 4.9 Achterzijde

De achterzijde is breed, geometrisch en relatief verticaal afgesneden.

De bovenste zilvergrijze zone bevat een zwarte, horizontale uitsparing met daarin een doorlopende rode LED-lichtstrip.

Onder deze lichtstrip bevindt zich een zilvergrijze centrale zone met een rechthoekige kentekenplaathouder.

Links en rechts vormen diagonale carrosserieoppervlakken een overgang naar de zwarte onderste bumper.

De onderzijde bevat een brede zwarte diffuser met meerdere verticale aerodynamische vinnen.

In het centrale zwarte gedeelte bevinden zich vier gelijkmatig verdeelde ronde, metaalomrande openingen. Modelleer deze overeenkomstig de referentie, zonder een onbevestigde technische functie toe te kennen.

### 4.10 Wielen

Gebruik vier grote zwarte en donkergrijze aerodynamische velgen.

De velgen bevatten brede, geometrische spaken die vanuit een kleine centrale naaf naar de buitenring lopen.

De oppervlakken tussen de spaken hebben een metallic grijze afwerking.

De banden zijn breed, laagprofiel en sportief.

Behoud dezelfde velgconstructie, positie, bandbreedte en diameter in alle zestien frames.

## 5. Voorlopige contourverhoudingen

Gebruik onderstaande percentages als hulpmiddel bij het uitwerken van de carrosserie. Het betreft voorgestelde reconstructiebereiken, geen nauwkeurig gemeten fabrieksgegevens.

Meet de lengte vanaf de uiterste voorzijde.

| Contourreferentie | Positie over lengte |
|---|---:|
| Neus | 0% |
| Vooras | 18,6% |
| Begin voorruit/cockpit | Circa 17–22% |
| Hoogste dakzone | Circa 45–55% |
| Einde hoofddeurzone | Circa 65–72% |
| Achteras | 82,8% |
| Einde achterruit | Circa 87–93% |
| Achterste afsluiting | 100% |

| Hoogtereferentie | Positie boven grond |
|---|---:|
| Onderste splitter | Circa 90–140 mm |
| Onderste dorpel | Circa 100–200 mm |
| Voorste neusvlak | Circa 400–500 mm |
| Motorkapachterrand | 657 mm |
| Bovenkant voorwielkast | Circa 740–810 mm |
| Achterste schouderzone | Circa 800–950 mm |
| Hoogste dakpunt | 1172 mm |

Valideer deze bereiken tegen de originele referentiebeelden voordat ze definitief worden toegepast.

## 6. Cameraconfiguratie voor alle frames

Maak zestien afzonderlijke afbeeldingen met telkens een nominale rotatiestap van 22,5 graden.

- Resolutie: 3840 × 2160 pixels per afbeelding.
- Beeldverhouding: 16:9.
- Brandpuntsafstand: circa 85 mm equivalent.
- Camera-afstand: constant.
- Camerahoogte: constant.
- Cameradoelpunt: voertuigmiddelpunt, circa 560 mm boven de grond.
- Kijkhoek: licht verhoogd, circa 8 graden als ontwerpinstelling.
- Achtergrond: donkere neutrale studio.
- Vloer: donkergrijs met subtiele reflecties.
- De volledige auto moet zichtbaar blijven.
- Geen veranderingen in zoom, wielstand of carrosserie.

De camera draait rond de auto. De auto zelf blijft geometrisch onveranderd.

## 7. Gedetailleerde framebeschrijvingen

### FRAME 01 | 0° | Rechtstreeks vooraanzicht

De camera staat centraal voor de auto, exact in lijn met de longitudinale middenas.

De auto is volledig symmetrisch ten opzichte van de verticale beeldas.

De totale breedte bedraagt 2000 mm en de voorlopige totale hoogte 1172 mm.

De voorzijde is daardoor ongeveer 1,71 keer zo breed als hoog.

De centrale voorste motorkapzone heeft een brede trapeziumvorm. De buitenste begrenzingen lopen diagonaal omhoog richting de voorruit.

Links en rechts liggen verhoogde, bijna driehoekige spatbordoppervlakken.

De bovenkant van de wielkasten vormt twee subtiele afgeronde uitstulpingen.

De voorruit vormt een brede trapeziumvorm met een smallere bovenrand en afgeronde bovenhoeken.

De witte LED-strip vormt een dominante horizontale lijn.

Onder de LED-strip bevindt zich de donkere bumperopening. De opening is breed, laag en geometrisch afgeschuind.

De onderste bumperhoeken lopen naar binnen richting de centrale splitter.

De voorbanden zijn beperkt zichtbaar aan de uiterste linker- en rechterzijde.

De auto moet uitzonderlijk breed en laag overkomen.

### FRAME 02 | 22,5° | Licht schuin linksvoor

De camera draait 22,5 graden richting de linkerzijde.

De neus blijft het dominante onderdeel van de afbeelding, maar de linkerflank wordt zichtbaar aan de rechterkant van het beeld.

De voorste LED-strip krijgt perspectivische verkorting zonder van vorm te veranderen.

Het linkervoorste spatbord vormt een duidelijke driedimensionale overgang tussen de neus, wielkast en motorkap.

Het voorste wiel wordt zichtbaar als een smalle verticale ellips.

De zwarte voorste bumper toont zijn diepte en zijn diagonale buitenoppervlakken.

De voorruit loopt vanuit de lage motorkap geleidelijk omhoog en achterwaarts.

De schouderlijn loopt vanaf het voorste spatbord langs de deur richting de achterste wielkast.

Het achterwiel is gedeeltelijk zichtbaar, maar blijft verder van de camera verwijderd.

Besteed bijzondere aandacht aan het scherpe kruispunt tussen motorkap, voorste spatbord en zijpaneel.

### FRAME 03 | 45° | Driekwart linksvoor

De camera toont de voorzijde en linkerzijde vanuit een evenwichtige driekwarthoek.

De totale lengte van 4500 mm en breedte van 2000 mm moeten beide duidelijk herkenbaar zijn.

De neus vormt een lage wig die breed begint en richting de zijkanten in hoekige vlakken overgaat.

De motorkap toont haar centrale convexe oppervlak en diagonale begrenzingen.

De voorste wielkast is een duidelijk driedimensionaal volume met een nauwkeurige ronde opening.

De deur vormt een groot, langgerekt zijoppervlak met minimale onderbrekingen.

Het glas vormt één lage, doorlopende cockpit. De voorruit, zijruit en dakpartij sluiten visueel op elkaar aan.

De zwarte dorpel onder de deur versterkt de lage rijhoogte.

Het achterste spatbord begint zichtbaar breder uit te lopen boven het achterwiel.

De auto mag niet ogen als een korte hatchback. De langgerekte wielbasis moet duidelijk aanwezig blijven.

### FRAME 04 | 67,5° | Overgang naar linkerzijaanzicht

De linkerzijde domineert het beeld. Van de voorkant blijft een relatief smalle zone zichtbaar.

Het langgerekte silhouet van de auto wordt duidelijk.

De neus bevindt zich laag en loopt diagonaal omhoog naar de voorste wielkast.

Vanaf de voorste wielkast loopt de carrosserie verder omhoog richting de voorruit en de lage dakpartij.

De daklijn vormt een lange, vloeiende boog met een geleidelijk aflopende achterzijde.

De deur beslaat het grootste gedeelte van de zone tussen de wielkasten.

De onderste zwarte dorpel wordt bijna over haar volledige lengte zichtbaar.

De voorste en achterste wielkasten tonen hun afzonderlijke ronde vormen.

De voorste overhang moet duidelijk korter ogen dan de afstand tussen de assen.

De achterzijde loopt vanuit de achterste schouder naar een scherpe, afgesneden eindcontour.

### FRAME 05 | 90° | Exact linkerzijaanzicht

Dit is een van de belangrijkste geometrische referentieframes.

De camera staat loodrecht op de linkerzijde.

Gebruik bij voorkeur een orthografische projectie voor een aanvullende technische versie van dit frame.

De totale lengte is 4500 mm.

De voorlopige totale hoogte is 1172 mm.

De wielbasis is exact ingesteld op 2889 mm.

Het voorwielcentrum bevindt zich 839 mm vanaf de neus. Het achterwielcentrum bevindt zich 3728 mm vanaf de neus.

De voorste wielkast heeft als uitgangspunt een wielradius van 359 mm. De achterste wielkast gebruikt een wielradius van 386 mm.

Het volledige zijprofiel bestaat uit:

- Een lage, korte neus.
- Een oplopende voorste carrosseriecontour.
- Een ronde voorste wielkast.
- Een langgerekte, sterk hellende voorruit.
- Een laag, licht gebogen dak.
- Een geleidelijk aflopende achterruit.
- Een scherpe achterste eindcontour.
- Een brede zwarte onderste dorpel.
- Een grote, gespierde achterste wielkast.

De bovenste schouderlijn stijgt geleidelijk richting de achterkant.

De onderrand van de deur loopt eveneens subtiel omhoog naar achteren.

De zijruit heeft een langgerekte, taps toelopende vorm met een scherpe achterste punt.

Beide wielen moeten in de orthografische variant perfect cirkelvormig zijn.

### FRAME 06 | 112,5° | Licht schuin linksachter

De linkerzijde blijft dominant, maar de achterkant begint duidelijk zichtbaar te worden.

De voorste LED-strip verdwijnt grotendeels uit het beeld.

De achterste schouder vormt een prominente zilvergrijze uitstulping boven het achterwiel.

De zijruit wordt smaller richting de achterzijde.

De achterruit loopt schuin af richting de horizontale achterrand.

De rode achterlichtstrip verschijnt aan het achterste uiteinde.

Het achterwiel krijgt meer visueel gewicht doordat het dichter bij de camera staat.

De zwarte onderste dorpel loopt vloeiend over in de achterbumper.

De buitenste achterste carrosseriecontour vormt een scherpe overgang tussen het zijoppervlak en de achterste afsluiting.

De carrosserie moet langgerekt blijven en mag door het perspectief niet onnatuurlijk worden vervormd.

### FRAME 07 | 135° | Driekwart linksachter

De achterkant en linkerzijde zijn ongeveer even belangrijk.

De brede achterste carrosserieschouders domineren het bovenste gedeelte.

De glazen achterruit vormt een donkere, naar achteren versmallende zone tussen de zilvergrijze zijoppervlakken.

De rode LED-strip loopt vrijwel over de volledige zichtbare achterbreedte.

De kentekenplaathouder bevindt zich centraal onder de lichtstrip.

De onderste achterbumper bestaat uit meerdere hoekige zwarte oppervlakken.

Vier ronde openingen zijn zichtbaar in de centrale zwarte zone.

De achterdiffuser vormt een brede, relatief lage aerodynamische structuur.

Het linkerachterwiel is prominent zichtbaar.

De achterste wielkast moet een vloeiende overgang vormen met het zilvergrijze zijpaneel.

De achterkant mag niet bol of traditioneel afgerond worden. Ze moet scherp, breed en technisch ogen.

### FRAME 08 | 157,5° | Licht schuin achteraan

De camera toont hoofdzakelijk de achterkant met een beperkte zichtbaarheid van de linkerzijde.

De rode lichtstrip domineert de horizontale compositie.

De zilvergrijze achterste schouders vormen links en rechts krachtige, geometrische volumes.

De donkere achterruit is duidelijk zichtbaar tussen deze schouders.

De kentekenplaathouder blijft exact op de middenas van het voertuig.

De vier ronde openingen zijn onderling gelijkmatig verdeeld.

De zwarte diffuser toont haar diepte en verticale vinnen.

De uiterste linkerachterwielkast blijft gedeeltelijk zichtbaar.

De overgang tussen de achterste bovenstructuur en zwarte onderstructuur moet scherpe, gecontroleerde karakterlijnen bevatten.

### FRAME 09 | 180° | Exact achteraanzicht

De camera staat rechtstreeks achter de auto.

De auto is symmetrisch rondom de verticale middenas.

Gebruik de totale breedte van 2000 mm en de voorlopige hoogte van 1172 mm.

Het bovenste gedeelte bestaat uit een donkere glazen achterruit met daarnaast twee brede zilvergrijze schouderoppervlakken.

De achterruit heeft een trapeziumachtige hoofdvorm en wordt richting de onderzijde smaller.

De centrale rode LED-strip bevindt zich in een zwarte horizontale uitsparing.

Onder de lichtstrip loopt een zilvergrijs carrosserieoppervlak dat aan de buitenzijden diagonaal overgaat in de zwarte bumperzones.

De kentekenplaathouder is rechthoekig en centraal geplaatst.

De vier ronde openingen hebben identieke diameters en horizontale tussenafstanden.

De onderste diffuser heeft een brede trapeziumvorm met verticale vinnen.

De achterbanden zijn zichtbaar aan beide uiterste zijkanten.

De achterzijde moet symmetrisch, breed, laag en hoekig ogen.

### FRAME 10 | 202,5° | Licht schuin rechtsachter

Dit frame vormt geometrisch de gespiegelde tegenhanger van frame 08.

De achterkant blijft dominant, maar de rechterzijde wordt zichtbaar.

De rechterachterste schouder toont een vloeiende convexe kromming.

De rode LED-strip behoudt dezelfde fysieke lengte en positie als in frame 09.

De donkere achterruit loopt vanuit de dakzone schuin af richting de achterkant.

De vier ronde openingen blijven onveranderd.

De rechterachterwielkast vormt een gedeeltelijk zichtbare ronde contour.

De zwarte diffuser toont haar driedimensionale diepte.

Verander geen enkel onderdeel om het beter in het perspectief te laten passen.

### FRAME 11 | 225° | Driekwart rechtsachter

Dit is het gespiegelde geometrische equivalent van frame 07.

De achterkant en rechterzijde zijn zichtbaar.

De grote achterste wielkast vormt een dominante kromming in de carrosserie.

Het achterste zijpaneel loopt vanuit de deur naar buiten richting de achterwielkast en daarna terug naar binnen richting de achterbumper.

De bovenste schouderlijn vormt een langgerekte, scherpe overgang.

De zwarte glazen cockpit wordt naar achteren smaller.

De achterste lichtstrip, kentekenplaathouder, vier ronde openingen en diffuser behouden hun oorspronkelijke geometrie.

De onderste zwarte dorpel sluit aan op de achterste zwarte aerodynamische structuur.

Het rechterachterwiel is groter in beeld door het perspectief, niet door een wijziging van de wielmaat.

### FRAME 12 | 247,5° | Licht schuin rechtsachter

De rechterzijde domineert opnieuw het beeld.

De achterkant blijft gedeeltelijk zichtbaar.

De volledige lengte van de deur en dorpel is herkenbaar.

De achterste schouder vormt een breed, gespierd oppervlak dat aansluit op de afgeronde wielkast.

De lage daklijn loopt geleidelijk af naar de achterzijde.

De achterruit vormt een langgerekte donkere zone.

De rode lichtstrip is zichtbaar als een perspectivisch verkorte horizontale lijn.

De voorste wielkast en de lage neus zijn zichtbaar aan het verre uiteinde van de auto.

De voor- en achterwielen moeten dezelfde onderlinge afstand behouden als in frame 05.

### FRAME 13 | 270° | Exact rechterzijaanzicht

Dit frame vormt de gespiegelde tegenhanger van frame 05.

Gebruik dezelfde orthografische maatvoering:

- Totale lengte: 4500 mm.
- Totale hoogte: 1172 mm, voorlopig.
- Wielbasis: 2889 mm.
- Voorwieldiameter: 718 mm, voorlopig.
- Achterwieldiameter: 772 mm, voorlopig.
- Voorste overhang: 839 mm.
- Achterste overhang: 772 mm.

De neus bevindt zich rechts in het beeld.

De achterzijde bevindt zich links.

De daklijn, raampartijen, wielkasten, deurnaden, schouderlijn en onderste dorpel moeten exact overeenkomen met de tegenoverliggende zijde, tenzij de originele referentie een aantoonbare asymmetrie bevat.

De voorruit is sterk hellend.

Het dak vormt een lage, vloeiende boog.

De achterzijde is scherp afgesneden.

De lange carrosserie en relatief grote wielbasis zijn duidelijk zichtbaar.

### FRAME 14 | 292,5° | Overgang naar rechtsvoor

De rechterzijde is dominant, terwijl de voorzijde opnieuw zichtbaar wordt.

Het voorste spatbord vormt een afgerond volume met een scherpe geometrische overgang naar de neus.

De motorkap loopt vanaf de voorruit schuin naar beneden.

De witte LED-strip verschijnt aan het voorste uiteinde.

De grote centrale deurzone blijft duidelijk zichtbaar.

De zwarte dorpel volgt de onderzijde van de carrosserie.

De rechtervoorwielkast moet geleidelijk aansluiten op zowel de motorkap als het voorste gedeelte van de deur.

De glazen cockpit behoudt haar lange, lage hoofdvorm.

### FRAME 15 | 315° | Driekwart rechtsvoor

Dit is de gespiegelde geometrische tegenhanger van frame 03.

De volledige voorzijde en een groot gedeelte van de rechterflank zijn zichtbaar.

De voorste neus bestaat uit een brede centrale zone met diagonale buitenvlakken.

De witte lichtstrip vormt een scherpe horizontale grens.

De zwarte onderbumper bevat hoekige, naar binnen lopende oppervlakken.

De motorkap toont duidelijk haar subtiele convexe kromming.

Het rechtervoorwiel vormt een grote zichtbare ellips.

De zijruit loopt langgerekt naar achteren en eindigt in een scherpe punt.

De achterste schouder vormt een brede, vloeiende uitstulping boven de achterwielkast.

Behoud het verschil tussen de scherpe geometrische karakterlijnen en de gladde, hoogwaardige carrosserieoppervlakken.

### FRAME 16 | 337,5° | Licht schuin rechtsvoor

De voorzijde domineert het beeld.

Een beperkt gedeelte van de rechterzijde blijft zichtbaar.

De voorste LED-strip nadert opnieuw haar volledige zichtbare breedte.

De centrale motorkapzone vormt een breed trapeziumachtig oppervlak.

De verhoogde voorste spatborden vormen links en rechts sterke schouderlijnen.

De voorruit heeft opnieuw een brede trapeziumachtige projectie.

De zwarte onderste voorbumper is vrijwel volledig zichtbaar.

De rechtervoorband blijft gedeeltelijk zichtbaar aan de buitenzijde.

Dit frame moet vloeiend aansluiten op frame 01 zonder veranderingen in kleur, positie, afmetingen of geometrie.

## 8. Materiaaleigenschappen

Gebruik hoogwaardige fysisch gebaseerde materialen.

### Carrosserie

- Metallic zilvergrijze autolak.
- Fijne metallic deeltjes.
- Realistische reflecties.
- Gladde oppervlakken zonder kunstmatige facetten.
- Voorlopige PBR-metallicwaarde: 0,85–1,00.
- Voorlopige roughness: 0,20–0,32.
- Duidelijke maar gecontroleerde reflecties langs de karakterlijnen.

### Glas

- Donker getint glas.
- Subtiele warme bronstint.
- Realistische Fresnel-reflecties.
- Zichtbare materiaaldikte.
- Geen volledig ondoorzichtige zwarte kunststofuitstraling.

### Aerodynamische onderdelen

- Zwarte of donker antraciete afwerking.
- Subtiele metallic of composietreflecties.
- Duidelijke scheiding tussen carrosserie en onderste aero-elementen.

### Banden

- Donker rubber.
- Subtiele oppervlaktetextuur.
- Realistische afgeronde schouders.
- Gedetailleerd bandenprofiel.
- Geen perfect gladde cilindrische oppervlakken.

## 9. Geometrische kwaliteitsvereisten

Alle carrosserieoppervlakken moeten gecontroleerde krommingen hebben.

Gebruik waar mogelijk:

- G0-continuïteit voor doelbewust scherpe aansluitingen.
- G1-continuïteit voor vloeiende tangentiële overgangen.
- G2-continuïteit voor hoogwaardige, doorlopende carrosseriekrommingen.
- Hoogwaardige Bézier- en NURBS-oppervlakken of vergelijkbare splineconstructies.
- Nauwkeurig geplaatste ondersteunende geometrie.
- Consistente paneelnaden.
- Gecontroleerde randafrondingen.
- Symmetrische hoofdgeometrie.

Een hoekig ontwerp betekent niet dat het model low-poly mag zijn. Grote carrosserieoppervlakken moeten ook bij sterke vergroting glad, zorgvuldig gevormd en fotorealistisch blijven.

## 10. Verboden afwijkingen

Genereer geen:

- Bestaande rode Tesla Roadster uit 2017.
- Generieke Lamborghini- of Ferrari-carrosserie.
- Hoge of bolvormige cockpit.
- Extra koplampen.
- Conventionele radiatorgrille.
- Afwijkende velgen tussen frames.
- Veranderende wielbasis.
- Willekeurig gewijzigde deurnaden.
- Extra spoilers die niet in de referentie voorkomen.
- Onnodige luchtinlaten.
- Verschillende carrosserievormen tussen de frames.
- Uitgerekte of vervormde wielen.
- Low-poly-oppervlakken.
- Onsamenhangende reflecties.
- Veranderende voertuigafmetingen.

## 11. Validatie

Vergelijk de zestien beelden met elkaar en met de oorspronkelijke vijf referentiebeelden.

Controleer de wielcentra, wielbasis, totale afmetingen, dakhoogte, daklijn, wielkasten, voorruit, motorkap, zijpanelen, dorpels, achterste schouders, lichtstrips, diffuser en alle belangrijke aansluitpunten.

Gebruik de 360°-beelden uitsluitend als aanvullende visuele referentie.

Voor een definitieve driedimensionale reconstructie moet elk carrosserieonderdeel worden gecontroleerd tegenover het gezamenlijke coördinatenstelsel en de goedgekeurde technische interfaces van Project-6.

Het eindresultaat moet één identieke, uiterst gedetailleerde auto zijn die vanuit alle mogelijke kijkhoeken geometrisch consistent blijft.