# Nexoria V0.3.2 – Gezielte Wiederholung

**Basis:** V0.3.1

## Änderungen
- Entfernt die nicht zutreffende Anzeige „richtige Antworten mit Hinweis oder Unterstützung“.
- Startseite zeigt eine Schaltfläche zur gezielten Wiederholung offener Fehler.
- Offene Fehler werden aus ursprünglichen falschen Antworten abgeleitet.
- Eine richtige Wiederholung schließt den ursprünglichen Fehler für die offene Wiederholungsliste; der ursprüngliche Datensatz bleibt unverändert.
- Wiederholungsversuche werden mit `retryOfResultId` als eigene Datensätze gespeichert.
- Wiederholungsversuche fließen nicht in die reguläre adaptive Leistungsbewertung ein.
- Aufgaben werden in der Wiederholung gemischt.
- Die Funktion gilt zunächst für den Pilotbereich Natur & Umwelt.

## Abnahme
- Bestehende IndexedDB-Daten bleiben erhalten.
- Prüfen: falsch beantwortete Aufgaben werden angeboten.
- Prüfen: richtige Wiederholung entfernt die Aufgabe aus der offenen Liste.
- Prüfen: falsche Wiederholung bleibt offen.
- Prüfen: ursprünglicher Fehler bleibt in der Historie.
- `npm ci`, `npm run test`, `npm run typecheck`, `npm run build`.
