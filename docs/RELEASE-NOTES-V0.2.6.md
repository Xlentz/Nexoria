# Nexoria V0.2.6 – Profilpräferenz und Lernspeicher-Grundlage

**Status:** Implementierungsstand zur technischen Prüfung; adaptive Steuerung selbst noch nicht aktiv.

## Änderungen

- Profilmodell auf Schema-Version 2 erweitert.
- Neue Einstellung `difficultyPreference` mit Standard `adaptive`.
- Bestehende Profile werden beim Laden verlustfrei aus dem bisherigen Schema übernommen; Name, Avatar, Darstellung und Textgröße bleiben erhalten.
- Profileinstellung um Automatisch, Leicht, Ausgewogen und Anspruchsvoll ergänzt.
- Lokale IndexedDB-Grundlage für Aufgabenergebnisse und Kompetenzprofile angelegt.
- Datenstrukturen sind versioniert; Ergebnisse werden Kompetenzbereichen zugeordnet.

## Bewusste Abgrenzung

- Die adaptive Engine ist noch nicht aktiv.
- Der Pilot schreibt noch keine Aufgabenergebnisse in IndexedDB.
- Es erfolgt keine automatische Hoch- oder Herabstufung.
- Manuelle Präferenzen steuern in dieser Version noch nicht die Aufgabenreihenfolge.
- Spaced Repetition und langfristige Behaltensanalyse sind nicht enthalten.

## Speicher

- Profile: bestehender `localStorage`-Schlüssel `nexoria.profile.v1`.
- Lernhistorie-Grundlage: IndexedDB-Datenbank `nexoria-learning`, Version 1.
- Stores: `task-results` und `competence-performance`.

## Abnahme vor Veröffentlichung

- Typecheck und Produktionsbuild erfolgreich.
- Bestehende Profile behalten ihre bisherigen Einstellungen.
- Neue Profile erhalten `difficultyPreference: adaptive`.
- Profiländerungen bleiben nach Neuladen erhalten.
- Bestehende Wissenspilot-Funktionen bleiben unverändert.
