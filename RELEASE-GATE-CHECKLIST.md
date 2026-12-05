# Release-Gate-Checkliste V0.9.6-rc.2

## Bereits bestanden

- [x] Content-Schema aller sieben Wissenswelten: 700/700 Datensätze
- [x] Python-Regressionstests: 40/40
- [x] Node.js-Regressionstests: 18/18
- [x] Wissenswelt-Katalog: sieben eindeutige Schlüssel und Kategorien
- [x] Sprache & Kommunikation: genau ein Eintrag in der KnowledgePage
- [x] Profil-Lernstand: Kategorie genau einmal vorhanden
- [x] Globale Wiederholung: lädt alle sieben Wissenswelten
- [x] Service-Worker-Generator: Aufgaben-Datei genau einmal im Precache
- [x] Aufgabenbestand SHA-256: identisch zum V0.5.10-Quellpaket
- [x] Sechs bestehende Aufgaben-Dateien unverändert

## Vor Produktionsfreigabe noch offen

- [ ] `npm ci` auf einem System mit npm-Registry-Zugriff
- [ ] `npm run typecheck` erfolgreich
- [ ] `npm run build` erfolgreich
- [ ] Browser-Smoke-Test aller sieben Wissenswelten
- [ ] iPhone/Safari: Navigation, Aufgabenanzeige, Antwortprüfung
- [ ] Lernfortschritt und Wiederholung dauerhaft gespeichert
- [ ] Offline-Start nach erstmaligem Precache
- [ ] Redaktionelle Freigabe der 100 Aufgaben (bis dahin `draft`)

**Freigaberegel:** Solange ein Pflichtpunkt offen ist, bleibt der Kandidat `0.9.6-rc.2` und wird nicht als Produktionsrelease bezeichnet.
