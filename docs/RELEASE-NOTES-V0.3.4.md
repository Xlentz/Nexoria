# Nexoria V0.3.4 – Kurzantworten und Scroll-Verhalten

**Basis:** V0.3.3

## Änderungen
- Verbindlichen Standard für kurze Texteingaben ergänzt.
- Kurzantwort-Eingabe zeigt den Hinweis „Ein Begriff (1–2 Wörter) …“.
- Aufgabe „Genetische Vielfalt“ präzisiert: eindeutige Frage, kurzer Hinweis und Erklärung mit ausdrücklich genannter Musterlösung.
- Lange akzeptierte Antwortvariante „Bodenerosion durch Wasser“ auf kurze fachlich passende Varianten reduziert.
- Beim Öffnen der Lernhistorie wird die Hintergrundseite fixiert.
- Nur der Dialog ist scrollbar; iOS-Touch-Scrolling wird unterstützt.
- Beim Schließen wird die ursprüngliche Scrollposition der Seite wiederhergestellt.

## Abnahme
- Alle Kurzantworten sind mit höchstens zwei Wörtern lösbar.
- Falsche Antwort bei „Genetische Vielfalt“ zeigt den gesuchten Begriff ausdrücklich.
- Hintergrundseite bleibt bei geöffnetem Dialog unbeweglich.
- Dialog bleibt scrollbar und schließbar.
- Bestehende IndexedDB-Daten bleiben unverändert.
- `npm ci`, `npm run test`, `npm run typecheck`, `npm run build`.
