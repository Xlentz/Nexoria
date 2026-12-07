# Release Notes – Nexoria V0.9.6-rc.2

## Neu

- Wissenswelt **Sprache & Kommunikation** in der KnowledgePage ergänzt.
- 100 Aufgaben aus Content V0.5.10 / Schema 1.4 eingebunden.
- Quellenregister, Claim-Mapping, Kompetenzregister und Alters-Reassessment als Content-Metadaten beigelegt.
- Kategorie im dynamischen Wissenswelten-Katalog und in der Lernhistorie berücksichtigt.
- Sprachaufgaben in der globalen Wiederholung falsch beantworteter Aufgaben enthalten.
- Service-Worker-Precache um die Aufgaben-Datei ergänzt.
- Content-Validierung und Tests auf die siebte Wissenswelt erweitert.
- GitHub-Actions-Validierung prüft alle sieben Wissenswelten; kein Deployment-Schritt.

## Bereinigung gegenüber V0.9.6-rc.1

- Fünf versehentliche Duplikate des Sprache-&-Kommunikation-Eintrags entfernt; genau ein Katalogeintrag bleibt.
- Redundante Precache-Einträge entfernt; die Aufgaben-Datei wird genau einmal eingetragen.
- Veralteten Hinweistext „Weitere Wissenswelten folgen“ präzisiert.
- Zusätzliche Regressionstests verhindern erneute doppelte Registrierung und doppelte Precache-Einträge.

## Unverändert

- Die sechs bestehenden Wissenswelten und ihre Content-Dateien.
- Kategorie-ID `knowledge.language-communication` und vorhandene Profil-Lernstandskategorie.
- Alle 100 Aufgaben-IDs, Aufgabeninhalte, Antwortschlüssel, Erklärungen, Kompetenz- und Topic-IDs.
- Alle 100 Aufgaben bleiben `draft`.
- Keine Altersfilterung; Schwierigkeitspräferenz sortiert weiterhin nur die Reihenfolge.
- Kein Deployment und keine Änderung am externen Repository.

## Release-Gate

Content-Validierung und automatisierte Regressionstests müssen lokal bestanden sein. TypeScript-Build, iPhone/Safari-Smoke-Test und Offline-Praxistest sind vor Produktionsfreigabe noch auszuführen.
