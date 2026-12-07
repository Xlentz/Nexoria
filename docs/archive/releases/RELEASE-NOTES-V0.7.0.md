# Nexoria V0.7.0 – reguläre Wissenswelten

## Ziel
Natur & Umwelt sowie Zahlen & Mathematik sind reguläre, auswählbare Wissenswelten und nicht mehr als Testbetrieb/Pilotansicht gekennzeichnet.

## Änderungen
- UI-Texte „Testbetrieb“, „Testaufgaben“ und „Pilotvorschau“ entfernt.
- Aufgabenansicht startet über reguläre Welt-URLs (`?world=nature` bzw. `?world=math`); gezielte Wiederholung über `?repeat=wrong`.
- Content-Dateien liegen unter regulären Kategoriepfaden `public/content/knowledge/<category>/tasks.json`.
- Registry-Status auf `active` gesetzt.
- Service-Worker-Precache, Content-Validator, Quality Gate und CI auf die neuen Pfade aktualisiert.
- Die globale Wiederholungsfunktion bleibt bereichsübergreifend.

## Redaktioneller Status
Die 200 Aufgaben behalten ihren ursprünglichen Datensatzstatus `draft`. Die Kategorien sind in der Anwendung regulär nutzbar; eine redaktionelle Einzelveröffentlichung wird dadurch nicht fingiert. Die redaktionelle Qualitätssicherung läuft fort.

## Datensicherheit
Keine Lernhistorie wird migriert, zurückgesetzt oder gelöscht. Die Kategorien-IDs und Aufgaben-IDs bleiben unverändert.
