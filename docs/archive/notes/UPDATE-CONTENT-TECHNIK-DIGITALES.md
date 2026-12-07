# Technik & Digitales in der App aktualisieren

Die Wissenswelt ist unter **Wissen → Technik & Digitales** eingebunden.

## Dateien

- Kanonische Bearbeitung: `public/content/knowledge/technik-digitales/batches/<batch>/tasks.json`
- App-Ladedatei: `public/content/knowledge/technik-digitales/tasks.json`
- Quellen: `SOURCE-REGISTER.json` und `SOURCE-CLAIM-MAPPING.json`
- Batch-Mappings: in jedem jeweiligen Batch-Ordner `SOURCE-CLAIM-MAPPING.json`

## Update-Ablauf

1. Im passenden Batch-Ordner die Aufgaben und das zugehörige Claim-Mapping bearbeiten.
2. Im Projektordner `npm run sync:technology-digital` ausführen.
3. `npm run validate:content` und `npm test` ausführen.
4. Für den nächsten App-Stand die Versionsnummer in `package.json` erhöhen. Der Service-Worker-Cache verwendet diese Versionsnummer; so werden aktualisierte Aufgaben beim nächsten Deployment neu geladen.
5. `npm run build` ausführen und den erzeugten `dist/`-Ordner deployen.

Die Kategorie ist bewusst so eingebunden, dass `draft`-Aufgaben in der App sichtbar und prüfbar sind. Für eine Veröffentlichung müssen Status und erforderliche Review-Metadaten nach der tatsächlichen redaktionellen Freigabe angepasst werden. Die App setzt keinen Freigabestatus automatisch.
