# Integration Zahlen & Mathematik – Pilot V0.1

## Ursache der fehlenden Aufgaben

In V0.6.3 Alpha war in der Wissensseite ausschließlich der Natur-&-Umwelt-Pilot verdrahtet. Die Kategorie `knowledge.numbers-mathematics` war zwar im Registry-Eintrag vorhanden, es fehlte jedoch eine zugehörige Content-Datei und die UI bot keine Auswahl dieser Wissenswelt an. Der 100-Aufgaben-Datenbestand lag nur als separates Importpaket vor.

## Umsetzung

- 100 Mathematik-Aufgaben aus dem freigegebenen Importpaket in das Content-Record-Format 1.1 überführt.
- Single-Choice- und Kurzantwort-Payloads an das Laufzeitformat angepasst.
- Quellenregister und Claim-Mappings auf Aufgabenebene zugeordnet. Die Quellen belegen die curriculare Einordnung; konkrete Rechenergebnisse sind laut Claim-Mapping separat rechnerisch kontrolliert.
- Alle Aufgaben bleiben `draft`.
- Wissensseite bietet nun Natur & Umwelt und Zahlen & Mathematik als getrennte Pilotwelten.
- Content-Validator und Service-Worker-Precache um Mathematik erweitert.

## Pfade

- Aufgaben: `public/content/knowledge/zahlen-mathematik/pilot/pilot-zahlen-mathematik.json`
- Quellen/Claim-Mappings: `public/content/knowledge/zahlen-mathematik/pilot/SOURCE-CLAIM-MAPPING.json`

## Freigabestatus

Technische Datenintegration vorbereitet. Keine redaktionelle Veröffentlichungsfreigabe. Die Aufgaben werden in der Pilotansicht im Entwurfsmodus geladen.
