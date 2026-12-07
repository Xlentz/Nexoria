# QA-Bericht – Nexoria V0.7.1

## Umsetzungsumfang
- Profilalter 8–99 Jahre, optional, lokal gespeichert
- Migration bestehender Profile auf Schema V3 ohne Verlust vorhandener Einstellungen
- Altersfilter auf Basis der inklusiven `ageRange`-Grenzen
- Altersfilter bleibt bei nicht gesetztem Alter deaktiviert
- Schwierigkeitspräferenzen wirken direkt auf den Aufgabenpool
- Automatische Schwierigkeit bleibt themenbezogen und nutzt das bestehende Acht-Antworten-Modell
- Aktive Alters- und Schwierigkeitsauswahl wird in der Aufgabenansicht sichtbar gemacht
- Keine Änderung an Aufgabeninhalten, IDs oder bestehenden Lernergebnissen

## Testresultate
- Python-/Content-Tests: 14/14 bestanden
- Node-Tests: 35/35 bestanden
- Content-Validierung: 200/200 Aufgaben bestanden
- Natur & Umwelt Quality Gate: 0 Blocker, 13 redaktionelle Hinweise
- Zahlen & Mathematik Quality Gate: 0 Blocker, 54 redaktionelle Hinweise
- Altersfiltertests: Grenzen, offene Obergrenze, fehlende Altersangabe und ungültige Alterswerte geprüft
- Schwierigkeitsfiltertests: Leicht, Ausgewogen und Anspruchsvoll geprüft

## Stichproben der Aufgabenverfügbarkeit
Die Anzahl passender Aufgaben variiert nach Kategorie, Alter und Schwierigkeitspräferenz. Stichproben (Alter 9 / 12 / 16) sind in den Node-Tests und dem QA-Lauf dokumentiert. Die Anwendung zeigt eine verständliche Meldung, falls für eine Kombination keine Aufgaben vorhanden sind.

## Nicht abgeschlossen
- TypeScript-Projektcheck und Vite-Produktionsbuild konnten nicht erfolgreich abgeschlossen werden, da in der Umgebung React-/Vite-Abhängigkeiten und deren Typdefinitionen fehlen. Die resultierenden TypeScript-Diagnosen sind daher nicht als bestätigte Quellcodefehler zu interpretieren.
- Browser-/iPhone-UI-Test steht aus.

## Freigabestatus
Die Alters- und Schwierigkeitslogik ist unit-getestet. V0.7.1 ist noch nicht als vollständig produktionsfreigegeben einzustufen, bis CI-Produktionsbuild und UI-Test erfolgreich sind.
