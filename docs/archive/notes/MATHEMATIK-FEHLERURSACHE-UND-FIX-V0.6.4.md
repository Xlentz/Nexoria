# Mathematik-Aufgaben nach Upload nicht verfügbar – Fehleranalyse und Fix

## Ursache

Die V0.6.3-Alpha-Anwendung hat in `KnowledgePage.tsx` ausschließlich die Datei des Natur-&-Umwelt-Piloten geladen. Obwohl die Kategorie `knowledge.numbers-mathematics` im Registry eingetragen war und die 100 Aufgaben als separates Importpaket vorlagen, fehlten:

1. die Mathematik-Content-Datei im öffentlichen Content-Verzeichnis,
2. die Auswahlkarte in der Wissenswelt-Ansicht,
3. die Zuordnung von Kategorie-ID und Dateipfad im Loader,
4. die Mathematik-IDs im JSON-Schema, dessen Topic-/Competence-Regex zuvor nur `nature.*` akzeptierte.

Daher waren die Aufgaben nach dem Upload in der App nicht erreichbar.

## Fix in V0.6.4 Alpha

- 100 Aufgaben nach Content Record 1.1 konvertiert und unter `public/content/knowledge/zahlen-mathematik/pilot/` integriert.
- Single-Choice- und Kurzantwortfelder in das von der App erwartete `payload`-Format überführt.
- 100 Quellen-/Claim-Zuordnungen aus dem vorhandenen Quellenregister übernommen. Die Quellen belegen die curriculare Zuordnung; sie werden nicht als Einzelbeleg jeder numerischen Lösung ausgegeben.
- Wissensseite lädt nun beide Welten und bietet getrennte Einstiegskarten.
- Deep-Link: `?pilot=1&world=math#wissen`.
- Schema, CI-Validierung, Quality Gate, Unit-Test und Service-Worker-Precache erweitert.
- App-Version auf `0.6.4-alpha` angehoben, um einen neuen Service-Worker-Cache zu erzwingen.

## Prüfergebnisse

- Schema-Validierung: Natur 100/100, Mathematik 100/100.
- Eindeutige IDs über beide Bestände: 200/200.
- Mathematik-Aufgabentypen: 57 Single Choice, 43 Kurzantwort.
- Python-Tests: 13/13.
- Node-Tests: 27/27.
- Mathematik Quality Gate: 0 Blocker, 54 redaktionelle Hinweise.
- TSX-Syntax und Workflow-YAML: bestanden.
- Produktionsbuild/Browser-Test: noch nicht ausgeführt, weil npm-Abhängigkeiten in dieser Umgebung nicht verfügbar waren.

## Freigabestatus

Alle 100 Mathematik-Aufgaben bleiben `draft`. Die Pilotansicht ist technisch integriert; redaktionelle Freigabe und Go-live bleiben gesperrt.
