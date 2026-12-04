# GitHub Actions – Start hier

## Ziel

Die CI-Prüfung und beide regulären Wissenswelten (Natur & Umwelt sowie Zahlen & Mathematik) sind in diesem Nexoria-Projekt integriert. Du musst keinen separaten Workflow aus dem früheren Pilotpaket mehr hineinkopieren.

## Schritte

1. Sichere dein bestehendes GitHub-Repository.
2. Entpacke dieses Paket.
3. Übertrage den Inhalt von `Nexoria/` in dein bestehendes Repository. Behalte dessen vorhandenen `.git/`-Ordner.
4. Committe die Änderungen in einen Branch und öffne einen Pull Request gegen `main`.
5. Öffne im GitHub-Repository den Tab **Actions**.
6. Wähle **Nexoria – technische Validierung (ohne Deployment)**.
7. Prüfe, ob alle Schritte grün sind.

## Geprüfte Pipeline

- Content-Validator für beide Aufgabenbestände (je 100 Aufgaben)
- Content Quality Gate für Natur & Umwelt und Zahlen & Mathematik
- `npm ci`
- Python- und Node-Tests (`npm test`)
- TypeScript-Check und Vite-Build (`npm run build`)

## Sicherheitsgrenze

Es gibt in diesem Paket keinen aktiven GitHub-Pages-Deployment-Workflow. Der CI-Workflow hat nur `contents: read` und kann keine Veröffentlichung auslösen.

Die archivierte Datei `docs/archived-workflows/deploy-pages.yml.disabled` ist inaktiv. Eine bestehende GitHub-Pages-Veröffentlichung kann trotzdem weiter erreichbar sein; deren Status muss separat im Repository geprüft werden.

Direktaufruf zum Testen der Wissenswelt Zahlen & Mathematik nach dem Build: `?world=math#wissen`.

Ein grüner CI-Lauf ist nur ein technischer Nachweis. Die redaktionelle Freigabe der Inhalte und der iPhone-Regressionstest bleiben offen.
