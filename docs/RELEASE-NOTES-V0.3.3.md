# Nexoria V0.3.3 – Korrigierter Lernstand und separate Historie

**Basis:** V0.3.2

## Änderungen
- Aktueller Lernstand wird pro Aufgaben-ID anhand des neuesten Ergebnisses berechnet.
- Eine richtige Wiederholung zählt damit als aktuell richtig; frühere Fehlversuche bleiben in der Historie.
- Anzeige unterscheidet Aufgaben insgesamt, richtig gelöste Aufgaben und noch offene Aufgaben.
- Die lange Historienliste wurde von der Startseite entfernt.
- Ein Button öffnet die vollständige Lernhistorie in einem separaten, scrollbar begrenzten Dialog.
- Historieneinträge kennzeichnen Wiederholungen separat.
- Gezielte Wiederholung bleibt über die Startseite verfügbar.

## Datenhaltung
- Keine bestehende IndexedDB wird gelöscht oder neu initialisiert.
- Alle bisherigen Versuche bleiben erhalten.
- Der aktuelle Status wird aus den vorhandenen Ergebnissen abgeleitet.

## Abnahme
- Nach drei erfolgreichen Wiederholungen aus vier ursprünglichen Fehlern müssen 19 von 20 Aufgaben als aktuell richtig erscheinen.
- Eine noch falsche Aufgabe muss als offen gezählt und zur Wiederholung angeboten werden.
- Die Historie muss sämtliche bisherigen Versuche in chronologischer Reihenfolge zeigen.
- Dialog muss auf iPhone scrollbar sein und sich schließen lassen.
- `npm ci`, `npm run test`, `npm run typecheck`, `npm run build`.
