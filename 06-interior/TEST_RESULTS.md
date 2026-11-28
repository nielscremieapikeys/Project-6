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
