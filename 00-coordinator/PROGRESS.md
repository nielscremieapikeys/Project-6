# Nieuwe reconstructie

- 0/150 ontwikkeld, 0/150 gebruikersgoedgekeurd, 0/150 technisch actief.
- Fase P0: 6 originele referenties, 113 voorlopige aanduidingen, 6 afzonderlijke geannoteerde SVG's en beeldverhoudingen in ATLAS.json.
- Oude modellen uitsluitend historisch; geen nieuwe productieactivatie.

## Supplemental reference atlas V2
- 16 supplied 360-degree frames indexed and stored under `shared/references/angle-atlas-v2/`.
- 263 hand-traced features, 1,220 projected image-space line segments, 1,001 projected corner records, 46 cross-view feature keys.
- Includes 16 neutral-background cut-outs, 16 annotated measurement sheets, 16 angle-detail sheets, source PNGs, central JSON and CSV exports.
- This is supplemental visual evidence only. The six original user photographs remain primary. No new 3D parts, approvals or active locks are created by this import.

## Component visibility atlas V3
- Prepared 16 enlarged neutral-background full-car views.
- Prepared 16 per-view component visibility sheets with enlarged detail crops.
- Prepared 247 individual feature crops covering 45 distinct feature IDs; the 263 original traces include 16 overall silhouettes.
- Package contains the original 360 frames, neutral-background cut-outs, central JSON/CSV feature index, and V2 measurement JSON/CSV registers.
- The canonical V3 assets are committed directly to `shared/references/component-visibility-v3/` on `main`: 16 enlarged views, 16 component sheets, 247 feature crops, 16 source frames, 16 neutral cut-outs, contact sheet, JSON/CSV indexes and checksums. The ZIP download remains optional; departments do not need it.
- Visibility/framing enhancement only. Source cut-outs are 354×257 px; upscaling does not add detail. No new geometry, approvals, or active locks created. Hidden/occluded interior and underbody parts remain unsupported by this exterior-only atlas.

## Roadster Lab — V3 review interface update
- The existing Higgsfield page `/roadster-front-test` has been updated with a separate V3 browser: 16 enlarged vehicle views, 16 component sheets, 247 feature crops, 45 searchable feature IDs, cross-angle comparison and an enlarged detail viewer.
- The six original annotated photographs and the right-hand 150-part inventory are preserved.
- Website display assets: 312 WebP images (13.37 MB), with JSON/CSV measurement and index files. Canonical source assets remain in the Project-6 GitHub reference atlas.
- Local browser regression checks passed for the original six-photo atlas, 113 annotations, 150-part inventory, V3 frame/feature/crop counts, filters, detail viewer, and desktop/mobile overflow; no browser JavaScript errors observed.
- Higgsfield `website_status` now reports `deployed` for `https://bayside-open-world.higgsfield.app`. The review route is `/roadster-front-test`. An unauthenticated browser check redirects to Higgsfield sign-in, so live content was not independently inspected without the user's session; the same page passed local browser regression checks.
- No production geometry, part approvals, active locks or department work were changed.

## 2026-11-29 — P0 V3 central review and integration

All ten department reference submissions are integrated into `main`: #24 Front, #26 Side & Doors, #31 Roof & Glass, #32 Rear & Spoiler, #28 Wheels, #29 Interior, #25 Materials, #27 Animations, #33 Assembly and #30 Shared. Merge confirmations received from GitHub. Original submissions comprise 290 changed-file entries; the coordinator repaired four existing Assembly files before merging.

- Central review checked department file paths, common baseline `312aac3bf3e75705f8eeefaa00a7044194f10486`, reported tests and catalogue coverage. Existing root-level Interior/Assembly folders and Shared folder retained; other departments retain their submitted `rebuild/` paths. No canonical reference image edits or geometry activation.
- Assembly #33: repaired malformed CSV, broken validator field references, missing global observation data and incorrect original-photo provenance; integrated Shared's provisional part-specific crosswalk while retaining prior candidate associations for traceability. 150 exact catalogue IDs, 45 global feature IDs, 247 unique observations, 16 frames, 6/6 original Git blob matches, 10/10 central JS validation groups passed. Node replay not independently executed in a full clone.
- Reference integration is not final approval. Department-reported test results were read, not all rerun independently. GitHub combined commit status checks returned no reported statuses for the first nine department heads. Full local source-hash/test replay and remaining individual crop visual audits are open.
- V2/V3 are supplemental uncalibrated views; equivalence with the older missing 360-masterprompt image set is unproven. Original six photos take precedence. V3 manifest uses escaped newline separators and retains an archive README checksum exception; no canonical source edits made.
- Open evidence: interior, spoiler mechanism and underbody, calibrated physical dimensions, true panel boundaries and hidden interfaces. No P1 release issued. No production model, user approval, activation or active lock changed: 0/150 developed, 0/150 approved, 0/150 active.

## 2026-11-29 — P1-A explicitly released
- User authorized starting P1. See `WORK_RELEASE_P1.md` for assignments and review gates for all ten departments.
- `shared/p1/DATUM_CONTRACT.json` freezes only a common provisional working convention, not a physical dimension approval or interface lock. 10/10 arithmetic datum checks passed.
- `shared/p1/create_datum_guides.py` supplies a reproducible Blender guide-scene generator (22 non-production guide objects); Blender execution/render inspection not performed in this connector session. No `.blend` output is claimed.
- Fresh p1/* branch policy; P0 evidence remains immutable. Interior details and spoiler mechanism remain blocked. No candidate part has yet been verified, so 0/150 developed, 0/150 approved, 0/150 active.
