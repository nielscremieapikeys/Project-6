# Vervolgwerk — definitieve gebruikersgoedkeuring, R3

Datum: 2026-11-28. De gebruiker heeft zijn eerdere woord 'voorlopig' verduidelijkt: de negen getoonde kandidaten zijn definitief door de gebruiker goedgekeurd, met een latere herbeoordeling mogelijk. Zie USER_APPROVALS_R1.json voor de exacte gepinde PR-heads. Het latere bekijken is geen voorwaarde voor de huidige gebruikersgoedkeuring. Dit is geen technische vrijgave, geen variantkeuze of toestemming voor merge/activatie. APPROVALS.json behoudt 5 actieve vergrendelde onderdelen; 13 unieke onderdeel-ID's hebben gebruikersgoedkeuring, inclusief 004 dat al was geteld. Shared en 150 vallen buiten het akkoord.

## Uitvoering per afdeling

| Afdeling | Bestaande PR | Concrete R3-opdracht |
|---|---|---|
| 01-front | #19 | Diagnoseer de strikte shell-kruisingen (002/003-r3 105; 003-r3/005-r2 707; 004-r1/006 517; 002/004-r2 105; 004-r2/006 707). Onderscheid bedoelde contact/overlap van werkelijk ongewenste interferentie met reproduceerbare geometrische bewijsstukken. Behoud actieve 001–005 byte-identiek. Eventuele herstelvoorstellen uitsluitend als afzonderlijke niet-actieve kandidaten, geen stille wijzigingen. |
| 02-side-and-doors | #18 | Verifieer 027 A/B tegen de exacte 057 Shared R2-bron en 043-interface; werk IF-04 deur/glasgrens en voorlopige bewegingsvrijloop uit. Rapporteer analytische en tessellatie-afwijkingen afzonderlijk. Geen variantkeuze. |
| 03-roof-and-glass | #17 | Verifieer beide 043-contouren tegen 002 en 027, concretiseer A-stijl/glas/door-interface met 02 en Shared. Benoem cowl-overgang en ontbrekende werkelijke glasplaat; geen variantkeuze. |
| 04-rear-and-spoiler | #15 | Behoud 057-alternatieven; verifieer laatste 027/057-naad, tessellatie, oppervlaktenormalen en voorgestelde achterwielvrijloop. Shared R2 is analytisch compatibele studie, sideR1 is geen automatisch gekozen alternatief. |
| 05-wheels | #14 (draft) | Behoud 095 en valideer met 139 op werkelijke bron; specificeer voorlopige hub-/rem-/bead-seat-/offset- en wielkastenveloppen met Shared en 08. Onbekende maten blijven hypotheses/null; geen definitieve clearanceclaim. |
| 06-interior | #13 | Prioriteit: 113 A/B cabinegrenzen in overleg met Shared/02/03 afstemmen; verklaar Z-verschillen 20/90 mm en halfbreedte A 20 mm. Lever reproduceerbare tests en kandidaatvarianten; geen variantkeuze. |
| 07-materials | #12 | Vergelijk opt-in 128 met de bestaande shader op werkelijke goedgekeurde geometrie; documenteer kleur-/normaal-/lichtcondities, GPU/rendererbeperkingen en regressietests. Geen actieve shader vervangen. |
| 08-animations | #11 | Verifieer 139/095 op gepinde bronnen inclusief wheel pivots, onafhankelijk links/rechts en vrijloopstudie met 05. Maak dynamische beperkingen expliciet. Geen definitieve hub/rem- of rendererbinding. |
| 09-assembly | #16 | Actualiseer afzonderlijke niet-actieve studie-inventaris met de laatste PR-heads en definitieve gebruikersstatus met herbeoordeling mogelijk; reproduceer hash-, schema- en compatibiliteitsgates. Geen wijziging aan actief register of productieassemblage. |
| Shared | #20 | Coördineer IF-04, IF-05, IF-08 en dynamische enveloppen met betrokken eigenaren; lever gepinde cross-PR tests en contractvoorstellen, inclusief vloergrensafspraak. Geen automatische activering van R2.1 of nieuwe contracten. |

## Gemeenschappelijke beperkingen
- Lees actuele main, JOINT_REVIEW_R1_R21.md, CONCURRENCY.md, WORK_RELEASE_R1.md en de laatste eigen PR-reactie. Gebruik uitsluitend je eigen branch en hoofdmap; andere afdelingen read-only.
- Voer daadwerkelijk tests uit en leg bronrefs, hashes, meetresultaten en beperkingen vast. Houd bestaande kandidaatversies reproduceerbaar; zichtbare wijzigingen als afzonderlijke nieuwe kandidaatrevisie, zonder de gebruikersgoedkeuring automatisch over te dragen.
- Werk de bestaande PR bij; geen force-push, geen merge, geen wijzigingen aan main, andere afdelingen of Higgsfield. Geen wijziging aan bestaande goedgekeurde modellen, definitieve registraties of variantselecties. Start geen volgend definitief onderdeel; de vervolgopdracht betreft de huidige kandidaten en hun interfaces.
- De coördinator beoordeelt de resultaten en bepaalt daarna de volgende vrijgave. De bestaande gebruikersgoedkeuring hoeft voor ongewijzigde beoordeelde snapshots niet opnieuw te worden gevraagd. Technische vrijgave, open variantkeuze en eventuele gewijzigde revisies blijven afzonderlijke beslissingen; geen activatie zonder coördinatorvrijgave.
