# Nexoria V0.7.1 – Age & Adaptive Difficulty Engine

## Änderungen
- Profilfeld „Alter in Jahren“ (8–99); lokale Speicherung, kein Geburtsdatum.
- Profilmigration auf Schema v3; bestehende Profileinstellungen bleiben erhalten.
- Altersfreigabe wird bei der Aufgabenauswahl verbindlich angewendet (min/max inklusive). Ohne Altersangabe bleibt der Altersfilter deaktiviert.
- Schwierigkeitspräferenzen wirken tatsächlich auf die Auswahl: Leicht bevorzugt easy, Ausgewogen easy/medium, Anspruchsvoll medium/hard; Fallback nur, wenn der bevorzugte Pool leer ist.
- Automatische Anpassung bleibt themenbezogen und verwendet die bestehende Performance-Engine.
- Aufgabenansicht zeigt die aktive Alters- und Schwierigkeitssteuerung an.
- Bestehende Lernhistorie und Ergebnisse werden nicht verändert.

## Wichtige Grenzen
- Altersfilter steuert nur Aufgaben mit passenden `ageRange`-Metadaten.
- Alter 8–99 kann eingetragen werden; Inhalte werden nicht künstlich erzeugt. Wenn es für das Alter keine passenden Aufgaben gibt, wird das transparent angezeigt.
- Manuelle Schwierigkeitspräferenzen priorisieren echte Schwierigkeitsgruppen; Fallbacks verhindern leere Sitzungen.
