# Technik & Digitales – integrierter Content

- Kategorie-ID: `knowledge.technology-digital`
- App-Datei: `tasks.json` (100 Aufgaben, geladen durch die Wissenswelt)
- Aufgabenstatus: `published` bzw. `retired`; redaktionelle Prüfung durch Claude (KI-Redaktionsprüfung), dokumentiert im `review`-Feld jeder Aufgabe.
- Quellen: `SOURCE-REGISTER.json` und `SOURCE-CLAIM-MAPPING.json`.
- Historische Entwurfspakete: `batches/hardware-01`, `batches/os-apps-02`, `batches/networks-internet-03`, `batches/programming-data-04`.

## Aufgaben aktualisieren

1. Änderungen direkt in `tasks.json` vornehmen. Diese Datei ist maßgeblich.
2. Jede neue oder geänderte Aufgabe wird beim Schreiben redaktionell geprüft (siehe `docs/REDAKTIONSPROZESS.md`); `contentVersion` erhöhen und das `review`-Feld setzen.
3. `npm run sync:content`, `npm run validate:content`, `npm test`, `npm run release:gate` und `npm run build` ausführen.
4. `npm run sync:technology-digital` erzeugt `tasks.json` aus den historischen Batches neu und würde alle Korrekturen überschreiben. Das Skript bricht deshalb ohne `--overwrite-from-batches` ab.
