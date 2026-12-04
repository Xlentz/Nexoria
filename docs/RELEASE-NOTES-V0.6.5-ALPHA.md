# Nexoria V0.6.5 Alpha – Startseiten-Fortschritt

## Behobener Fehler
Die Startseite zeigte bisher ausschließlich den Lernfortschritt aus Natur & Umwelt. Ergebnisse aus Zahlen & Mathematik und weiteren Lernbereichen wurden dort nicht berücksichtigt, obwohl sie im Profil korrekt in die Gesamtübersicht einflossen.

## Änderung
Die Startseite verwendet jetzt denselben Gesamtbestand gespeicherter Lernergebnisse wie das Profil und zählt pro Aufgabe nur den jeweils letzten Bearbeitungsstand. Die Fortschrittskarte, Fehlerzahl und Lernhistorie sind damit bereichsübergreifend.

## Erwartung anhand des gemeldeten Ist-Stands
- Natur & Umwelt: 31 Aufgaben
- Zahlen & Mathematik: 10 Aufgaben
- Gesamt: 41 Aufgaben
- Bei ausschließlich richtigen letzten Ergebnissen: 41 bearbeitet, 41 richtig, 0 noch offen.

## Daten
Es werden keine Lernergebnisse verändert oder gelöscht. Die bestehende lokale Speicherung bleibt unverändert.

## Tests
- Node-Test-Suite: 27/27 bestanden
- Python-Content-Tests: 13/13 bestanden
- TypeScript-/Vite-Build: in dieser Umgebung nicht ausgeführt (keine installierten npm-Abhängigkeiten).
