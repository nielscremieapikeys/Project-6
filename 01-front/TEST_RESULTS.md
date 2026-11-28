# TEST_RESULTS

Historische bronimport: negen baseline-tests geslaagd op Higgsfield. R1: lokaal opnieuw uitgevoerd tegen byte-identieke GitHub-baseline ef9b4f5f277a0f40941997a4d655317e0bd47212 met Node 22.16.0; negen bestaande plus één nieuwe front-test geslaagd. Zie REVIEW_R1.md voor metingen en volledige kandidaat-/actieve geometriehashes. Nieuwe test `node 01-front/tests/roadster-review-r1.mjs` of `npm test`. Geen PBR, foto-overlap of globale shell-interferentie gevalideerd.

R2: npm test repeated (11 scripts exit 0 including R2 diagnostic), 20 distinct shell-pair scans. 707 strict crossing triangle pairs at 004-r2/006 and 003-r3/005-r2; hood/003-r3 and hood/004-r2 105 each. Actual material adapter accepted all 7, CPU raster 8 nonempty views; original front photo hash matches. WebGL blocked, containment/self/camera calibration not validated. Diagnostic execution PASS does not mean shell acceptance PASS. See tests/review-r2-results.json.
