# Adaptive Learning Engine V1.0 – Testvektoren

Diese Testvektoren ergänzen die Spezifikation. Sie sind normative Erwartungswerte für die Implementierung.

## Gewichtung
- `correct_independent` = 1.0
- `correct_supported` = 0.6
- `incorrect` = 0.0

## Erwartete Beispiele
1. 8 × `correct_independent` → Durchschnitt 1.00, 8 unabhängig → Hochstufung.
2. 5 × `correct_independent` + 3 × `correct_supported` → Durchschnitt 0.85, 5 unabhängig → Hochstufung.
3. 4 × `correct_independent` + 4 × `correct_supported` → Durchschnitt 0.80, aber nur 4 unabhängig → halten.
4. 4 × `correct_independent` + 4 × `incorrect` → Durchschnitt 0.50 → halten, sofern keine Fehlerfolge-Regel greift.
5. 3 × `correct_independent` + 5 × `incorrect` → Durchschnitt 0.375 → reguläre Herabstufung.
6. Mindestens 5 neue Ereignisse seit letzter Anpassung, letzte 3 falsch → frühzeitige Entlastung um eine Stufe.
7. Nur 4 neue Ereignisse seit letzter Anpassung, letzte 3 falsch → halten, weil Mindestmenge 5 noch nicht erreicht.
8. Nach einer Anpassung darf das alte Fenster keine weitere Anpassung auslösen. Es müssen neue Ereignisse seit `lastAdjustmentResultId` vorliegen.
