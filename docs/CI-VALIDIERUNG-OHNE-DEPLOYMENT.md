# CI-Integration – Nexoria V0.6.3-alpha

## Änderungen in dieser Revision

- Den bisherigen Workflow `deploy-pages.yml` aus dem aktiven GitHub-Workflow-Verzeichnis entfernt.
- Die frühere Deployment-Konfiguration unverändert unter `docs/archived-workflows/deploy-pages.yml.disabled` archiviert.
- Einen neuen Workflow `validate.yml` integriert.
- Trigger: Push auf `main`, Pull Request gegen `main`, manueller Start.
- Berechtigungen: ausschließlich `contents: read`.
- Kein GitHub-Pages-Setup, kein Upload eines Pages-Artefakts, kein Deployment.
- `npm test` so bereinigt, dass die Python-Tests nicht doppelt ausgeführt werden.

## Pipeline

1. Checkout
2. Node.js 22
3. Python 3.12
4. Python-Abhängigkeiten
5. Content-Validator
6. Content Quality Gate
7. `npm ci`
8. `npm test`
9. `npm run build`

## Lokale Prüfungen dieser Paketrevision

| Prüfung | Ergebnis |
|---|---|
| Content-Validator | PASS – 100 Datensätze |
| Quality Gate | PASS_WITH_EDITORIAL_REVIEW – 0 Blocker, 13 Hinweise |
| Python-Tests | PASS – 12/12 |
| Adaptive-/Task-Selection-Tests | PASS – 27/27 |
| npm ci | Nicht erneut ausgeführt; Registry-Verfügbarkeit war in der bisherigen Umgebung eingeschränkt |
| TypeScript-/Vite-Build | Nicht ausgeführt; vollständige npm-Abhängigkeiten sind lokal nicht installiert |

Die GitHub-Actions-Ausführung steht noch aus. Erst ein grüner Remote-Lauf belegt `npm ci`, TypeScript und den Produktionsbuild in GitHub.

## Release-Grenzen

- Alle Pilotaufgaben bleiben `draft`.
- CI-PASS bedeutet nicht redaktionell freigegeben.
- iPhone-Regression bleibt offen.
- Ein vorhandener GitHub-Pages-Stand wird durch das Entfernen des Deployment-Workflows nicht automatisch gelöscht.
