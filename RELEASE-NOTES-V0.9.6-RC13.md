# Nexoria V0.9.6-RC13 – Auditkorrekturen

> **Hinweis (RC15, 08.12.2026):** Der Abschnitt „Content-Audit abgeschlossen (07.12.2026)“ beschreibt den Stand vor der Veröffentlichung; der Abschnitt „Bereinigung des aktuellen GitHub-Exports (08.12.2026)“ weiter unten ist der spätere, gültige RC13-Stand. Seitdem sind 808 Aufgaben `published` und 34 `retired`; der Produktions-Gate meldet `PASS`. Die Angaben „0 `published`“ und „`BLOCKED`“ unten sind überholt. Aktueller Stand: `RELEASE-NOTES-V0.9.6-RC15.md`.

**Basis:** RC12-GITHUB + externes Audit vom 07.12.2026  
**Status:** Korrekturstand zur technischen und redaktionellen Nachprüfung; keine Produktionsfreigabe.

## Wesentliche Änderungen

- Korrektur des Kloster-Lösungsschlüssels und Überarbeitung der Frage zu offenen Internetstandards.
- Korrektur der Erklärung zum Wechselmuster sowie Beseitigung ausgewählter mehrdeutiger Aufgabenformulierungen.
- Ergänzung zulässiger Kurzantwortvarianten und einheitlicher Leerzeichen-Normalisierung in Denkaufgaben.
- Hinweise bei ausgewählten Aufgaben entschärft; Quellen bleiben in den Quellenfeldern statt als Quellenwissen im Fragetext. Externe Links sind als externe Websites gekennzeichnet.
- Ausgewählte Denkaufgaben nach Schwierigkeit und Zielgruppe nachkalibriert.
- Produktive Auslieferung strikt auf `published` begrenzt; Entwürfe und nur geprüfte Inhalte werden nicht angezeigt.
- Ungültige Einzelaufgaben werden übersprungen, statt ein ganzes Paket zu blockieren.
- Denkaufgaben-Antwortoptionen werden gemischt; Wissensaufgaben-Warteschlange behält ihre anfängliche Lernpriorisierung.
- Skip-Link, Query-Bereinigung bei Navigation, Lernhistorie-Zuordnung, Antwortfeedback und progressive Hinweise verbessert.
- Service Worker: Inhalts-JSON wird network-first mit Cache-Fallback; fehlende Offline-Inhalte liefern einen sichtbaren 503-Fehler statt synthetischer Leerdateien.
- Service-Worker-Generator aktualisiert Quell- und Build-Datei; Cache-Version auf RC13 erhöht. 22 statische Precache-Pfade wurden auf vorhandene Dateien geprüft.
- Error Boundary und Dialog-/Fokusbehandlung ergänzt (siehe Korrekturbericht).

## Content-Audit abgeschlossen (07.12.2026)

Der vollständige Inhaltsbestand umfasst 842 Datensätze: **808 `reviewed`, 34 `retired`, 0 `draft`, 0 `published`**. Alle 742 ursprünglichen Entwürfe wurden entschieden; 708 davon zusätzlich geprüft, 34 wegen Redundanz aus dem aktiven Pool genommen. Zwei falsch kategorisierte Datensätze wurden mit stabilen IDs nach „Wissenschaft & Weltall“ verschoben.

Die Regressionstests wurden an die aktuelle Datenbasis angepasst: 119/119 Python-Tests und 24/24 Node-Tests bestanden. Die kanonische Schema-Validierung besteht für 842/842 Datensätze. Der Release-Gate schließt `retired` korrekt aus und blockiert die 808 aktiven, noch nicht veröffentlichten Datensätze.

Die Lernbereiche bleiben leer, bis Inhalte formal redaktionell freigegeben und auf `published` gesetzt werden. `reviewed` ist keine automatische Produktionsfreigabe.

## Nicht abgenommen

- Erfolgreicher `npm ci`, echter TypeScript-Check und Vite-Produktionsbuild konnten in einer Offline-Umgebung nicht nachgewiesen werden.
- iPhone-/Safari-, Touch-Drag-, PWA-Offline- und Update-Tests benötigen reale Geräte-/Browserausführung.
- Mathematik- und Sport-Quality-Gates wurden erneut ausgeführt: beide `PASS_WITH_EDITORIAL_REVIEW`; Mathematik mit einem Hinweis, Sport ohne Hinweis. Der dokumentierte Gesamtstand der sieben Wissenswelt-Gates bleibt 7/7 `PASS_WITH_EDITORIAL_REVIEW`.
- Kein manuelles menschliches Vier-Augen-Sign-off für sämtliche 842 Aufgaben wurde vorgetäuscht.

## Bereinigung des aktuellen GitHub-Exports (08.12.2026)

- Die zehn synthetischen `[TEST]`-Aufgaben und `test-content/` wurden entfernt.
- Das ausschließlich dafür verwendete Merge-Skript, der Testmodus-Regressionstest und die veraltete Testcontent-Anleitung wurden entfernt.
- URL-basierter Testmodus (`?nexoriaTest=1`), Testmodus-Banner und die Möglichkeit, `[TEST]`-Entwürfe im Runtime-Code zuzulassen, wurden aus App und Deployment-Sanitizer entfernt.
- Der Sanitizer liefert ausschließlich `published`-Datensätze aus.
- Die redaktionellen Quelldaten unter `content/` wurden nicht verändert. Der Runtime-Bestand unter `public/content/` enthält 808 `published`- und 34 `retired`-Datensätze; der Produktions-Sanitizer behält 808 veröffentlichte Aufgaben.
- Allgemeine Regressionstests und Content-Qualitätsprüfungen bleiben als Entwicklungswerkzeuge erhalten.
- Nach der Bereinigung: 119/119 Python-Tests, 28/28 Node-Tests und Content-Schema-Validierung erfolgreich.
