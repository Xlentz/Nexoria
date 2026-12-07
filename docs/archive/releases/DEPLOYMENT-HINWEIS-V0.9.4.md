# Deployment-Hinweis V0.9.4

Dies ist der vollständige Quellstand der Nexoria-App auf Basis V0.9.3 mit der integrierten Wissenswelt „Technik & Digitales“.

- Kategorie in Wissensnavigation ergänzt.
- 100 Draft-Aufgaben integriert.
- Quellenregister, 101 Claim-Mappings, vier Batch-Manifeste, Batch-QA und Taxonomieunterlagen enthalten.
- Service Worker und Precache-Generator berücksichtigen die neue Aufgaben-Datei.
- Content-Validator und Regressionstests um die neue Kategorie erweitert.

## Build/Deployment

Im Projektverzeichnis `npm ci` und anschließend `npm run build` ausführen. Danach `dist/` wie bisher deployen.

Die Build-Ausführung konnte in der aktuellen Arbeitsumgebung nicht abgeschlossen werden, weil die npm-Abhängigkeiten (React, TypeScript, Vite) nicht installiert werden konnten. `npm ci` lief in einen Zeitlimitabbruch. Content-Validierung sowie Python- und Node-Regressionstests wurden dagegen erfolgreich ausgeführt.
