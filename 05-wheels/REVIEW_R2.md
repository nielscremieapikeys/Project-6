# 095 R2 — interface review and independent Node reproduction

Reviewed main 6935add687bb14f035bc51cadfe1a18b515ba248; own geometry baseline a6571c600b3f0aafd2f30d3a1802dfaf7fc83709. Main-only changes since ef9b4f5 are coordinator progress/intake/tasks and independent review-gate source/tests; no relevant wheel dependency changes. Concurrency R2 permits independent validation. R1 geometry, source hash, render and test retained.

## Reproduce
Use Node 22.16.0. Run `node 05-wheels/tests/095.test.mjs` on this branch. For integration, assemble a TEMPORARY read-only input directory (not a repository change) from exact Git blobs using `git show <commit>:<path>`, preserving paths, with a root package.json containing {"type":"module"}. Fetch PR heads if needed. Run `node 05-wheels/tests/095-integration-r2.mjs /path/to/temp`. The script verifies Git blob hashes before importing, so a newer unreviewed source fails closed.

| Input | Pinned commit | Path / blob |
|---|---|---|
| 139 | 748d1d14b1654e53ae0d967aae729999bce7e42b | 08-animations/parts/139.mjs / 7c6447fe1fec885aae260977b2a3f449d59cf84c |
| 027 | 93ee5db4625ae4bd60a87a39bffdc65a14c96775 | 02-side-and-doors/parts/027-candidate.js / 6b6fd4b97521603c518066549df7a38ef6a81a18 |
| 057 | e1e6966bab8c122b2a91115e11dcdd235192e8f2 | 04-rear-and-spoiler/parts/057-candidate.js / 4557d7e0a564ec1745228cb2542ff7117b54e64c |

Exact Git blobs reconstructed in a temporary local directory and verified; no copy of foreign code committed. Node executed original R1 test (28 assertions) and new R2 test (24 assertions), exit 0. New test Git blob 1d4957d0d02107a8f3a442972be8cd73f7ef6b10; SHA256 b117a41addc7b258021c86530d78907e566410e016cad71b32819b78d233468c. 122880 vertex-angle comparisons across two sides and five angles, max local/vehicle delta 7.4452e-8 m; radial drift 2.23e-16 m. Negative control detects use of vehicle pivot on local mesh without translation. 139 bindings exclude caliper spin; no caliper mesh available. Both rim buffer hashes recorded in JSON. No geometry change.

Actual 027 A/B and 057 geometry() output compared using axis-aligned bounding boxes: 027 A/B 101 mm Y / 71 mm Z gap to left rim, 37 mm Y / 7 mm Z gap to nominal tire AABB. 057 gap 156 mm Y / 1756 mm Z to front rim; this is distant rear shoulder, NOT rear wheel validation. Positive axis gap proves no static collision for those particular meshes, not wheel-arch or steering clearance. No 019–022, 061–064, 096, 107 or 109 geometry available; no actual wheel-arch, hub, brake or tire clearance asserted. No full vehicle or dynamic sweep. Existing R1 SVG is illustrative; no new photorealistic render.

## Design datums, not final geometry
Outward x positive on either side (vehicle x multiplied by side sign). 590 mm OD retained. Proposed 570 mm bead-seat nominal datum lies in radial interval, not a physical seat or standard bead size. Candidate spoke landing uses actual inner radial edge r=.276, outward x=.081–.1078. 115 mm lip face is NOT ET. For an offset sensitivity hypothesis only, mount face outward x=.025 assuming full rim centerline x=0 yields ET +25 mm; final ET and full width are null. No new 096/097 mesh. No manufacturing or measured claims.

## Cross-PR coordination
Messages posted on #11 (139), #20 (shared), #19 (front), #18 (side), #15 (rear). No agreement/approval inferred from sending a comment. Issue #6 remains open. No change outside 05-wheels/ and no merge/publication.
