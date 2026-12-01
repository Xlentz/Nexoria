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
