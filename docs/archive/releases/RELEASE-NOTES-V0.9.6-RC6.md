# Release Notes – Nexoria V0.9.6 RC6

**Basis:** V0.9.6 RC5 – Logik & Schlussfolgern sowie Muster & Reihen
**Erweiterung:** Dritter Denkbereich „Räumliches Denken“
**Status:** integrierter Testkandidat, keine Produktionsfreigabe

## Inhalt

- 28 neue Aufgaben in `public/content/logic/spatial-thinking/tasks.json`
- Sieben Unterthemen mit jeweils vier Aufgaben:
  1. Figuren drehen
  2. Würfel & Körper
  3. Spiegelbilder
  4. Perspektiven
  5. Schatten & Formen
  6. Räumliche Anordnung
  7. 2D- und 3D-Puzzles
- Antworttypen: 16 Single Choice, 12 Kurzantworten
- Schwierigkeitsverteilung: 12 leicht, 11 mittel, 5 schwer
- Alle Inhalte bleiben `draft`; technische Freigabe und Veröffentlichung sind nicht erteilt.

## Integration

- Die Kategorie `thinking.spatial` war bereits im Kategorie-Register vorhanden und aktiv.
- Auswahl „Räumliches Denken“ in `ThinkingPage.tsx` ergänzt.
- Contentdatei wird über die bestehende Denk-Engine geladen.
- Bestehende Antwortprüfung und `saveTaskResult`-Lernspeicherung bleiben unverändert.
- Service-Worker-Precache um den neuen Contentpfad ergänzt.
- Paketversion auf `0.9.6-rc.6` gesetzt.

## Prüfungen

- JSON-Schema-/Registry-Validierung der drei Denkdateien: bestanden.
- Vollständige Python-Testreihe: 70/70 bestanden.
- Node-Testreihe: 18/18 bestanden.
- TypeScript-/Vite-Produktionsbuild: am TypeScript-Schritt blockiert: React-/React-DOM-Typen und Vite-Abhängigkeiten fehlen im Arbeitsverzeichnis; deshalb kein Vite-Build.
- Browser-, iPhone- und Offline-Laufzeittests: offen.

## Abnahme

RC6 ist ein integrierter Testkandidat. Die 28 neuen Aufgaben bleiben `draft`. Die bestehende UI- und Antwortlogik wurde nicht funktional erweitert. Vor einer Freigabe sind Build, Browser-/iPhone-Test, Offline-Test und redaktionelle Abnahme erforderlich.
