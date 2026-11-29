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
