# Technik & Digitales – integrierter Content

- Kategorie-ID: `knowledge.technology-digital`
- App-Datei: `tasks.json` (100 Aufgaben, geladen durch die Wissenswelt)
- Aufgabenstatus: alle `draft`; die menschliche Prüfung erfolgt live in der App.
- Quellen: `SOURCE-REGISTER.json` und `SOURCE-CLAIM-MAPPING.json`.
- Batchweise Aktualisierung: `batches/hardware-01`, `batches/os-apps-02`, `batches/networks-internet-03`, `batches/programming-data-04`.

## Aufgaben aktualisieren

1. Den betreffenden Batch-Ordner unter `batches/` aktualisieren (insbesondere `tasks.json` und `SOURCE-CLAIM-MAPPING.json`).
2. `npm run sync:technology-digital` ausführen. Das erzeugt die gemeinsame `tasks.json`, das Quellenregister und das Gesamt-Claim-Mapping.
3. `npm run validate:content` und `npm test` ausführen und anschließend `npm run build`.
4. QA- und Manifest-Dateien bei inhaltlichen Änderungen ebenfalls aktualisieren.
5. Aufgaben bleiben bis zur tatsächlichen Freigabe auf `draft`.

Die App lädt auch Draft-Aufgaben absichtlich, damit die redaktionelle Prüfung live erfolgen kann.
