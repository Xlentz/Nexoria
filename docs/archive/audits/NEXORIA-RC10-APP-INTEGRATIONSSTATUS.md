# Nexoria RC10 – App-Integrationsstatus

**Stand:** 06.12.2026  
**Projektversion:** 0.9.6-rc.10  
**Ergebnis:** vollständiger Quellstand für GitHub vorbereitet; technische Produktionsfreigabe bleibt offen.

## Integrierter Funktionsumfang

- Bestehende React-/TypeScript-App mit den fünf Hauptbereichen Start, Wissen, Denken, Lernen und Profil erhalten.
- Sieben Wissenswelten mit zusammen 700 Aufgaben erhalten.
- Denkwerkstatt mit allen fünf Bereichen und 142 Aufgaben in die bestehende App integriert.
- RC10-Qualitätskorrekturen an Aufgaben, Hinweisen, Erklärungen und Freitextantworten enthalten.
- Stabile Sortierung der Denkaufgaben nach Leicht, Mittel und Schwer.
- Lernresultate werden über die vorhandene lokale Lernpersistenz gespeichert.
- Service-Worker-Generator enthält alle sieben Wissens- und fünf Denkaufgaben-Dateien im Offline-Precache.
- GitHub-Workflow zur Validierung ist enthalten; automatisches Deployment ist nicht aktiviert.

## Verifikation des gelieferten Quellpakets

| Prüfung | Ergebnis |
|---|---:|
| Python-Tests | 101/101 bestanden |
| Node-Tests | 24/24 bestanden |
| Content-Validierung | 842/842 bestanden |
| ZIP-Integrität | bestanden |
| TypeScript | offen – Abhängigkeiten lokal nicht vollständig installierbar |
| Vite-Build | offen – konnte deshalb nicht ausgeführt werden |
| iPhone/Safari/Offline | manuelle Abnahme ausstehend |

## Aktueller Auditbefund

- 842 Aufgaben in 12 Paketen; alle IDs sind eindeutig.
- Keine exakten Prompt-Duplikate im gesamten Aufgabenbestand.
- Alle sieben Wissenswelten bestehen das automatisierte Quality Gate ohne Blocker; 164 redaktionelle Warnhinweise bleiben offen.
- In Natur & Umwelt haben alle 100 Aufgaben aktuell keine Hinweise.
- 33 Ähnlichkeitspaare aus dem Denk-Audit bleiben eine manuelle Redaktionsprüfung; sie wurden nicht automatisch als Dubletten gelöscht.
- Die Startseiten-Wiederholungszahl und die Filterung der Kompetenzhistorie wurden korrigiert und mit Regressionstests abgesichert.

## Wichtige Freigabegrenze

Die 142 Denkaufgaben haben weiterhin `status: draft`. Die App lädt diese Aufgaben für den vorgesehenen Pilotbetrieb. Bei einem öffentlichen GitHub-Pages-Deployment sind die statischen JSON-Dateien und damit auch Draft-Inhalte öffentlich abrufbar. `draft` ist kein technischer Zugriffsschutz.

**Empfehlung:** Das Paket zunächst in einen separaten Branch bzw. ein Test-Repository hochladen. Erst nach erfolgreichem GitHub-Actions-Build und manueller Browser-/iPhone-/Offline-Abnahme über eine Produktionsveröffentlichung entscheiden.
