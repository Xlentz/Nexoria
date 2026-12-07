# Fachredaktionelle Freigabe – Wissenschaft & Weltall V0.9.3

**Prüfdatum:** 05.12.2026  
**Umfang:** 100 Aufgaben  
**Verantwortung:** Nexoria-Fachredaktion (KI-gestützte redaktionelle Prüfung im Auftrag des Projektverantwortlichen)  
**Entscheidung:** `reviewed` – für einen begrenzten privaten Testkreis vorbereitet.

## Fachredaktionelles Urteil

Der Aufgabenbestand ist in seiner Gesamtheit fachlich plausibel und für einen privaten Testkreis geeignet. Die fachlichen Aussagen sind mit aufgabenbezogenen Quellen im Claim-Mapping hinterlegt. Frage, Antwortschlüssel, Erklärung, Aufgabenformat und Schwierigkeitsstufe wurden geprüft. Es wurden keine verbliebenen fachlichen Blocker festgestellt.

## Letzte Korrekturen in V0.9.3

- Aufgaben 56–58: Drei redundante Wiederholungen der Einheiten Newton, Joule und Ampere wurden durch die SI-Basiseinheiten Meter, Kilogramm und Sekunde ersetzt. Beleg: BIPM, „SI – Base units“.
- Aufgabe 62: Die wiederholte Zuordnung Kraft/Energie/Stromstärke wurde durch Druck/Pascal, Leistung/Watt und magnetische Flussdichte/Tesla ersetzt. Beleg: OpenStax Physics, Tabelle A2.
- Aufgabe 69: Eine Sortieraufgabe, die eine geometrische Beziehung fälschlich als zeitliche Abfolge darstellte, wurde durch eine eindeutige Verständnisfrage zum Reflexionsgesetz ersetzt. Beleg: OpenStax Physics, Abschnitt 16.1.
- Alle 100 Hinweise wurden aufgabenspezifisch formuliert; sie geben die Lösung nicht direkt preis.

## Altersorientierung

Die redaktionellen Orientierungen Junior (8–10), Senior (11–14) und Experte (ab 15) sind dokumentiert. Sie sind keine empirischen Altersnormen und stellen keine technischen Zugangsbeschränkungen dar. Maßgeblich bleibt Kompetenz vor Alter.

## Technischer Status

- Content-Schema: 100/100 bestanden.
- Python-Tests: 16/16 bestanden.
- Adaptive-/Auswahltests: 10/10 bestanden.
- Exakte Prompt-Dubletten über die vier vorhandenen Wissenswelten: keine gefunden.
- TypeScript-/Vite-Produktionsbuild: nicht bestätigt. `npm ci` lief in der Arbeitsumgebung in einen Timeout; der Offline-Versuch scheiterte, weil Pakete nicht im lokalen npm-Cache vorhanden waren.

Deshalb erhalten alle Aufgaben den Status `reviewed`, nicht `published`. Das technische Review-Feld bleibt ausdrücklich `false`.

## Einsatzgrenze

Diese Freigabe gilt für einen begrenzten privaten Testkreis. Sie ist keine öffentliche Veröffentlichung und keine unabhängige menschliche Fachbegutachtung. Vor einer Weitergabe ist ein erfolgreicher Produktionsbuild sowie ein kurzer Smoke-Test auf dem tatsächlichen Zielgerät erforderlich. GitHub Pages ist öffentlich erreichbar; für einen tatsächlich geschlossenen Kreis ist ein privater Verteilweg oder eine zugriffsgeschützte Hosting-Lösung erforderlich.
