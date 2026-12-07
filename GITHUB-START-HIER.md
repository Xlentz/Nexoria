# GitHub Actions – Start hier (Nexoria V0.9.6-RC11)

## Ziel

Dieses Paket enthält den vollständigen Quellstand der React-/Vite-App einschließlich sieben Wissenswelten und fünf Denkbereichen. Der Workflow validiert Inhalte, führt Tests aus und prüft TypeScript/Produktionsbuild. Er deployt nicht.

## Schritte

1. Bestehendes GitHub-Repository sichern oder einen Arbeitsbranch anlegen.
2. Dieses ZIP entpacken.
3. Den Inhalt des entpackten Projektordners direkt in den Repository-Root übernehmen. Den vorhandenen `.git/`-Ordner des Repositorys behalten; dieses ZIP enthält keinen Git-Verlauf.
4. Änderungen committen und nach `main` pushen oder einen Pull Request gegen `main` öffnen.
5. Im GitHub-Repository den Tab **Actions** öffnen.
6. Den Workflow **Nexoria – technische Validierung (ohne Deployment)** auswählen.
7. Prüfen, ob Content-Validierung, alle sieben Wissens-Quality-Gates, Tests und Build erfolgreich sind.
8. `npm run release:gate` separat ausführen; dieser Produktions-Content-Gate muss bis zur Freigabe sämtlicher ausgelieferter Aufgaben blockieren.

## Pipeline

- Content-Validierung aller sieben Wissenswelten und fünf Denkbereiche
- Redaktionell-strukturelle Quality Gates für alle sieben Wissenswelten
- `npm ci`
- Python- und Node-Tests (`npm test`)
- TypeScript-Check und Vite-Produktionsbuild (`npm run build`)

## Sicherheits- und Release-Grenze

Es ist kein aktiver GitHub-Pages-Deployment-Workflow enthalten. Der CI-Workflow besitzt nur `contents: read` und kann keine Veröffentlichung auslösen.

RC11 ist eine integrierte Testversion. Die Denkaufgaben sind weiterhin `draft`; die 100 neuen Natur-&-Umwelt-Hinweise sind redaktionelle Entwürfe. Ein grüner CI-Lauf ersetzt weder die redaktionelle Freigabe noch Browser-, iPhone-, Barrierefreiheits- und Offline-Abnahme. Der Release-Content-Gate blockiert derzeit 842 unveröffentlichte Datensätze.
