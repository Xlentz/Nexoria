# Verifikationsbericht – V0.9.6-rc.2

## Ergebnis

- Content-Validierung: **700/700 Datensätze bestanden** (sieben Wissenswelten)
- Python-Regressionstests: **40/40 bestanden**
- Node.js-Regressionstests: **18/18 bestanden**
- Service-Worker-Generator: **bestanden**, 19 Precache-Einträge, Sprachaufgaben-Datei genau einmal
- Aufgaben-Quellintegrität: **SHA-256 stimmt mit V0.5.10 überein**
- Sieben Wissenswelten: eindeutige Schlüssel, Kategorien und Pfade
- Doppelte Wissenswelt-Registrierung aus V0.9.6-rc.1: **behoben und getestet**
- Bestehende sechs Aufgabenbestände: **unverändert**

## Nicht verifiziert

Der TypeScript-/Vite-Produktionsbuild konnte in dieser Arbeitsumgebung nicht abgeschlossen werden: `node_modules` ist nicht installiert, React-Typdefinitionen fehlen und Vite ist nicht lokal verfügbar. Frühere npm-Installationsversuche scheiterten an der nicht erreichbaren npm-Registry. Das ist kein nachgewiesener Quellcodefehler, aber auch kein bestandener Build.

Der iPhone-/Safari-, Persistenz- und Offline-Praxistest wurde nicht ausgeführt. Diese Prüfungen bleiben Release-Gates.

Die vollständigen Befehle und Ergebnisse stehen in `VERIFICATION-RESULTS.txt` und im Ordner `verification/`.

**Status:** integrierter Release Candidate, nicht produktiv freigegeben. Keine GitHub-Übertragung und kein Deployment erfolgt.
