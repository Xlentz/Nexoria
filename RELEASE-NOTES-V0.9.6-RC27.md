# Nexoria V0.9.6-RC27 – Kurze Eintippantworten, Antwortfeld im Denkraum

**Datum:** 10.12.2026 · Anlass: Rückmeldung aus dem Test im Denkraum (L10 „Der rote Ball“)

## Eintippaufgaben: höchstens zwei Wörter
Neue Regel: Muss man eine Antwort eintippen, besteht die Lösung aus höchstens zwei Wörtern. Geprüft wurden alle 194 Eintippaufgaben (jetzt 191). Vier Denkraum-Aufgaben hatten längere Lösungen und sind umgebaut:

| Aufgabe | vorher | jetzt |
|---|---|---|
| L10 – Der rote Ball | Satz eintippen („Der rote Ball liegt nicht in der Kiste.“) | Auswahlaufgabe mit drei Aussagen |
| L22 – Der verschwundene Keks | Satz eintippen („Das lässt sich nicht eindeutig bestimmen.“) | Auswahlaufgabe mit vier Aussagen |
| K10 – Vier Streichholzhaufen | „B nach A“ eintippen | Auswahlaufgabe mit vier Zügen |
| S16 – Vorrat für mehrere Runden | Runden und Rest eintippen | nur noch der Rest: „2“ |

Jede Änderung ist redaktionell geprüft: eine eindeutige Lösung, plausible falsche Antworten, die richtige Antwort fällt nicht durch ihre Länge auf. `contentVersion` und Prüfvermerk sind aktualisiert. Die Regel steht in `CLAUDE.md` und `docs/REDAKTIONSPROZESS.md`; `tests/test_rc27_short_answers.py` prüft sie für alle Aufgaben.

## Antwortfeld im Denkraum
„Deine Antwort“ stand doppelt – vor dem Feld und als Platzhalter darin – und das Feld war schwarz und schmal. Jetzt wie in Wissen und Lernen: Beschriftung darüber, volle Breite im App-Stil, Platzhalter „Antwort eingeben …“.

## Prüfungen
Python 189/189, Node 35/35, Typecheck, Inhaltsvalidierung, Spiegel, Produktions-Gate PASS, Quality Gates 10/10. Browser (Chromium): ganze Runde Logik mit den hinterlegten Lösungen, Lernen Ende-zu-Ende, alle 203 Übungen lösbar, Geräte und offline, PWA, Tastatur, axe 0 Verstöße. Protokolle: `docs/verification/RC27/`.
