# Synchronisatie en review

GitHub is centrale werkruimte. Higgsfield heeft een afzonderlijke bronrepo en is niet automatisch gekoppeld. Importbasis: 3ffe38c3c570fd44241055e683b6c64506c921ae.

Mapping: 01-front/parts/<model>.js → app/public/roadster-parts/<model>.js. Andere afdelingen volgen later door coördinator vastgelegde mappings. 01-front/parts/approvals.json is bronmomentopname; 00-coordinator/APPROVALS.json is centraal coördinatieregister. Bij goedkeuring beide gecontroleerd bijwerken. Tests liggen in 01-front/tests/ met aangepaste relatieve paden.

Workflow: specialist schrijft uitsluitend eigen branch, maakt PR naar main met onderdeel, render, tests, interfaceversie. Coördinator controleert diff en SHA, neemt kandidaat over in Higgsfield reviewviewer zonder bestaande goedgekeurde mesh te wijzigen. Na expliciete gebruikersgoedkeuring merge en update beide registers. Publicatie alleen door coördinator; geen directe wijzigingen vanuit specialistische chats. Controleer actuele branch-head vóór elke overdracht, geen force push. Reviewwebsite https://bayside-open-world.higgsfield.app/roadster-front-test

Status: handmatige overdracht beschreven; nog geen automatische deploy-koppeling. Geen wijziging aan live website uitgevoerd tijdens deze import.
