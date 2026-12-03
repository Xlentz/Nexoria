# Nexoria – verbindliches Qualitätsgate V1.0

## Zweck

Neue Aufgabenpakete werden nicht allein aufgrund einer erfolgreichen JSON-/Schema-Validierung veröffentlicht. Die fachliche und didaktische Freigabe liegt bei der Nexoria-Redaktion (ChatGPT im Entwicklungsworkflow); der Nutzer muss nicht jede einzelne Aufgabe manuell prüfen.

## Prüfschritte vor einer Veröffentlichung

1. **Quellenprüfung:** Jede fachliche Kernaussage ist durch eine konkrete, belastbare Quelle gedeckt. Quelle, Herausgeber und Abruf-/Prüfdatum werden dokumentiert.
2. **Faktenprüfung:** Musterlösung und Erklärung sind fachlich korrekt; Vereinfachungen sind altersgerecht und verfälschen den Sachverhalt nicht.
3. **Aufgabenqualität:** Fragestellung ist eindeutig, vollständig und ohne unbeabsichtigte Mehrdeutigkeit lösbar.
4. **Antwortqualität:** Distraktoren sind plausibel, aber eindeutig falsch; Kurzantwort-Akzeptanzregeln sind eng genug und fair.
5. **Didaktik:** Lernziel, Altersgruppe, Schwierigkeit, Hinweis und Erklärung passen zusammen.
6. **Redundanz:** Keine unbeabsichtigten Duplikate oder nahezu identischen Aufgaben im Paket und im verfügbaren Bestand.
7. **Technik:** IDs, Typen, Payloads, Referenzen, Quellen und Status bestehen Schema- und Semantikprüfung.
8. **Interaktion:** Jeder Aufgabentyp wird mit richtigen und falschen Eingaben, Hinweisen, Feedback, Navigation und Randfällen getestet.
9. **Release-Entscheidung:** Nur Aufgaben mit belegter Prüfung und bestandenem Gesamtpaket-Gate dürfen von `draft` auf `reviewed` bzw. `published` wechseln. Nicht belegbare oder strittige Aufgaben bleiben gesperrt oder werden entfernt.

## Zufallsreihenfolge und Antwortintegrität

- Aufgaben werden beim Start einer Sitzung einmalig gemischt.
- Antwortoptionen und Zuordnungsoptionen werden pro Aufgabe einmalig gemischt.
- Sortieraufgaben erhalten eine gemischte Ausgangsreihenfolge.
- Die Reihenfolge bleibt während der Aufgabe stabil.
- Antwortbuchstaben A, B, C, D werden aus der sichtbaren Position erzeugt.
- Interne IDs und Lösungsschlüssel bleiben unverändert und werden niemals aus der Position abgeleitet.
- Eine Sitzung darf nicht durch Neurendern oder State-Änderungen neu gemischt werden.

## Manuelle Nutzerabnahme

Der Nutzer prüft exemplarisch Bedienbarkeit, Verständlichkeit und Darstellung auf realen Geräten. Er ist nicht als alleiniger fachlicher Prüfer für große Aufgabenbestände vorgesehen. Die fachliche Endkontrolle und die Dokumentation der Freigabe sind Teil des Produktionsprozesses.
