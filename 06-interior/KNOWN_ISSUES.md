# KNOWN_ISSUES

113: IF-08 echte cabinegrenzen, vloer-/accupakketruimte, rails, dak/glas, dynamische deur- en wielkastvrijloop ontbreken. Alleen mock overlap; geen echte mesh- of ergonomievalidatie. Zie 113-R1.md en issue #5.

R3: R2/R2.1 vloerhoogteconflict; R2-top kandidaten schenden mock base met 45/65 mm. Actuele owner 027/043 verschillen van oudere Shared canonical curves. Echte ondervloer, deur/dak/glas, rails, sweep ontbreken. Cross-PR overleg gevraagd #20/#18/#17. Geen technische lock.

R4: 114 rail/vehicle position/headrest/occupant/headroom and physical sill/roof remain unknown; no clearance claim. R2-top base conflicts preserved (45/65 mm); 12 illustrative trials only. Raw seat hash differs across V8 runtime versions, quantized fingerprint matches; don't treat raw byte hashes across runtime versions as equivalent. IF08 coordination #20/#18/#17.
