# Build- und Testhinweis – Nexoria V0.9.6-RC9

## Bereits ausgeführt

- Python-Integrationstests: 97/97 bestanden
- Node-Tests: 21/21 bestanden
- Content-Validierung: 842/842 Datensätze bestanden (700 Wissensaufgaben und 142 Denkaufgaben)
- ZIP-Integritätsprüfung: bestanden

## Noch offen

Die npm-Abhängigkeitsinstallation konnte in der Erstellungsumgebung nicht abgeschlossen werden (`npm ci` lief in das Ausführungszeitlimit). Das resultierende `node_modules` war unvollständig. Deshalb konnten TypeScript-Check und Vite-Produktionsbuild nicht erfolgreich nachgewiesen werden.

## Lokaler Build

Im entpackten Projektverzeichnis ausführen:

```bash
npm ci
python -m pip install -r requirements-content.txt
npm run validate:content
npm test
npm run typecheck
npm run build
npm run preview
```

`npm run build` führt TypeScript-Prüfung, Vite-Build und Service-Worker-Generierung aus.

## App-Abnahme

1. Alle sieben Wissenswelten öffnen und Stichproben bearbeiten.
2. Alle fünf Denkbereiche öffnen und Aufgaben starten.
3. Single-Choice und Freitextantworten prüfen.
4. Hinweise und Erklärungen durchspielen.
5. Lernstand speichern, Seite neu laden und Persistenz prüfen.
6. Offline-Modus nach erfolgreichem Erstladen testen.

## Inhaltsstatus

Die 142 Denkaufgaben sind im App-Pilot integriert, behalten aber den Status `draft`. Die Integration ist keine redaktionelle Freigabe. RC9 ist keine Produktionsfreigabe.
