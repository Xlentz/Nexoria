# GitHub-Integrationshinweis – Nexoria V0.6.4-alpha

## Zweck

Dieses Paket integriert die technische CI-Validierung direkt in den vorhandenen Nexoria-Projektstand. Es ist weiterhin ein Alpha-Release-Kandidat und keine Produktionsfreigabe.

## Übernahme in das GitHub-Repository

1. Vorhandenen Repository-Stand sichern.
2. ZIP entpacken und den Inhalt des Ordners `Nexoria/` in das bestehende Repository übernehmen.
3. `.github/workflows/validate.yml` muss exakt an diesem Pfad liegen.
4. Vorhandene `.git/`-Metadaten des lokalen Repositorys **nicht** ersetzen oder hochladen.
5. `node_modules/` und `dist/` nicht hochladen.
6. Änderungen in einen Branch pushen und einen Pull Request gegen `main` öffnen. Alternativ nach eigener Prüfung direkt auf `main` pushen.
7. Unter **GitHub → Actions** den Lauf „Nexoria – technische Validierung (ohne Deployment)“ prüfen.

## Was der Workflow macht

- Content-Validator
- Content Quality Gate
- `npm ci`
- Python- und Node-Test-Suite über `npm test`
- TypeScript-Prüfung und Vite-Produktionsbuild über `npm run build`

Der Workflow veröffentlicht nichts und benötigt keine Pages- oder Deployment-Berechtigungen.

## Veröffentlichungsgrenze

Die Natur-&-Umwelt-Aufgaben und die 100 Mathematik-Aufgaben stehen weiterhin auf `draft`. `draft` ist kein Zugriffsschutz: Dateien im Verzeichnis `public/` sind bei einer aktiven GitHub-Pages-Veröffentlichung öffentlich abrufbar.

Die Mathematik-Pilotwelt ist in der Wissensseite auswählbar und über `?pilot=1&world=math#wissen` direkt aufrufbar.

Die frühere automatische Pages-Pipeline wurde deaktiviert und unter `docs/archived-workflows/deploy-pages.yml.disabled` archiviert. Eine bereits bestehende Pages-Veröffentlichung wird durch diese Änderung nicht automatisch gelöscht. Vor einem späteren Go-live sind Pages-Status, öffentliche Datenzugänglichkeit, redaktionelle Freigabe und iPhone-Regression separat zu prüfen.
