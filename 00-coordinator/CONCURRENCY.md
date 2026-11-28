# Gelijktijdig werken — verplicht protocol

- Iedere chat heeft één werkbranch en één eigen schrijfmap. Ook tests, renders, voortgang, opdrachten en beslissingen blijven in die map. Andere mappen zijn alleen-lezen.
- Alleen de coördinator mag main bijwerken, PR's samenvoegen, het centrale goedkeuringsregister wijzigen en Higgsfield openen voor edits/deployment.
- De shared-chat werkt op parts/shared en schrijft uitsluitend shared/. Contractwijzigingen worden als PR aan de coördinator voorgelegd. Tot de merge zijn ze voorstellen, geen bindende afspraken.
- Iedere specialist leest eerst de actuele main en zijn eigen branch-head. Begin een nieuwe taak vanaf de laatste main (coördinator werkt verouderde branches veilig bij). Geen force-push, geen gelijktijdige schrijvers op dezelfde branch.
- Bij een afwijkende branch-head: stop, lees het verschil, behoud andermans werk en vraag coördinatie. Gebruik voor ref-updates expected_sha; niet blind overschrijven.
- Dien per onderdeel een PR in met part-ID, exacte bronversie, interfaceversie, bestanden, hashes, tests en renders. De coördinator controleert dat uitsluitend de toegestane map is gewijzigd. Shared-interfacewijzigingen eerst laten goedkeuren, daarna afhankelijke onderdelen hervatten.
- Coördinator verwerkt PR's één voor één, valideert op actuele main, en laat de gebruiker het onderdeel zien. Na expliciete goedkeuring wordt gemerged en gepubliceerd. Geen twee Higgsfield-deployments tegelijkertijd; controleer eerst website_status.
- De chat kan niet automatisch andere chats starten of berichten bezorgen; gebruiker opent ze en geeft de startprompt. GitHub is de overdrachtsplaats.
- Branches zijn logische afspraken, geen per-map toegangsbeveiliging. Werkchats hebben mogelijk technisch bredere rechten. Coördinator bewaakt het protocol. Branch protection is niet geverifieerd of ingericht.
