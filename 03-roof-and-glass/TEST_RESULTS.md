# TEST_RESULTS

Baseline `ef9b4f5f277a0f40941997a4d655317e0bd47212` / IF-03 R1. Prior six photo SHA256 and 002 source hash verified in #8. Executed same candidate and test function definitions in JS runtime; hood expression reimplemented verbatim from 002.js (not actual import in this runtime). Reproducible Node test imports actual 002 source: `node --experimental-default-type=module 03-roof-and-glass/tests/043-study.test.mjs`. This command not run here. No full repo/renderer/integration test claimed.

```json
{
  "checks": [
    {
      "name": "candidate only; explicit variant",
      "pass": true
    },
    {
      "name": "1001 hood datum samples",
      "pass": true
    },
    {
      "name": "B cowl offset stays positive and explicit",
      "pass": true
    },
    {
      "name": "A four joins and common upper edge",
      "pass": true
    },
    {
      "name": "A symmetry / low roof / rearward rake",
      "pass": true
    },
    {
      "name": "A simple front and top projection",
      "pass": true
    },
    {
      "name": "A ribbon buffer finite, nondegenerate, consistent outward normals",
      "pass": true
    },
    {
      "name": "B four joins and common upper edge",
      "pass": true
    },
    {
      "name": "B symmetry / low roof / rearward rake",
      "pass": true
    },
    {
      "name": "B simple front and top projection",
      "pass": true
    },
    {
      "name": "B ribbon buffer finite, nondegenerate, consistent outward normals",
      "pass": true
    },
    {
      "name": "invalid inputs rejected",
      "pass": true
    }
  ],
  "metrics": {
    "datumMaxResidualM": 1.1102230246251565e-16,
    "A": {
      "vertices": 1536,
      "triangles": 512,
      "minTriangleAreaM2": 0.00001810774899308425,
      "maxNormalError": 3.278993121469398e-8
    },
    "B": {
      "vertices": 1536,
      "triangles": 512,
      "minTriangleAreaM2": 0.00001899484315051013,
      "maxNormalError": 3.165239870206449e-8
    }
  },
  "passed": 12,
  "total": 12
}
```

SVG generated from same 043 curves (three orthographic projections). No actual glass surface or render pipeline tested.

## R2.1 actual Node run
10/10 groups completed, see tests/043-r2-results.json; exact source imports 001/002/Shared evaluator/027, reduced exact field extraction from pinned Shared JSON. 41/41 real hood mesh datum stations, not shared ribbon vertices. 027 seam checks explicitly rejected both. Source/test SHA256 recorded. No full repo test or WebGL claim.

## R3
R3: 6210 assertions in V8 on exact source function bodies, full pinned JSON; ESM syntax adapted, native Node replay not run here. 41 hood stations, 129 belt stations; 4 debug ribbons 512 triangles each. See tests/043-r3-results.json for full diagnostic matrix. No continuous collision proof.

## R4
044 R4: 820775 assertions in V8 on actual source functions with full JSON. Four exact boundaries per variant; 40,960 triangles each; mesh topology/normals/opt-in regression, 256/256 043 centerline stations, A 41/41 actual common hood stations, B 0/41 by design; actual 027 belt and Shared endpoints. SHA256 and native replay in tests/044-r4-*; no full repo/renderer execution.

## R4 actual 028 addendum
281579 assertions passed; actual 028 belt mirror and 129/129 vertices, guide endpoint zero; sampled ordering only. See 044-r4-028-results.json; native replay not executed.

## R5
Native v22.22.1, 12312 assertions, exact source pins and raw hashes; second native replay reproduced them. Secondary V8 raw and quantized comparison in JSON. 65/65 044 shared vertices and A 41/41 hood stations, B 103.078 mm. Open skin separating-plane tests and actual side/hood bounds; no solid clearance.

## R5 actual 029 addendum
Native v22.22.1: 7 groups; 129/129 upper stations and exact rootGuide-to-belt reference, disjoint actual open skin AABBs, no physical clearance. See 045-r5-029-results.json.
