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

## R4
114: 22,024 isolated cross-PR diagnostic assertions PASS; Node 22.16.0 native local 16/16 PASS after identifying runtime-specific raw Float32 hash mismatch and verifying matching 1e-6 canonical fingerprint. Full native cross-PR wrapper not run; source hashes and outputs pinned. See tests/114-r4-results.json and tests/114-r4-native-results.json.

## R5
Native Node v22.16.0/V8 12.4.254.21-node.26 on verified exact-source snapshot: normal and --jitless each 137,380 PASS, identical result fields except runtime. Exact source/mesh SHA256 and historical raw/canonical comparisons in tests/115-r5-results.json. No full-clone or CI run. 16/24 whole-mock fit; eight conflicts retained. No physical clearance.
