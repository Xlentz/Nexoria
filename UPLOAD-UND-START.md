# ZIP-Paket verwenden

1. ZIP entpacken.
2. Den Inhalt des Ordners `NEXORIA-V0.9.6-RC2-SPRACHE-KOMMUNIKATION` in das Nexoria-Projektverzeichnis übernehmen. Vorhandene Dateien durch die gleichnamigen Dateien aus diesem Paket ersetzen; keine alten Dateien aus dem Projekt entfernen, die in diesem Paket nicht enthalten sind.
3. Im Projektverzeichnis ausführen:

```bash
npm ci
npm run validate:content
npm test
npm run typecheck
npm run build
```

4. Für lokale Vorschau:

```bash
npm run preview
```

5. Die Wissensseite öffnen und kontrollieren, dass „Sprache & Kommunikation“ genau einmal erscheint und 100 Aufgaben angezeigt werden.

## Wichtig

- Das Paket ist ein Release Candidate, kein freigegebener Produktivrelease.
- Alle 100 Aufgaben bleiben `draft`. Die App lädt Draft-Aufgaben für den Pilotbetrieb; dieser Status ist kein Zugriffsschutz.
- Vor Veröffentlichung iPhone/Safari, Offline-Start und Lernfortschritt testen.
- Die bestehende automatische Deployment-Konfiguration wurde nicht verändert; ein Push in einen Branch kann je nach Repository-Konfiguration eigene Workflows auslösen.
