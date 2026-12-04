# CI-Integrationsrevision – Nexoria V0.6.3-alpha

## Integriert

- Validierungsworkflow `.github/workflows/validate.yml` für Push auf `main`, Pull Requests gegen `main` und manuellen Start.
- Minimale Workflow-Berechtigung `contents: read`.
- Content-Validierung, Quality Gate, Python-/Node-Tests und Produktionsbuild.
- Keine Pages-Konfiguration, kein Pages-Artefakt und kein Deployment.
- Bisherigen Pages-Workflow unter `docs/archived-workflows/deploy-pages.yml.disabled` archiviert.
- Doppelte Ausführung der Python-Test-Suite aus dem `npm test`-Skript entfernt.

## Lokal nachgewiesen

- Content-Validator: PASS (100 Datensätze).
- Quality Gate: PASS_WITH_EDITORIAL_REVIEW (0 Blocker, 13 Hinweise).
- Python-Tests: 12/12 PASS.
- Adaptive-/Task-Selection-Tests: 27/27 PASS.

## Noch nicht nachgewiesen

- `npm ci` in einer frischen Umgebung.
- TypeScript-/Vite-Produktionsbuild.
- Remote-Ausführung in GitHub Actions.
- Redaktionelle Freigabe und iPhone-Regression.

## Sicherheits- und Freigabehinweis

Das Entfernen des aktiven Deployment-Workflows löscht keine bereits veröffentlichte GitHub-Pages-Version. Bestehende Pages-Einstellungen und eine mögliche veröffentlichte Version müssen im Repository separat geprüft werden. Die Inhalte bleiben `draft`.
