# Nexoria V0.3.1 – Sichtbare Lernhistorie

**Basis:** V0.3.0

## Änderungen
- Startseite lädt gespeicherte Ergebnisse aus IndexedDB.
- Fortschrittsübersicht zeigt bearbeitete, richtige und falsche Aufgaben.
- Lernhistorie listet die bis zu 20 neuesten Ergebnisse mit Datum, Ergebnis und Schwierigkeitsstufe.
- Ergebnisse mit Hinweis werden separat ausgewiesen.
- Vorhandene Datensätze aus V0.3.0 bleiben unverändert; die Datenbank wird nicht gelöscht oder neu initialisiert.
- Anzeige zunächst für den Pilotbereich Natur & Umwelt.

## Abnahme
- `npm ci`
- `npm run typecheck`
- `npm run test`
- `npm run build`
- Gerätetest: vorhandene 20 Ergebnisse müssen nach Deployment auf der Startseite erscheinen.
