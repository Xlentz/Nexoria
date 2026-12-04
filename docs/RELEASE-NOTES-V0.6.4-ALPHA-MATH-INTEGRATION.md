# Release Notes – V0.6.4 Alpha: Mathematik-Integration

## Fehlerursache

V0.6.3 Alpha enthielt in `KnowledgePage.tsx` ausschließlich den Natur-&-Umwelt-Pfad. Für die bereits registrierte Kategorie `knowledge.numbers-mathematics` fehlten Content-Datei, Auswahlkarte und Loader-Zuordnung. Deshalb waren nach Upload/Integration keine Mathematik-Aufgaben in der App verfügbar.

## Änderungen

- 100 Mathematik-Aufgaben integriert: `public/content/knowledge/zahlen-mathematik/pilot/pilot-zahlen-mathematik.json`.
- Daten in Content Record 1.1 konvertiert; Antwortdaten liegen im Laufzeitfeld `payload`.
- Quellenregister und Claim-Mappings auf Aufgabenebene beigefügt. Quellen belegen die curriculare Zuordnung; die konkreten Lösungen wurden laut Mapping separat rechnerisch kontrolliert.
- Wissensseite bietet zwei auswählbare Pilotwelten: Natur & Umwelt und Zahlen & Mathematik.
- Direkter Deep-Link `?pilot=1&world=math` unterstützt.
- JSON-Schema erlaubt `math.*`-Topic- und Kompetenz-IDs neben `nature.*`.
- Validator, CI, Unit-Test und Service-Worker-Precache um Mathematik erweitert.
- App-/Service-Worker-Version auf `0.6.4-alpha` angehoben, damit geänderte Inhalte nicht im alten Cache hängen bleiben.

## Prüfstatus

- JSON-Schema: Natur 100/100 und Mathematik 100/100.
- Python-Tests: 13/13.
- Node-Tests: 27/27.
- Mathematik Quality Gate: 0 Blocker; 54 redaktionelle Hinweise.
- Produktionsbuild/Browser-Test: noch nicht remote verifiziert.

## Freigabe

Alle 100 Mathematik-Aufgaben bleiben `draft`. Diese Integration aktiviert die Pilotansicht, nicht die redaktionelle Veröffentlichung.
