# GitHub – Start hier (Nexoria RC13)

## Vollständiger Repository-Austausch

1. ZIP vollständig entpacken.
2. Den **Inhalt** des entpackten Ordners direkt in den Root des Repositorys `Xlentz/Nexoria` auf Branch `main` übernehmen. Nicht den umschließenden Ordner als Unterordner hochladen.
3. Den vorhandenen Git-Verlauf (`.git/`) nicht löschen. Dieses ZIP enthält keinen Git-Verlauf.
4. Sicherstellen, dass der versteckte Pfad `.github/workflows/deploy-pages.yml` mit übernommen wird.
5. Den bisherigen Repository-Inhalt vollständig ersetzen, committen und nach `main` pushen.

## Workflow

Der Workflow `Deploy Nexoria to GitHub Pages` führt aus:

1. Python 3.12 und Node.js 22 einrichten
2. Python-Validierungsabhängigkeiten und npm-Abhängigkeiten installieren
3. `npm test` (119 Python- und 31 Node-Tests)
4. `npm run build` (TypeScript, Vite, Deployment-Sanitizer, Service Worker)
5. `dist/` auf GitHub Pages veröffentlichen

Der Build wird bei jedem Push auf `main` und bei manuellem Workflow-Start ausgeführt.

## Deployment-Modi

- **Normalbetrieb:** nur `published`-Aufgaben werden ausgeliefert. Nicht freigegebene Datensätze bleiben im Repository, werden aber aus `dist/` entfernt. Da derzeit 0 Aufgaben `published` sind, enthält die Veröffentlichung nur die App-Shell.
- **Temporärer Testbetrieb:** Workflow manuell starten und `include_test_content = true` wählen. Dann werden genau zehn mit `[TEST]` markierte Testaufgaben aus `test-content/` eingebunden. Nach dem Test erneut mit `false` deployen.

## Wichtige Grenze

Ein grüner Workflow bestätigt den technischen Build und das Deployment, aber keine redaktionelle Freigabe. Die 808 `reviewed`-Datensätze werden nicht automatisch auf `published` gesetzt. Die 34 `retired`-Datensätze bleiben inaktiv.
