# Missing data and interfaces

## Global
- Calibrated camera intrinsics/extrinsics, lens distortion and scale datum.
- Original right-side profile and right rear-quarter photos.
- Closed-door/closed-window reference.
- Glass/trim material boundaries; physical dimensions and hidden surfaces.

## 043 — Voorruitcontour
- Confidence: medium voor 2D-contour; laag voor 3D-vorm
- Hidden: Glasdikte, afdichting, verborgen onderste hoeken, binnenzijde.
- Missing: Gekalibreerde camera/scale; Fysieke breedte/hoogte/rake; Exacte bonding/seal en 045/046 overlap
- Candidate adjacent IDs (no seam accepted): 044, 045, 046, 002

## 044 — Voorruitoppervlak
- Confidence: medium voor zichtbare glaszone; laag voor surface shape
- Hidden: Binnenzijde, optische dikte, seals, verborgen cowl-overlap.
- Missing: Glascurvature/normals; Dikte/transmissie/reflectie; Fysieke rake en diepte
- Candidate adjacent IDs (no seam accepted): 043, 045, 046, 002, 051

## 045 — Linker A-stijl
- Confidence: medium voor silhouetlijn; laag voor doorsnede
- Hidden: Stijlbinnenzijde, versteviging, seals, A-stijlvoet.
- Missing: Fysieke dikte/breedte; Binnen-/buitenprofiel; Glasrubber en cowl-overlap
- Candidate adjacent IDs (no seam accepted): 043, 044, 047, 053, 002

## 046 — Rechter A-stijl
- Confidence: medium voor aanwezigheid; laag voor profiel/spiegeling
- Hidden: Binnenprofiel, seals, stijlvoet en gesloten deurglasrand.
- Missing: Originele rechter zijfoto; Fysieke breedte/dikte; Asymmetrie links/rechts
- Candidate adjacent IDs (no seam accepted): 043, 044, 048, 054, 002

## 047 — Linker zijruit
- Confidence: medium voor onderrand; laag voor volledige omtrek
- Hidden: Boven-/voor-/achterrand buiten trace, seals, verborgen deurframe.
- Missing: Volledige glasomtrek; Glasdikte/curvature; Gesloten deurpositie
- Candidate adjacent IDs (no seam accepted): 045, 049, 053, 035

## 048 — Rechter zijruit
- Confidence: medium voor V3 onderrand; laag voor volledige contour
- Hidden: Bovenrand, gesloten deurframe, seals, verborgen glasoppervlak.
- Missing: Originele rechter zijfoto; Volledige omtrek; Glaswelving/dikte
- Candidate adjacent IDs (no seam accepted): 046, 050, 054, 036

## 049 — Linker achterste zijruit
- Confidence: medium voor taper; laag voor paneelgrens
- Hidden: C-stijl, seals, binnenzijde en glas-/trimoverlap.
- Missing: Exacte glas-/trimgrens; Rechterflank primaire referentie; Fysieke rake/curvature
- Candidate adjacent IDs (no seam accepted): 047, 052, 053, 055, 057

## 050 — Rechter achterste zijruit
- Confidence: medium voor V3 zichtbaarheid; laag voor originele corroboratie
- Hidden: C-stijl, seals, binnenzijde en verborgen paneelranden.
- Missing: Originele rechter zij-/quarterfoto; Volledige contour; Glasdikte/curvature
- Candidate adjacent IDs (no seam accepted): 048, 052, 054, 056, 058

## 051 — Dakglas
- Confidence: laag; geen unieke feature-ID of bevestigde glasgrens
- Hidden: Paneelranden, seals, dakconstructie onder glas.
- Missing: Unieke dakglas-ID ontbreekt; Volledige omtrek; Glas versus donkere lak/reflection
- Candidate adjacent IDs (no seam accepted): 044, 052, 053, 054

## 052 — Achterruit
- Confidence: medium voor zichtbare zone; laag voor exacte perimeter
- Hidden: Onderste glasrand, seals, binnenzijde en achterdekoverlap.
- Missing: Exacte glasrand/split; Glasrake/curvature; GLASS-REAR frames 10/11 consistentie
- Candidate adjacent IDs (no seam accepted): 049, 050, 051, 055, 056, 067

## 053 — Linker zilveren dakrand
- Confidence: laag; materiaal-/randinterpretatie open
- Hidden: Trimonderzijde, bevestiging, seam en materiaalgrens.
- Missing: Trim versus reflectie/lak; Exacte begin/eindpunten; Dwarsdoorsnede/dikte
- Candidate adjacent IDs (no seam accepted): 045, 047, 049, 055, 057

## 054 — Rechter zilveren dakrand
- Confidence: laag; geen originele rechter zijprofiel
- Hidden: Trimonderzijde, bevestiging, seam en verborgen randen.
- Missing: Originele rechter zijfoto; Trim versus reflectie/lak; Exacte contour/dikte
- Candidate adjacent IDs (no seam accepted): 046, 048, 050, 056, 058

## 055 — Linker overgang naar achterdek
- Confidence: medium voor silhouet; laag voor seampositie
- Hidden: Dekonderzijde, paneeloverlap, bevestiging, glasafdichting.
- Missing: Exacte deknaad; Surface continuity/diepte; Fysieke tangent/hoek
- Candidate adjacent IDs (no seam accepted): 049, 052, 053, 057, 067, 068

## 056 — Rechter overgang naar achterdek
- Confidence: medium voor V3 silhouet; laag voor seam/3D-vorm
- Hidden: Dekonderzijde, afdichting, verborgen paneelranden.
- Missing: Originele rechter quarter/zijfoto; Exacte deknaad; Fysieke tangent/diepte
- Candidate adjacent IDs (no seam accepted): 050, 052, 054, 058, 067, 069

