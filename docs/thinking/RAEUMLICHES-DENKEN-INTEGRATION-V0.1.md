# Nexoria Denken – Räumliches Denken V0.1

**Integration:** Nexoria V0.9.6 RC6  
**Status:** integrierter Testpilot; Aufgaben `draft`  
**Technische Grundlage:** Content-Schema 1.3 und vorhandene Denk-Engine

## 1. Ziel und Unterthemen

Der Bereich trainiert das mentale Drehen und Spiegeln von Formen, das Erfassen räumlicher Beziehungen sowie das Ableiten einfacher Ansichten und Projektionen. Die sieben Unterthemen sind interne Inhaltscluster, keine zusätzlichen Navigationspunkte:

1. Figuren drehen
2. Würfel & Körper
3. Spiegelbilder
4. Perspektiven
5. Schatten & Formen
6. Räumliche Anordnung
7. 2D- und 3D-Puzzles

## 2. Umfang

- 28 Aufgaben, vier je Unterthema
- 16 Single Choice und 12 Kurzantworten
- Schwierigkeit: 12 `easy`, 11 `medium`, 5 `hard`
- Redaktionelles Zielniveau: Junior-Pilot (8–10 Jahre), nicht als Laufzeitfilter implementiert
- Alle Datensätze bleiben `draft`

## 3. Didaktische und technische Abgrenzung

- Die Integration nutzt ausschließlich `single-choice` und `short-answer`, die von der bestehenden Denk-Oberfläche unterstützt werden.
- Es wurden keine interaktiven Drag-and-drop-, 3D- oder Zeichenwerkzeuge eingeführt.
- Räumliche Situationen werden textlich beschrieben; damit ist die Vielfalt visueller Raumaufgaben noch nicht ausgeschöpft.
- Antwortprüfung, Hinweise, Erklärungen und Lernspeicherung verwenden die vorhandene Denk-Engine.
- Kategorie-ID: `thinking.spatial` (bereits im Registry aktiv).
- Datei: `public/content/logic/spatial-thinking/tasks.json`.
- Neue Content-IDs sind UUID-basiert und wurden auf Überschneidungen mit den beiden bestehenden Denkbereichen geprüft.
- Service-Worker-Precache um den neuen Contentpfad ergänzt.

## 4. Qualitätssicherung

- Schema-/Registry-Validierung: bestanden.
- Unterthemenbalance: vier Aufgaben je Unterthema.
- Antwortreferenzen und Kurzantwort-Normalisierung: automatisiert geprüft.
- Räumliche Kernrechnungen (Würfelzerlegung, Koordinaten, Wegbewegungen): gezielte Tests ergänzt.
- Vollständige Python-Testreihe: 70/70 bestanden.
- Node-Testreihe: 18/18 bestanden.
- TypeScript-/Vite-Build: nicht ausgeführt, da Abhängigkeiten nicht installiert waren.
- Browser-/iPhone-/Offline-Test: offen.

## 5. Offene Abnahme

RC6 ist keine Produktionsfreigabe. Die Aufgaben bleiben `draft`. Insbesondere die textbasierte Darstellung räumlicher Situationen sollte im iPhone-Test auf Verständlichkeit und Eindeutigkeit geprüft werden. Vor Veröffentlichung sind vollständiger Build, Browser-/iPhone-Test, Offline-Test und redaktionelle Abnahme erforderlich.
