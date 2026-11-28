# COSTA VERDE — Palma City

Een speelbare 3D-openwereldgame in de browser (Three.js / WebGL2), geïnspireerd op Miami:
fictieve stad **Palma City** met strand, wijken, haven, luchthaven, park en moeras.

## Starten

Statische server nodig (ES-modules + importmap):

```bash
cd costa-verde
python3 -m http.server 8000
# daarna openen: http://localhost:8000
```

(Voor de test-suite: `npm install && node run-tests.mjs`.)

## Besturing

| Toets | Actie |
|---|---|
| WASD / pijltjes | bewegen / rijden / varen / vliegen |
| Shift | rennen (voet) · dalen (heli) |
| Spatie | springen (voet) · handrem (auto) · stijgen (heli) |
| F | instappen / uitstappen (auto's, boten, heli) |
| V | first-person ↔ third-person |
| M | minimap in-/uitzoomen |
| H | claxon |
| Tab | telefoon: missies, radio, grafiekinstellingen, opslaan/laden |
| Esc | pauze (klik om verder te gaan) |

## Inhoud

- **Wereld** (± 25 km² verkenbaar): Palma Downtown (wolkenkrabbers tot 220 m),
  Miramar Midtown (winkels, billboards), Costa Beach (boardwalk, palmen, zee met
  real-time reflecties), Palmera Suburbs, Industriehaven (containers, tanks),
  Aeropuerto Verde (startbaan, terminal, verkeerstoren, geparkeerde vliegtuigen),
  Parque del Sol en Ciénaga Verde (moeras met meer). World streaming per chunk
  (400×400 m) met asynchroon bouwen, afstands-culling en frustum culling.
- **Voertuigen**: sedan, sportwagen, supercar, SUV, vrachtwagen, motor, boot
  (marina) en helikopter (heliport + vliegveld) — met rijdend verkeer met
  lanes/AI, parkeerauto's, remlichten, koplampen, schade en crash-fysica.
- **Personages**: procedurele menselijke modellen (huid-, haar-, kledingvariatie),
  loop/ren/zwem-animaties, NPC's met routines die vluchten voor speedende auto's,
  dichtheid afhankelijk van wijk en tijdstip.
- **Sfeer**: volledige dag/nachtcyclus (Sky + PMREM-omgevingsreflecties), sterren,
  drijvende wolken, vijf weerstoestanden met regen (natte-asfalt-PBR), onweer met
  bliksem en donder, dynamische mist, ACES-tonemapping, bloom en vignet.
- **Gameplay**: geld, bezorgmissies met beloning, verzamelpakjes, dynamische
  evenementen, telefooninterface, opslag via localStorage (incl. autosave).
- **Audio** (procedureel, WebAudio): motor per voertuigtype, regen, wind, donder,
  voetstappen, claxon, 3 procedurele radiostations.

## Architectuur

```
index.html        UI, HUD, importmap
js/main.js        boot, gameloop, post-processing, kwaliteit, input
js/world.js       districten, chunk-streaming, gemergeerde infrastructuur, colliders
js/textures.js    procedurele PBR-texturen (canvas)
js/weather.js     Sky, zon/maan, sterren, wolken, regen, onweer, fog, env-map
js/vehicles.js    voertuigmodellen, fysica, verkeers-AI
js/player.js      speler-controller + camera (3e/1e persoon)
js/npc.js         voetgangers
js/characters.js  menselijke modellen + animaties
js/ui.js          HUD, minimap, telefoon, missies, save
js/audio.js       procedureel WebAudio
```

## Eerlijke scope-notitie

Dit project haalt bewust het maximum van wat in een browser met procedurele
assets haalbaar is, maar GTA VI-niveau (fotorealisme, ray tracing, 40–60 km²,
gesculpteerde assets, mocap-animaties) vraagt een AAA-studio en jaren
productietijd. Alle genoemde technieken (PBR, omgevingsreflecties, streaming,
dynamische belichting) zijn hier echt geïmplementeerd — binnen die grenzen.
