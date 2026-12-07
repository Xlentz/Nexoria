# Nexoria RC13 – vollständiger Repository-Austausch (Variante 2)

Dieses Paket ist ein vollständiger Repository-Stand auf Basis des am 07.12.2026 hochgeladenen `Nexoria-main.zip`.

## Was geändert wurde

- Der GitHub-Pages-Workflow liegt ausschließlich am wirksamen Pfad `.github/workflows/deploy-pages.yml`.
- Der Workflow richtet Node.js und Python ein, installiert die Python-Validierungsabhängigkeit, führt `npm ci` und `npm test` aus und baut erst danach die App.
- Der Deployment-Sanitizer bearbeitet ausschließlich `dist/content`, also die Kopie für die Veröffentlichung. Die Quelldaten unter `public/content` bleiben unverändert.
- Im öffentlichen Build bleiben unter `content/` ausschließlich `registry/category-registry.json` und die zwölf Laufzeitdateien `tasks.json` erhalten.
- Aus jeder Laufzeitdatei werden alle Datensätze entfernt, deren Status nicht exakt `published` ist. Dazu gehören `reviewed`, `draft`, `retired`, fehlende und unbekannte Statuswerte.
- Redaktionelle Zusatzdateien wie QA-Berichte, Quellenregister, Claim-Mappings, Batch-Manifeste und Arbeitsdokumente werden nicht veröffentlicht.
- Die Tests prüfen ausdrücklich, dass nur `published`-Datensätze in der Deployment-Kopie verbleiben und dass redaktionelle Quelldateien im Repository unangetastet bleiben.

## Konsequenz der aktuellen Datenlage

Im hochgeladenen Quellstand befanden sich insgesamt 1.042 Datensätze: 808 `reviewed`, 34 `retired` und 200 `draft` in Batch-Arbeitsverzeichnissen. Es gab keinen Datensatz mit Status `published`.

Daher enthält der derzeitige Deployment-Build die App-Shell und das Kategorienverzeichnis, aber **keine Aufgaben**. Die App zeigt dafür vorhandene Leerzustände mit dem Hinweis an, dass noch keine redaktionell freigegebenen Aufgaben veröffentlicht sind. Es wurde kein redaktioneller Status verändert.

## Vollständiger Austausch

1. ZIP-Datei vollständig entpacken.
2. Den Inhalt des entpackten Ordners in das Repository `Xlentz/Nexoria` übernehmen und den bisherigen Repository-Inhalt ersetzen.
3. Darauf achten, dass `.github/workflows/deploy-pages.yml` tatsächlich unter `.github/workflows/` liegt. Eine Workflow-Datei im Repository-Hauptverzeichnis wird nicht als GitHub-Actions-Workflow ausgeführt.
4. Änderungen auf `main` committen und pushen.
5. In GitHub unter **Actions** den neuen Lauf abwarten. Erst ein erfolgreicher Build- und Deploy-Job bestätigt die Veröffentlichung.

Die ZIP-Datei enthält keinen `.git`-Ordner. Bei einem lokalen Austausch in einem bereits geklonten Repository den vorhandenen `.git`-Ordner nicht löschen.

## Prüfstatus dieser Paketversion

- `npm test`: 119 Python-Tests und 27 Node-Tests bestanden.
- `node --check scripts/sanitize-deployment.mjs`: bestanden.
- Deployment-Sanitizer auf einer Kopie des vollständigen `public/content` ausgeführt: 2 Batch-Verzeichnisse, 9 Batch-Manifeste und 59 redaktionelle Zusatzdateien entfernt; 842 nicht freigegebene Datensätze entfernt; 0 veröffentlichte Datensätze vorhanden.
- `npm ci` konnte in der Arbeitsumgebung nicht innerhalb des verfügbaren Zeitfensters abgeschlossen werden. Deshalb konnte `npm run build` einschließlich TypeScript-/Vite-Build hier nicht abschließend verifiziert werden.
- Es wurde nichts nach GitHub gepusht. Ein Live-Deployment und ein iPhone-Abnahmetest sind noch offen.
