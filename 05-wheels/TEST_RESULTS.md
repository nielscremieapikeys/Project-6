# TEST_RESULTS

2026-11-28 — 28 assertions geslaagd. Identieke geëxporteerde functies en testfunctie werkelijk uitgevoerd in JavaScript V8-toolruntime. Reproduceerbaar via `node 05-wheels/tests/095.test.mjs` (Node/CI niet afzonderlijk gedraaid). 4096 triangles/side; finite, unit normals, winding, closed edges, diameter, diepte, statische envelop, spiegeling, lokale transformatie, parameters, invalid inputs. Chord-sagitta 0.0222 mm. Zie tests/095-results.json. Geen werkelijke band-, rem-, wielkastinterferentie, dynamische sweep of WebGL/PBR getest.

- R2: Node v22.16.0 exact R1 test (28 assertions) herhaald + 24 integratieassertions; 122880 vertex-angle samples. Pinned real 139/027/057; zie REVIEW_R2.md en tests/095-integration-r2-results.json. Geen nieuwe geometry, geen fysieke hub/rem/arch of dynamische clearancetest.

- R3: 34 V8 assertions geslaagd op exacte gepinde bronnen; Node wrapper niet gedraaid in deze ronde. 122880 vertex-angle samples, 21 hypothesecases per voorzijde, beide body-varianten, analytische continue AABB en triangle broad-phase. Zie REVIEW_R3.md / tests/095-r3-results.json.

- R4: 32 V8 assertions passed, actual 095/139/002, 30 proxy cases, both 002 witnesses reproduced; native Node wrapper provided not run. See REVIEW_R4.md and tests/096-r4-results.json.

- R5: native Node 22.22.1 43+52+18 assertions; exact historical 095/096 raw hashes, 097 raw+canonical identical to second Node 22.16.0 geometry run. See REVIEW_R5 and results; no full CI or production lock.
