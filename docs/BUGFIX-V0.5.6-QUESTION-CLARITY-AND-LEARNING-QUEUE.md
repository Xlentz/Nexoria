# V0.5.6 – Fragestellung und fortlaufende Aufgabenreihenfolge

## 1. Buche-Aufgabe
- Entfernt wurde der unklare Bezug „in der Quelle genannt“.
- Neue Formulierung: „Über welchen Pflanzenteil nimmt eine Buche Wasser aus dem Boden auf?“
- Erklärung benennt die Antwort ausdrücklich.
- Aufgaben-ID bleibt erhalten; contentVersion wurde erhöht.

## 2. Lernreihenfolge über Sitzungen hinweg
Beim Start einer normalen Wissensrunde werden die gespeicherten Ergebnisse aller Themen der Kategorie gelesen und je Aufgabe der letzte Bearbeitungsstand bestimmt.

Auswahlreihenfolge:
1. Noch nie beantwortete Aufgaben.
2. Aufgaben, deren letzter gespeicherter Stand falsch ist.
3. Wenn alle Aufgaben zuletzt richtig beantwortet wurden: neuer Durchlauf mit dem gesamten Aufgabenbestand.

Richtig beantwortete Aufgaben werden nicht erneut gezeigt, solange noch unversuchte oder noch nicht richtig gelöste Aufgaben vorhanden sind. Der Stand bleibt beim Verlassen der App erhalten, weil die Auswahl auf der lokal gespeicherten Lernhistorie beruht.

Gezielte Wiederholung über den bestehenden Modus „repeat=wrong“ bleibt separat.

## Grenzen
Die Auswahl verwendet den zuletzt gespeicherten Versuch pro Aufgaben-ID. Der tatsächliche iPhone-Laufzeittest mit vorhandener IndexedDB-Historie ist noch auszuführen.
