# Integrationstestplan V0.5.0

1. App startet und lädt 100 Datensätze aus dem Pilotpfad.
2. Jeder Datensatz enthält `topicId` und `competenceId`.
3. Antwort wird mit dem korrekten `topicId` gespeichert.
4. Acht gute Ergebnisse in `nature.animals` dürfen nur das Profil `nature.animals` verändern.
5. Das Profil `nature.climate-weather` bleibt unverändert.
6. Offene Fehlerwiederholungen sind themenbezogen.
7. Bestehende Legacy-Ergebnisse ohne `topicId` bleiben erhalten und beeinflussen keine neue Themenanpassung.
8. Reset löscht beide Profilstores und alle Lernereignisse.
