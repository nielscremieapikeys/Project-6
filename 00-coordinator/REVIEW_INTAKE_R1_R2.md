# Centrale intake R1/R2 — 2026-11-28

Baseline main f4cea6b6939c526f22db79b388c31fae72b561f4. Alle tien PR's #11–#20 open, branch-heads bevestigd, 95 gewijzigde bestanden binnen eigenaarsmappen; geen modelmerge. #14 is draft. Eerste inhoudelijke bronreview, geen volledige onafhankelijke Node-suite of beeldreview. Specialistische testresultaten blijven gerapporteerde resultaten, niet door deze coördinatorronde onafhankelijk herhaald. Eerdere 10/10 baseline/Shared R1-tests en 15/15 review-gate-tests blijven historische coördinatorresultaten.

| PR | Head | Status / vervolg |
|---|---|---|
| #11 | 748d1d14b1654e53ae0d967aae729999bce7e42b | 139: IF-11 prototype, sign/pivots consistent; 095 mock-mesh/pivot test met wheels |
| #12 | 3482ffc3b5f06e388829da080b6774d766526d8e | 128: opt-in prototype; exacte shaderbaseline en prevalidated zonebinding, WebGL nog open |
| #13 | 658e106f4b84807b29424eb18e6b2936d8a29dd5 | 113: vloer A/B; R2.1 cabineafstemming |
| #14 | a6571c600b3f0aafd2f30d3a1802dfaf7fc83709 | 095: draft; rim testvariant, bead-seat/offset en 139 coordinate space |
| #15 | e1e6966bab8c122b2a91115e11dcdd235192e8f2 | 057: open surface; 027/Shared gemeenschappelijke grens en echte naadtest |
| #16 | 768742a9e17e08e91ad6e808df46a64caf24e199 | 150 validator; schema/type guards, beperkte front-only parser expliciet houden; inventaris 7 niet-actieve studies |
| #17 | 78299f76d87a74c9fd76867a340af00eca7e7899 | 043 debug contour, geen glasplaat; cowl/direct en top-ankers met Shared |
| #18 | 93ee5db4625ae4bd60a87a39bffdc65a14c96775 | 027 A/B; 057/Shared gemeenschappelijke grens en echte naadtest |
| #19 | 32ad259556d91fafc72e79abf88fb57a5c854b70 | 004-r2/006: front-reviewpakket; PBR/foto/shell-interferentie en expliciete gebruikersreview |
| #20 | 9fce6d103abb36bf3959f610d1777bbf2595f01b | Shared R2: proposed; R2.1 met gepaarde echte afdelingscurves, inputvalidatie |

## Onafhankelijke numerieke bronvergelijking
- 027 start naar Shared S: 69.8212 mm; eind naar R: 198.6832 mm; 057 start naar R: 237.9075 mm. Afstand tussen 027 einde en 057 start 414.0954 mm, maar verschillende stations. Z-intervallen overlappen 405 mm; geen bewijs van fysieke meshintersectie. Eén gemeenschappelijke grens, parameterisering en tangent afspreken.
- 043 B eindpunt versus Shared hoodB 30.1496 mm, midden 20.6155 mm; bovenhoek versus Shared windshieldTop 86.0233 mm. Variantkeuze en aansluiting niet vastgesteld.
- 113 z [-1.02,1.04] versus R2 [-1,.95], 20/90 mm voorbij voorstel; A halfbreedte .72 versus .70 m; verschil vloerhoogten, definieer boven/onderkant en dikte.
- 095/139 nominale pivot en X-as consistent. Vooruit -Z vereist negatieve spin. Werkelijke hub/clearance nog niet beschikbaar.
- Front 57,140 driehoeken door som gerapporteerde bronmesh-aantallen; eerder gemeten 89.493 mm oude tipgap en kandidaat-hashes consistent met rapport. 99 gedeelde tessellatiepunten en 1006 samples zijn specialistbewijs. G1/reflectie, shell-overlap en foto-overlap nog open.
- Shared R2 prototype tangent mist expliciete t/side-validatie; tire mist expliciete axle-check. Test invalid-input en echte cross-PR naden.
- 09 validator gebruikt huidige front-only imports en hardcoded kandidaten; malformed schema kan throwen. Geen productionReady; geen finale montage.

Alle PR's ontvangen een specifieke coördinatorreactie. Geen nieuwe vrijgave voor volgende definitieve onderdelen. Alleen afstemming, tests en kandidaatcorrecties binnen bestaande scope. Geen definitieve maatvoering, geometrie, approvals of website gewijzigd. Technische SVG's zijn geen fotorealistische renders; in deze ronde niet visueel gerenderd.

## Gate
1. Shared stemt R2.1 af met 02/03/04/06; geen stilzwijgende vervanging van R1 of actieve geometrie.
2. Wheels/animations, materials en assembly kunnen parallel hun prototypevalidatie verbeteren.
3. Front P0 eerst afzonderlijke 004-r2 en 006 gebruikersreview, inclusief hercontrole groep 001–005. Geen activering zonder akkoord.
4. Alle PR's blijven open; onafhankelijk reproduceren en visueel toetsen vóór definitieve acceptatie.
