# R1 — kandidaat-review 004-r2/006

Baseline main en branch: ef9b4f5f277a0f40941997a4d655317e0bd47212. Vrijgave WORK_RELEASE_R1, CONCURRENCY R2, IF-01 en interfacevoorstellen R1 (shared/INTERFACES.json blob ee8b606d209b9799ec16a453ca81338fe3658b76). Issue #3. Geen bestaande geometrie of actieve revisies gewijzigd.

## Uitgevoerde tests
Node 22.16.0, npm 10.9.2. Alle 14 model-/registerbestanden, 9 historische tests, package.json en scripts/check-front.mjs lokaal op Git-blobhash vergeleken met actuele main. npm test: 9 historische + 1 nieuwe test geslaagd. Nieuwe test: tests/roadster-review-r1.mjs. 1006 samples inclusief vijf extra knik-/overgangspunten (enkele dubbele punten); maximale analytische naad 0 m, 002/004-r2 4.440892098500626e-16 m. 99 gedeelde tessellatie-randvertices exact Float32. Oude 004 tipgap 0.08949301648732148 m. Max normale hoek 30.881169598428134 graden. Beide kandidaatmeshes gesloten volgens edge multiplicity, finite, genormaliseerde normalen, geen dubbele vertices binnen een driehoek.

| Module | Triangles | Geometry SHA-256 |
|---|---:|---|
| 001 | 20 | 321c494a7763806df4280b65405d38bd0da29854ac543eef44407a3e124d03e0 |
| 002 | 8032 | f0ca2ac07db0addd6b9fb5b7584fbcd801f29cf163ec2624bfafde02a07c54cc |
| 003-r3 | 9896 | a54caa0bba5202a25dfeef03ce8b6bc652b63e2963bfa06db180f36652989e9c |
| 004 | 3328 | c8e4abacb515c742d4ff4f20d8cacb5c5bc3cc88275add01c5bdb10b2401ba14 |
| 004-r2 | 9896 | dab139f1757720c0a466ad1c866f71c8cd1a382fecc0b027320370749c2b4953 |
| 005-r2 | 14648 | b85309b57e4adda14508adf1827852ae6fa88b188b3572ae5cf9b46eb333ec84 |
| 006 | 14648 | 8182ae3e6c65709dcba7010d4dd87f517563460d8ffc10acd9e55d788c2cf2d5 |

004-r2 bronblob e831ea63024b5ed52d25f8f0e675010a76cc36e5, 006 bronblob 94fcc6b151b844b32f962552b013eeb76775caee, corner-revision 0d5c667af2ddcaca0d50d6b0e5862501c88b90b2. Geometry hash 006 is een kandidaat-baseline, geen goedkeuring.

## Visueel bewijs
renders/review-r1.svg: vier aanzichten naast elkaar, actieve 001–005 plus pending 006 met oude 004 versus dezelfde assemblage met 004-r2. Polygonen uit bestaande surface() randen, 11 u-samples inclusief lokale splitpunten, v=0,.38,1 aan de uiteinden; 001 vaste bronprofielpunten. Afgerond naar pixels voor weergave, transparante kleurcode, cyan 006-naad. Het SVG is lokaal visueel bekeken. Technische outline-preview, geen triangle-rasterisatie, PBR of foto-overlap. Afmetingen blijven reconstructie. Zes kleine originele referenties eerder bekeken; hoekige voorzijde, horizontale lichtstrip, schuine lampuitsparingen. Geen definitieve lampcontour.

## Open
G0 seam bevestigd, G1 niet overal (bedoelde knik nog visueel beoordelen). Geen volledige shell-interferentie-, zelfdoorsnijdings-, PBR- of fotokalibratietest. Groepsreview 001–005 opnieuw door coördinator bij kandidaatwijziging; beide expliciete goedkeuringen vereist. 007 aperture-studie is toegestaan maar niet opgenomen in deze afgebakende review; definitieve 007 geblokkeerd. IF-02/07 doorlopende grenscurves en wielkast nog open. Geen merge/deploy.
