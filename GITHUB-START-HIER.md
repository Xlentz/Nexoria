# GitHub Actions – Start hier (Nexoria V0.9.6-RC9)

## Ziel

Dieses Paket enthält den vollständigen Quellstand der React-/Vite-App einschließlich sieben Wissenswelten und fünf Denkbereichen. Der Workflow validiert Inhalte, führt Tests aus und prüft TypeScript/Produktionsbuild. Er deployt nicht.

## Schritte

1. Bestehendes GitHub-Repository sichern oder einen Arbeitsbranch anlegen.
2. Dieses ZIP entpacken.
3. Den Inhalt des entpackten Projektordners direkt in den Repository-Root übernehmen. Den vorhandenen `.git/`-Ordner des Repositorys behalten; dieses ZIP enthält keinen Git-Verlauf.
4. Änderungen committen und nach `main` pushen oder einen Pull Request gegen `main` öffnen.
5. Im GitHub-Repository den Tab **Actions** öffnen.
6. Den Workflow **Nexoria – technische Validierung (ohne Deployment)** auswählen.
7. Prüfen, ob Content-Validierung, Tests und Build erfolgreich sind.

## Pipeline

- Content-Validierung aller sieben Wissenswelten und fünf Denkbereiche
- Qualitätsprüfungen für Natur & Umwelt und Zahlen & Mathematik
- `npm ci`
- Python- und Node-Tests (`npm test`)
- TypeScript-Check und Vite-Produktionsbuild (`npm run build`)

## Sicherheits- und Release-Grenze

Es ist kein aktiver GitHub-Pages-Deployment-Workflow enthalten. Der CI-Workflow besitzt nur `contents: read` und kann keine Veröffentlichung auslösen.

RC9 ist eine integrierte Testversion. Die Denkaufgaben sind weiterhin `draft`. Ein grüner CI-Lauf ersetzt weder die redaktionelle Freigabe noch Browser-, iPhone- und Offline-Abnahme.
