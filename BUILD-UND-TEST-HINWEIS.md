# Build- und Testhinweis – V0.9.5

## Bereits ausgeführt
- Offizieller Nexoria-Schema-Validator für alle sechs eingebundenen Wissenskategorien: PASS
- Sport & Bewegung Quality Gate: PASS_WITH_EDITORIAL_REVIEW, 0 Blocker, 13 Hinweise
- Python-Integrationstests: 24/24 bestanden
- Adaptive-/Task-Selection-Node-Tests: 10/10 bestanden

## Noch offen
Der Produktionsbuild und TypeScript-Check konnten in dieser Umgebung nicht abgeschlossen werden: `npm ci` lief in das Ausführungszeitlimit; das resultierende `node_modules` war unvollständig. Deshalb wurde es nicht in das ZIP übernommen und `npm run typecheck` / `npm run build` sind ausdrücklich nicht als bestanden ausgewiesen.

## Lokaler Build
Im entpackten Projektverzeichnis ausführen:

```bash
npm ci
npm run typecheck
npm test
npm run validate:content
npm run quality:sport
npm run build
```

Danach `dist/` lokal über `npm run preview` testen. Für die App-Live-Prüfung insbesondere:
1. Wissen öffnen und die Karte „Sport & Bewegung“ prüfen.
2. 100 Aufgaben werden angezeigt.
3. Single-Choice- und Matching-Aufgaben durchspielen.
4. Ergebnis speichern, Seite neu laden und Lernfortschritt prüfen.
5. Offline-Modus testen: Aufgaben-Datei muss aus dem Service-Worker-Cache verfügbar bleiben.

## Inhaltsstatus
Alle 100 Sport-Aufgaben bleiben `draft`. Die App-Integration stellt sie zur vereinbarten Nutzerprüfung bereit; sie veröffentlicht oder redaktionell genehmigt keine Aufgabe.
