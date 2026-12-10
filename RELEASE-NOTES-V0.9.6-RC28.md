# Nexoria V0.9.6-RC28 – Denkraum: Weitermachen statt von vorne

**Datum:** 10.12.2026 · Anlass: Rückmeldung nach dem Test von RC27 (Update per Knopf erfolgreich; im Denkraum musste man nach dem Schließen von vorne beginnen)

## Was sich ändert
- **Fortschritt wird gespeichert:** Nach jeder Antwort merkt sich die Denkwerkstatt, wo du im Denkbereich stehst und wie viele Antworten richtig waren. Das gilt für jeden der fünf Denkbereiche getrennt.
- **Übersicht:** Angefangene Bereiche zeigen „Weiter bei Aufgabe 7 von 30“.
- **Bereichsseite:** „Du warst bei Aufgabe 7 von 30 · 5 richtig bisher“ mit „Weitermachen bei Aufgabe 7“ und „Von vorne beginnen“.
- **„Unterbrechen“** ersetzt „Runde beenden“: Der Fortschritt bleibt erhalten.
- **Startseite:** „Weitermachen“ öffnet den zuletzt genutzten Denkbereich direkt.
- Nach dem letzten Rätsel eines Bereichs und mit „Alles zurücksetzen“ im Profil wird der Fortschritt gelöscht.
- Die Reihenfolge Leicht → Mittel → Schwer bleibt.

## Technik
`src/features/logic/thinkingProgress.ts`, `localStorage`-Schlüssel `nexoria.denken.v1`. Gespeichert wird die ID der nächsten Aufgabe; kommen später Aufgaben dazu, geht es trotzdem an der richtigen Stelle weiter.

## Prüfungen
Python 194/194, Node 35/35, Typecheck, Inhaltsvalidierung, Spiegel, Produktions-Gate PASS, Quality Gates 10/10. Browser (Chromium, iPhone-Größe): Weitermachen nach Schließen und Neuladen, von der Startseite, „Von vorne“, kompletter Durchlauf löscht den Fortschritt; Antwortfeld; Lernen Ende-zu-Ende, alle 203 Übungen lösbar; Geräte und offline; PWA; Tastatur; axe 0 Verstöße, auch mit gespeichertem Fortschritt. Protokolle: `docs/verification/RC28/`.
