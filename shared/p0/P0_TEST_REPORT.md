# P0 technische controles

## Uitgevoerde controles

- Originale foto SHA256: 6/6 PASS; hashes komen overeen met SHA256SUMS en Git blob-ID's met ATLAS.json.
- V3 source frames: 16/16 PASS tegen SHA256SUMS.txt.
- V3 clean cut-outs: 16/16 PASS tegen SHA256SUMS.txt.
- V2 en V3 measurements.json zijn byte-identiek (Git blob 7775eaa05a80c1a098b7d81b965e602e8fdfa713; SHA256 7b4147f34b8a610015ebcfa7ecd93c1463b485657499b74521f821ced852fd16); V3 voegt visibility/crops toe, geen nieuwe meetgeometrie.
- V3 clean cut-outs: 16/16 PASS tegen SHA256SUMS.txt.
- Metadata: ATLAS, V2 README/measurements, V3 index JSON/CSV, V3 measurements, features/segments/corners CSV, V3 README/import/checksum manifest opnieuw gehasht.
- Originale annotaties: 113; 619 geparste path anchor/control points; alle coördinaten binnen originele beeldgrenzen.
- V2: 16 frames / 263 feature observations / 1.220 segments / 1.001 corners / 46 feature keys.
- V3: 16 frames / 247 crop rows / 45 distinct feature IDs.
- Part crosswalk: 150/150 inventory IDs aanwezig; geen feature-ID als productie-ID behandeld.
- Annotaties: 22 nieuwe SVG-overlays (6 originele foto's + 16 V3-frame overlays).

## Manifestbevinding

SHA256SUMS.txt bevat 319 regels met letterlijke backslash-n separators. Na normalisatie zijn 318 asset-checksums en één README-entry aanwezig. De huidige canonieke README SHA256 is 82ce8a82ebb55ec2bce9340099b0db56164939c0d2c89240257e4d64bb4fc9ef, terwijl de manifest-entry 95a9534185bf0535c12213cabb09320da035048d379eb16e6eaacd039d8eb26b verwacht. Dit is consistent met IMPORT_MANIFEST.md: de originele archive-README werd bewust niet gebruikt om de canonieke README te overschrijven. De verifier slaat alleen deze README-entry over en controleert de overige 318 bestanden. De gedeelde atlas is niet aangepast.

## Reproduceerbaarheid

Volledige lokale manifest/count replay: node shared/p0/tests/verify-reference-assets.mjs.
De runner is toegevoegd maar niet lokaal uitgevoerd in deze connectoromgeving. De genoemde SHA256-, bounds- en count-controles zijn afzonderlijk daadwerkelijk uitgevoerd op opgehaalde GitHub-bytes/data. De 318-bestands-runner is bedoeld voor een volledige lokale checkout.

## Websitecontrole

De verbonden browserpagina toont de zes originele foto's en de 150-onderdelenlijst, maar de V3 viewer was niet aanwezig in de leesbare DOM-snapshot. Daarom zijn de 16 frames, component sheets en 247 crops rechtstreeks vanuit de canonieke GitHub-bronnen geïnspecteerd. Website of Higgsfield is niet gewijzigd.

## Grenzen

Geen fysieke camera-calibratie, 3D-maten, CAD-hoeken, productieinterfaces, geometry, approvals, locks of activations gemaakt.
