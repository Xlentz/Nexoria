# Nexoria – App-Hülle V0.1

Erste leere, funktionsfähige Hülle auf Basis der freigegebenen Produktstruktur. Diese Version enthält noch keine Wissensfragen, Rätsel, Lernmodule oder echten Lernfortschrittswerte.

## Technische Basis

- React 18 + TypeScript (strict)
- Vite als Build-System
- responsives Layout: Desktop-Seitenleiste, mobile Bottom-Navigation
- ein lokales Profil pro Browserinstallation
- lokale Speicherung der Profil- und Darstellungseinstellungen
- PWA-Manifest und Service Worker mit build-spezifischer Precache-Liste
- keine Anmeldung, kein Backend und keine Cloud-Verbindung

## Sofortige Vorschau

`nexoria-shell-preview.html` ist eine einzelne, eigenständige HTML-Datei zur visuellen und funktionalen Erstprüfung. Sie benötigt keine Paketinstallation. Sie bildet die Navigation, leere Bereiche und Profil-/Darstellungseinstellungen ab. Sie ist eine Vorschau; die React/TypeScript-Anwendung bleibt die maßgebliche Projektbasis.

## Lokal starten

Voraussetzungen: Node.js 20 oder neuer und npm.

```bash
npm install
npm run dev
```

Vite zeigt anschließend die lokale Entwicklungsadresse an (standardmäßig `http://localhost:5173`).

## Produktionsbuild

```bash
npm run build
npm run preview
```

Der Build liegt im Ordner `dist/`. `scripts/generate-sw.mjs` erzeugt nach dem Vite-Build den Service Worker mit den tatsächlich ausgegebenen JavaScript- und CSS-Dateien.

## GitHub Pages

1. Den Inhalt dieses Projekts in ein GitHub-Repository übernehmen.
2. In einer Umgebung mit Node.js `npm install` und `npm run build` ausführen.
3. Den Inhalt des erzeugten Ordners `dist/` als GitHub-Pages-Artefakt veröffentlichen.
4. Für ein Project-Repository ist `base: './'` bereits konfiguriert.

Die Profilvorschau speichert Einstellungen im lokalen Browser-Speicher, sofern der Browser dies für den jeweiligen Datei-/Hosting-Kontext zulässt.

Die PWA-Installation und der Service Worker benötigen einen sicheren Kontext (HTTPS; lokal ist `localhost` zulässig). Das bloße Öffnen der HTML-Datei über `file://` aktiviert keine PWA- oder Offline-Funktion.

## Lokale Daten

Derzeit werden nur folgende Angaben lokal im Browser gespeichert:

- Anzeigename
- Avatar aus einer vorgegebenen Auswahl
- Darstellung: Dunkel, Hell oder System
- Textgröße

Speicherschlüssel: `nexoria.profile.v1`. Lernstände und Aufgabenfortschritte werden in dieser Version noch nicht gespeichert.

## Navigationsstruktur

- Start
- Wissen
- Denken
- Lernen
- Profil

Jeder Bereich ist vorhanden. Wissen, Denken und Lernen zeigen gekennzeichnete Leerzustände statt Beispieldaten oder erfundener Inhalte.

## Wichtige Abgrenzung

Die bisherige `index.html`, die alten Kategorien und `logic-data.json` wurden nur als Referenz geprüft und nicht in die neue Hülle importiert. Das vorhandene Audit dokumentiert unter anderem Fehler im alten Service Worker und in Teilen der Antwort- und Fortschrittslogik. Eine spätere Übernahme von Inhalten erfolgt getrennt und nach Prüfung.

## Projektstruktur

```text
public/
  content/knowledge/   # später freigegebene Wissensinhalte
  content/logic/       # später freigegebene Denkaufgaben
  content/learning/    # später freigegebene Lernmodule
  content/current/     # später geprüfte aktuelle Themen
  icons/               # PWA- und Apple-Icons
  images/              # freigegebene Nexoria-Logoassets
src/
  app/                 # App-Shell und Seitenzustand
  components/          # Navigation und UI-Grundkomponenten
  features/            # Start, Wissen, Denken, Lernakademie, Profil
  storage/             # lokale Persistenz
  styles/              # zentrales Designsystem
  data/ engine/ services/ utils/  # vorbereitet für spätere Module
```

Die Cache-Version des Service Workers wird aus `package.json` gelesen. Bei einem neuen Release ist deshalb die Projektversion zu erhöhen, damit alte Nexoria-Shell-Caches gezielt abgelöst werden.

---

## Pilot-Integration V0.2.0 – Natur & Umwelt

Diese Projektversion enthält die erste interaktive Wissenswelt als ausdrücklich gekennzeichnete Pilotvorschau. Die übrigen Wissenswelten sowie Denken und Lernen bleiben unverändert Platzhalter.

### Pilot starten

Nach lokalem Start (`npm install`, `npm run dev`) im Browser öffnen:

```text
http://localhost:5173/?pilot=1#wissen
```

Auf GitHub Pages lautet der Pfad entsprechend:

```text
https://xlentz.github.io/Nexoria/?pilot=1#wissen
```

Die normale Navigation „Wissen“ zeigt zunächst die Kategorie-Karte. Von dort lässt sich die Pilotvorschau öffnen.

### Was der Pilot kann

- 20 Aufgaben aus einer externen JSON-Datei laden
- Single Choice, Kurzantwort, Sortieren und Zuordnen bedienen
- Antworten prüfen und Erklärungen/Quellen anzeigen
- ein Ergebnis für die aktuelle Sitzung anzeigen

Die Aufgaben stehen weiterhin auf `draft`. Es gibt keine dauerhafte Fortschrittsspeicherung. Die JSON-Datei liegt öffentlich im statischen Content-Verzeichnis; `draft` ist kein Zugriffsschutz.

### Prüfungen

```bash
python scripts/validate_content.py public/content/knowledge/natur-umwelt/pilot/pilot-natur-umwelt.json
python -m unittest discover -s tests -v
npm run typecheck
npm run build
```

`npm run build` muss vor dem Deployment in einer Umgebung mit vollständig installierten NPM-Abhängigkeiten erfolgreich durchlaufen. In der Erstellungsumgebung konnte `npm ci` nicht vollständig abgeschlossen werden; ein vollständiger Vite-Build ist daher hier nicht bestätigt.

## Version 0.2.6 – adaptive difficulty foundation

V0.2.6 adds the profile preference for difficulty selection (default: automatic), a loss-preserving migration from profile schema v1 to v2, and a local IndexedDB foundation for future learning history. The adaptive engine is **not active yet**; this release does not change task selection or automatically adjust difficulty. See `docs/RELEASE-NOTES-V0.2.6.md`.


## Release V0.3.1

V0.3.1 ergänzt die adaptive Schwierigkeitssteuerung für den Pilot Natur & Umwelt sowie die funktionierende Textgrößen-Skalierung. Details und Grenzen: `docs/RELEASE-NOTES-V0.3.1.md`.


## V0.5.0 Alpha – Natur & Umwelt / Themen-Adaption

- App-Content-Schema 1.1 mit `topicId` und `competenceId`.
- 100 Natur-&-Umwelt-Aufgaben im Pilot-Lernpfad (alle `draft`).
- Neue Lernereignisse und adaptive Profile werden pro `topicId` gespeichert.
- IndexedDB-Version 2 ergänzt `by-topic-and-date` und `topic-performance`.
- Legacy-Ergebnisse ohne `topicId` bleiben erhalten, werden aber nicht themenbezogen interpretiert.
- Content-Validator: 100/100 Aufgaben bestanden.
- Python Validator Unit Tests: 9/9; Adaptive-Engine Tests: 23/23 bestanden.
- Vollständiger Vite-Build/Browser-Laufzeittest nicht ausgeführt, weil npm-Abhängigkeiten nicht vollständig installiert werden konnten.
