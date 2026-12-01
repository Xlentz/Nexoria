# App-Hülle – Umsetzungsentscheidungen V0.1

## Verbindliche Elemente

- Fünf Bereiche: Start, Wissen, Denken, Lernen, Profil.
- Desktop: linke Seitennavigation.
- Smartphone: feste Navigation am unteren Rand mit Safe-Area-Berücksichtigung.
- Kompaktes Nexoria-Zeichen im App-Chrome; vollständige Wortmarke auf der Startseite.
- Dark Mode als Standard; Hell und System sind wählbar.
- Ein Profil pro Installation, keine Mehrprofilverwaltung.
- Profilname und Avatar werden lokal gespeichert.
- Keine Lerninhalte, künstlichen Kennzahlen oder vorgetäuschten Empfehlungen in der Hülle.

## Später, nicht in V0.1

- Lerninhalte und Kategorien
- Fragen-/Antwort-Engine
- Aufgabenfortschritt und Spaced Repetition
- XP, Level, Abzeichen und Streaks
- Datenexport/-import
- vollständige IndexedDB-Lernspeicherung
- inhaltliche Aktualisierungspipeline

## Sicherheits-/Qualitätsgrenzen

- Der Service Worker löscht ausschließlich ältere Cache-Namen mit dem Präfix `nexoria-shell-`.
- Kein Cross-Origin-Caching.
- Keine Lernpakete werden im Offline-Fallback durch leere JSON-Platzhalter ersetzt.
- Zoom ist nicht deaktiviert.
- Animationen werden bei `prefers-reduced-motion: reduce` reduziert.
- Navigation und Einstellungen sind semantische Buttons/Formularelemente.
