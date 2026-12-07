# Release Notes – Nexoria V0.9.6 RC5

## Denkbereich: Muster & Reihen

- Zweiten Denkbereich in die bestehende Denkseite integriert.
- Auswahlansicht für „Logik & Schlussfolgern“ und „Muster & Reihen“ ergänzt.
- 28 neue Aufgaben in sieben Unterthemen mit je vier Aufgaben.
- 16 Single-Choice- und 12 Kurzantwort-Aufgaben.
- Schwierigkeitsverteilung: 10 easy, 10 medium, 8 hard.
- Vorhandenes Content-Schema 1.3, Antwortprüfung und Lernspeicher wiederverwendet.
- Neuen Content-Pfad in die Offline-Precache-Konfiguration aufgenommen.
- Bestehende 30 Logik-Aufgaben und deren IDs unverändert übernommen.

## Prüfergebnis

- Content-Validierung: erfolgreich für den vollständigen konfigurierten Inhaltsbestand einschließlich des neuen Denkbereichs.
- Python-Tests: 62/62 bestanden.
- Node-Tests: 18/18 bestanden.
- TypeScript-Check: nicht erfolgreich ausführbar, da React-/React-Typen und Vite-Abhängigkeiten im Arbeitsverzeichnis fehlen; zahlreiche Folgefehler sind dadurch nicht aussagekräftig.
- Produktionsbuild: abgebrochen beim TypeScript-Schritt aus demselben Abhängigkeitsgrund; Vite-Build und Service-Worker-Generierung wurden nicht erreicht.
- Browser-/iPhone- und Offline-Laufzeittest RC5: offen.

**Freigabestatus:** RC5 / Testpilot. Keine Produktionsfreigabe. Alle 58 Denkaufgaben (30 Logik, 28 Muster & Reihen) bleiben `draft`.
