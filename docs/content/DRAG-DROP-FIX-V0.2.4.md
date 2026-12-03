# Nexoria V0.2.4 – Korrektur Drag-and-Drop bei Sortieraufgaben

## Fehlerursache
Die vorherige Implementierung aktivierte den Ziehstatus beim Pointer-Down, führte die eigentliche Verschiebung aber über `pointerenter` am Listenelement aus. Das ist bei Touch-Eingaben auf iOS nicht zuverlässig.

## Änderung
- Pointer Capture wird am Ziehgriff aktiviert.
- Während `pointermove` wird das Element unter der Fingerposition über `document.elementFromPoint()` ermittelt.
- Die Reihenfolge wird anhand der stabilen Aufgaben-IDs verschoben; die sichtbaren Positionsnummern werden neu berechnet.
- `pointerup` und `pointercancel` beenden den Ziehvorgang.
- Tastaturbedienung mit Pfeil-hoch/-runter und die sichtbaren Pfeil-Buttons bleiben als Alternativen erhalten.
- Aufgabenreihenfolge, Zufallsmischung und Antwortauswertung wurden nicht verändert.

## Prüfung
- Content-Validierung: 20/20 bestanden.
- Validator-Tests: 8/8 bestanden.
- Vollständiger TypeScript-/Vite-Build: nicht bestätigt. Die vorhandene `node_modules`-Installation enthält unvollständige Typdefinitionen; `npm ci` lief in der Arbeitsumgebung in einen Timeout.
- Drag-and-Drop auf iOS: nach Deployment praktisch zu testen.
