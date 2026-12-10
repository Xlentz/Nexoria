# Hinweise für Claude – Nexoria

Zuerst `docs/ARBEITSSTAND.md` lesen: aktueller Stand, offene Punkte, Ablauf für Erweiterungen. Nach jedem Release dort Stand und offene Punkte aktualisieren.

## Inhalte (Aufgaben)

- `public/content/**/tasks.json` ist der maßgebliche Inhaltsstand. `content/` ist nur ein Spiegel; nach jeder Änderung `npm run sync:content` ausführen.
- Die Dateien unter `public/content/**/batches/` sind historische Entwurfspakete. Sie nicht bearbeiten und nicht in die App übernehmen. `scripts/sync-technology-digital.mjs` nicht mit `--overwrite-from-batches` ausführen.
- **Redaktionsprüfung parallel zur Erstellung:** Jede neue oder geänderte Aufgabe wird beim Schreiben nach `docs/REDAKTIONSPROZESS.md` geprüft:
  - fachlich;
  - didaktisch;
  - Antwortlogik;
  - Dubletten;
  - technisch.
- Eintippaufgaben (Kurzantwort): Die Lösung hat höchstens zwei Wörter (Vorgabe des Projektinhabers, RC27). Sonst die Frage enger stellen oder eine Auswahlaufgabe daraus machen. Ein Test prüft das.
- Quellen (`sources`) sind interner Rechercheleg: bei jeder Wissensaufgabe Pflicht und beim Erstellen abgerufen und abgeglichen, aber nicht in der App angezeigt. Als Bezeichnung den Titel der Quelle eintragen.
- Es gibt keine nachgelagerte menschliche Freigabe. Keine Vermerke wie „Vier-Augen-Prüfung ausstehend“ oder „pending“ setzen.
- Eine Aufgabe, die eine Prüfung nicht besteht, korrigieren oder auf `retired` setzen. Sie nicht mit offenem Vermerk veröffentlichen.
- Bei jeder inhaltlichen Änderung `contentVersion` erhöhen und das `review`-Feld mit dem aktuellen Datum setzen. Als Prüfer eintragen: „Nexoria-Redaktion – Claude (KI-Redaktionsprüfung)“.
- Vor der Auslieferung müssen alle diese Prüfläufe bestehen:
  - `npm run validate:content`
  - `npm test`
  - `npm run release:gate`
  - `npm run build`

## Tab „Lernen“

Der Tab ist für eigenständige schulische Lernthemen gedacht. Er hat keinen Bezug zu den Wissenswelten oder zum Denkraum und einen eigenen Lernstand.

- Maßgeblich ist der Rahmenlehrplan Berlin-Brandenburg in der für das Land Brandenburg gültigen Fassung. Inhalte nur aus der Niveaustufe, die zur Klassenstufe gehört; Sprache und Fachbegriffe passend zur Klassenstufe.
- Neue Lerneinheiten nach `docs/ARBEITSSTAND.md`, Abschnitt „Neue Lerneinheit im Tab „Lernen““ anlegen. Die Redaktionsprüfung gilt genauso wie für Wissensaufgaben; der Rahmenlehrplan steht in den Quellen jeder Übung.
- Dateien: `public/content/learning/units.json`, `public/content/learning/<einheit>/unit.json` und `tasks.json` (Schema 1.5, `domain: "learning"`). Oberfläche: `src/features/academy/`.

## Release

- Die Version steht in `package.json`, `package-lock.json` und `CACHE_NAME` in `public/sw.js`.
- Prüfprotokolle gehören nach `docs/verification/<RC>/`. Dazu wird ein `SHA256-MANIFEST-<RC>.json` erstellt.
