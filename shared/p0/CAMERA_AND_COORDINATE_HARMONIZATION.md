# Camera- en coördinatenharmonisatie — P0

## Pixelruimte

- Originele foto's gebruiken hun native resolutie; V2/V3 frames en clean cut-outs zijn 354×257 px.
- Oorsprong per afbeelding: linkerbovenhoek; X naar rechts; Y naar beneden.
- Alle punten, segmentlengtes, koorden, bounding boxes en lokale radii zijn image-space pixels.
- Iedere foto/frame heeft een eigen coördinatenstelsel. Pixelankers mogen niet rechtstreeks tussen aanzichten worden overgezet.

## V2-meetconventies

- Directed slope = atan2(-(y2-y1), x2-x1), in graden vanaf beeld +X met wiskundig positieve draairichting.
- Unoriented slope is de lijnhelling modulo 180° in [-90°, 90°).
- Turn is de gesigneerde verandering tussen opeenvolgende segmentrichtingen.
- Interior angle is een 2D-polylinehoek, geen 3D-dihedrale hoek.
- Local radius is een driepunts-circumradius in beeldruimte, geen CAD-fillet of fysieke wielkaststraal.
- Length is de getraceerde polyline-lengte; chord is de afstand tussen de eindpunten.
- Bounding-boxbreedte/-hoogte en silhouette-percentages zijn beeldruimteverhoudingen.

## V3-camera-index

V3 heeft nominale azimuth-labels 0°, 22,5°, …, 337,5°. Er zijn geen bruikbare camera-intrinsics, focal length, sensorformaat, camera-extrinsics, afstand, elevatie, lensdistortion of gekalibreerde schaal in de centrale index. Een azimuth-label is geen camera-matrix. Opschalen en uitsnijden voegt geen broninformatie toe.

## Werelddatums en werkmaten

COORDINATES.json blijft een werkconventie: right-handed XYZ, oorsprong voertuigmiddelpunt op grondniveau, +Y omhoog, -Z vooruit, -X links, +X rechts. Dit is niet uit de camera's gekalibreerd.
De V2 work_dimensions_mm zijn voorlopige gedeelde reconstructiewaarden, niet bevestigde fabrieksmaten: lengte 4500, breedte 2000, hoogte 1172, wielbasis 2889, vooroverhang 839, achteroverhang 772, spoor 1630, nominale voorwieldiameter 718, achterwieldiameter 772, bandbreedte voor 255, achter 290 en grondspeling circa 105 mm. Ze zijn niet gebruikt om pixels naar millimeters te schalen.
Alle fysieke partlengtes, -breedtes, -hoogtes, hoeken en radii blijven null wanneer geen onafhankelijke kalibratie bestaat.

## Bronprioriteit

1. Zes originele foto's zijn primaire referentie.
2. De 113 originele annotaties zijn voorlopige pixelobservaties.
3. V2 levert aanvullende segment-/hoek-/krommingsobservaties.
4. V3 levert zichtbaarheid, framing en crop-index; geen fysieke maatvoering.
Feature-ID's zijn visuele traces, geen productieonderdelen.
