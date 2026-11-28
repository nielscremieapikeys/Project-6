# Shared R2.1 — cross-PR coordination (proposed)
Main reviewed 6935add687bb14f035bc51cadfe1a18b515ba248; PR #20 feedback and REVIEW_INTAKE_R1_R2, PROGRESS, CONCURRENCY read. Independent main changes only coordinator review-gate/intake. Immutable candidate source function bodies actually executed in V8; only ESM export/import wrappers adapted (002 imports actual 001 part). Node runner with Git blob verification supplied, not separately executed.
## IF-05
Preserve 027 A/B end at z=1.045; outer [-0.955,0.845,1.045], inner [-0.9069999999999999,0.863,1.045], common v=0 outer/1 inner; derivative per metre [-0.05741626794258373,0.05741626794258373,1]. Actual 057 starts .64; overlap .405 m; actual cross-edge gap at equal station 256.613 mm. Proposed separate adapter trims 057 and corrects position/derivative to z=1.345, then restores actual original surface. 1001 v samples per A/B: G0 1.5700924586837752e-16 m, finite difference derivative error 0.000008540744814887313. No claim old meshes match or physical G1. Rear sampled static full-tire vertical margin 0.07264499305924299 m, no continuous or dynamic proof.
## IF-02/04/06
025 absent; actual 027 front and inner belt kept. 043 A exact active 002; B exact actual bowed lower; top and pillars exact actual 043. No A/B choice. 027 belt separate from windshield pillar; future 047/048/053/054 use relevant datums. Adapted rear inner edge proposed guide; actual 052/067 absent. No forced coincidence.
## IF-08
113 actual A/B stations, top vs bottom and thickness explicit. A .045, B .055; hypothetical cabin box from actual 113 study, not real shell. Both z [-1.02,1.04]; static tire longitudinal separation .032/.052 m. Actual floor vertices tested, no final floor.
## Evidence
{
  "status": "PASS_DIAGNOSTICS_ONLY",
  "checks": 34896,
  "invalidInputs": 12,
  "baselineR2": {
    "status": "PASS",
    "assertions": 49075,
    "curves": 11,
    "samplesPerCurve": 1001,
    "transverseLines": 4,
    "maxMirrorErrorM": 0,
    "maxMockG0M": 1.1102230246251565e-16,
    "maxMockTangentVectorDifference": 0,
    "staticCabinFrontZGapM": 0.052000000000000046,
    "staticCabinRearZGapM": 0.14200000000000013
  },
  "actualCrossPr": {
    "sideStartOldMm": 69.82120021884462,
    "sideEndOldMm": 198.68316486305534,
    "rearStartOldMm": 237.90754506740635,
    "oldEndpointGapMm": 414.0953996363639,
    "oldOverlapM": 0.4049999999999999,
    "rawRearAtSameZMaxMm": 256.6125903673154,
    "roofBvsR2MaxMm": 30.149626863362695,
    "roofUpperVsR2MaxMm": 86.02325267042626
  },
  "maxActualSideAgreementM": 1.121270291988505e-15,
  "maxActualRoofAndHoodAgreementM": 1.1102230246251565e-16,
  "maxAdaptedSeamG0M": 1.5700924586837752e-16,
  "maxAdaptedDzDerivativeError": 0.000008540744814887313,
  "sampledRearVerticalMarginAboveFullTireM": 0.07264499305924299,
  "rawSampledRearMarginM": 0.07266644480000006,
  "floors": {
    "A": {
      "triangles": 36,
      "bmin": [
        -0.7200000286102295,
        0.2549999952316284,
        -1.0199999809265137
      ],
      "bmax": [
        0.7200000286102295,
        0.30000001192092896,
        1.0399999618530273
      ],
      "thickness": 0.045,
      "frontStaticZGapM": 0.03200000000000003,
      "rearStaticZGapM": 0.052000000000000046,
      "outsideR2Z": [
        0.020000000000000018,
        0.09000000000000008
      ],
      "maxWidth": 0.72
    },
    "B": {
      "triangles": 36,
      "bmin": [
        -0.699999988079071,
        0.24500000476837158,
        -1.0199999809265137
      ],
      "bmax": [
        0.699999988079071,
        0.38999998569488525,
        1.0399999618530273
      ],
      "thickness": 0.055,
      "frontStaticZGapM": 0.03200000000000003,
      "rearStaticZGapM": 0.052000000000000046,
      "outsideR2Z": [
        0.020000000000000018,
        0.09000000000000008
      ],
      "maxWidth": 0.7
    }
  },
  "limitations": "Adapted rear is proposed, not corrected owner mesh; no owner consensus, physical seam or continuous collision proof."
}
## Remaining
Owner consensus not presumed. Physical seams, surface normals/G1, shell, mesh tessellation, moving clearance, independent Node replay open. No active geometry, R2 data, register, other department or website changes.
