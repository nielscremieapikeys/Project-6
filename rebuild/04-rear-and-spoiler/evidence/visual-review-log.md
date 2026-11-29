# Visual review log

- Original six photos visually inspected: front, side, rear-quarter, doors-open, top and rear. All six original annotation SVGs and ATLAS.json read.
- All 16 V3 overview views inspected. Component sheets for frames 08–13 and 16 visually inspected. Component-sheet retrieval for frames 06–07 and 14–15 returned empty binary content through the connector; all department-relevant crop files in those frames were opened individually.
- 115 department-relevant crop instances reviewed: frames 02–07 and 14–15 via individual crops; frames 08–13 via component sheets; frame 16 as contextual sheet. Exact crop paths, feature IDs, frame numbers, Git blob SHAs and SHA-256 values are in `evidence/evidence-matrix.json`.
- V2 measurement and angle-detail sheets inspected for frames 03–16 where rear-side/rear-quarter/rear views occur. Frame 02 shoulder/sill crops also inspected.
- The live website route reports deployed, but the connected browser tab exposed cached six-photo atlas/inventory text and not the V3 section. Canonical V3 GitHub sources were used; V3 website UI was not independently reloaded. No website modification was made.
- **Reference provenance caveat:** current `00-coordinator/WORK_RELEASE_P0.md` explicitly says the 16 images from the older 360-masterprompt are missing. The V2/V3 repository package does contain 16 supplemental camera frames and overview images. Their equivalence to the missing masterprompt originals is not proven, so they are not treated as replacements pending coordinator confirmation.
