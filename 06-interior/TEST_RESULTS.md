# TEST_RESULTS

113 R1: dezelfde JS-functies die in de module en test worden opgeslagen zijn rechtstreeks uitgevoerd in een geïsoleerde JS-runtime; geen Node CLI, CI of echte shelltest uitgevoerd. Reproduceer: node 06-interior/tests/113-r1.test.mjs vanaf root (ESM vereist).

```json
{
  "assertions": 159,
  "results": [
    {
      "variant": "A",
      "triangles": 36,
      "vertices": 108,
      "volumeM3": 0.124817,
      "mock": {
        "outside": false,
        "hits": []
      }
    },
    {
      "variant": "B",
      "triangles": 36,
      "vertices": 108,
      "volumeM3": 0.148022,
      "mock": {
        "outside": false,
        "hits": []
      }
    }
  ]
}
```

## R3
5043 assertions geslaagd in V8 op exacte gepinde modulebron (ES export syntax aangepast voor isolaat) en R3-functies. Reproduceerbare Node wrapper tests/113-r3-cross.mjs nog niet in Node/CI uitgevoerd. Zie tests/113-r3-results.json voor exacte resultaten en beperkingen.
