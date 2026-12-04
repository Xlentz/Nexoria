# Nexoria V0.3.5 – Profil-Lernstand und vollständiger Reset

**Basis:** V0.3.4 mit Content-Produktionsstandard V1.1

## Änderungen
- Profil zeigt den Gesamt-Lernstand über alle 7 Wissenswelten und 5 Denkbereiche.
- Alle 12 Bereiche werden einzeln aufgeführt; Bereiche ohne Ergebnisse erscheinen als „Noch nicht begonnen“.
- Lernstand wird pro Aufgaben-ID anhand des letzten Ergebnisses berechnet.
- Profil bietet Zugriff auf die vollständige Lernhistorie aller Kompetenzbereiche.
- Historie enthält ursprüngliche Versuche und Wiederholungen.
- Vollständiger Reset mit Warnhinweis und zusätzlicher Texteingabe `ZURÜCKSETZEN`.
- Reset löscht Nexoria-Profilinformationen und die vollständige IndexedDB-Datenbank `nexoria-learning` (Lernereignisse und adaptive Leistungsdaten).
- App, statische Inhalte, Content-Pakete und Service Worker bleiben erhalten.
- Keine automatische Löschung fremder Browserdaten oder des gesamten Website-Caches.

## Datenintegrität / Sicherheit
- IndexedDB wird vor dem Profilreset geschlossen und anschließend vollständig gelöscht.
- Bei blockierter Löschung wird der Vorgang abgebrochen und eine konkrete Fehlermeldung angezeigt.
- Profil wird erst nach erfolgreicher Datenbanklöschung auf Standardwerte zurückgesetzt.
- Der Nutzer muss `ZURÜCKSETZEN` exakt eingeben, bevor die finale Löschung freigegeben wird.

## Abnahme
- Lernstand zeigt nur aktuelle Ergebnisse pro Aufgaben-ID.
- Alle 12 Bereiche sind sichtbar; nicht begonnene Bereiche haben keinen künstlichen 0%-Leistungswert.
- Lernhistorie zeigt alle gespeicherten Ereignisse.
- Reset entfernt Profil-Key und IndexedDB-Datenbank.
- Nach Reset startet App mit Standardprofil und leerer Lernhistorie.
- App-Content und Offline-App-Shell bleiben vorhanden.
- `npm ci`, `npm run typecheck`, `npm run test`, `npm run build`.
