# Nexoria RC13 – vollständiger Repository-Austausch

Dieses ZIP ist für einen vollständigen Austausch des Repository-Inhalts auf dem Branch `main` vorgesehen.

## Enthalten

- vollständiger React-/TypeScript-/Vite-Quellcode unter `src/`
- Inhalte und redaktionelle Quelldaten unter `content/`
- öffentliche Runtime-Dateien unter `public/`
- GitHub-Pages-Workflow unter `.github/workflows/deploy-pages.yml`
- Python- und Node-Regressionstests
- isolierter Testcontent mit genau 10 ausdrücklich markierten Aufgaben
- Deployment-Sanitizer, der ausschließlich `published`-Aufgaben und bei manuellem Testlauf die 10 Manifest-gelisteten `[TEST]`-Aufgaben ausliefert
- zusätzliche Import-Auflösungstests, damit fehlende relative Quelldateien vor dem TypeScript-Build erkannt werden

## Vollständiger Austausch auf GitHub

1. ZIP vollständig entpacken.
2. Den **Inhalt** des entpackten Ordners in das Repository `Xlentz/Nexoria` auf `main` übernehmen. Nicht den umschließenden Ordner `Nexoria-main` als Unterordner hochladen.
3. Sicherstellen, dass `.github/workflows/deploy-pages.yml` mit hochgeladen wird. Bei einer Weboberfläche muss der versteckte Ordner `.github` ausdrücklich mit enthalten sein.
4. Den bisherigen Repository-Inhalt vollständig ersetzen und committen.
5. Den Workflow `Deploy Nexoria to GitHub Pages` öffnen.

## Deployment-Modi

### Normales Deployment

Ein Push auf `main` oder ein manueller Workflow-Lauf mit `include_test_content = false` veröffentlicht die App-Shell und ausschließlich Aufgaben mit Status `published`. Nicht veröffentlichte Aufgaben bleiben im Repository, werden aber aus dem Deployment entfernt.

### Temporärer iPhone-Test

Für einen gezielten Lernfortschrittstest den Workflow manuell über `workflow_dispatch` starten und `include_test_content = true` setzen. Vor dem Build werden genau die zehn Testaufgaben aus `test-content/manifest.json` in eine Arbeitskopie unter `public/content` eingefügt. Die Quelldateien unter `content/` werden nicht verändert.

Nach dem Test den Workflow erneut mit `include_test_content = false` starten. Dadurch werden die Testaufgaben aus dem öffentlichen Deployment entfernt.

## Technische Prüfungen

Vor dem Build führt der Workflow `npm test` aus. Enthalten sind:

- 119 Python-Tests
- 31 Node-Tests, einschließlich Auflösung aller relativen Imports unter `src/`

Der Build führt anschließend `tsc --noEmit`, Vite und die Deployment-Bereinigung aus.

**Einschränkung dieser Paketübergabe:** Der vollständige `npm ci`-Installationsschritt und der TypeScript-/Vite-Build konnten in der Erstellungsumgebung wegen eines Installations-Timeouts nicht lokal abgeschlossen werden. Diese beiden Schritte müssen daher im GitHub-Actions-Lauf verifiziert werden. Es wird kein erfolgreicher Deployment-Status vorweggenommen.
