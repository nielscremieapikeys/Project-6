# KNOWN_ISSUES

113: IF-08 echte cabinegrenzen, vloer-/accupakketruimte, rails, dak/glas, dynamische deur- en wielkastvrijloop ontbreken. Alleen mock overlap; geen echte mesh- of ergonomievalidatie. Zie 113-R1.md en issue #5.

R3: R2/R2.1 vloerhoogteconflict; R2-top kandidaten schenden mock base met 45/65 mm. Actuele owner 027/043 verschillen van oudere Shared canonical curves. Echte ondervloer, deur/dak/glas, rails, sweep ontbreken. Cross-PR overleg gevraagd #20/#18/#17. Geen technische lock.

R4: 114 rail/vehicle position/headrest/occupant/headroom and physical sill/roof remain unknown; no clearance claim. R2-top base conflicts preserved (45/65 mm); 12 illustrative trials only. Raw seat hash differs across V8 runtime versions, quantized fingerprint matches; don't treat raw byte hashes across runtime versions as equivalent. IF08 coordination #20/#18/#17.

R5: true IF08 sill/firewall/roof inner/rails and occupant packaging unknown. Actual 027/028/043/044 only; 24 pairs AABB diagnostic separation. 45/65mm R2-top mock-base conflict persists. Historical 114 and 028B raw V8 differences reproduced as evidence vs current native, no cause or replacement of authoritative hashes. #17/#18/#20 contacted.
