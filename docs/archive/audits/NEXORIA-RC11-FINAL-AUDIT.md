# Nexoria V0.9.6-RC11 – Abschlussaudit der Content-Optimierung

**Auditstand:** 06.12.2026  
**Basis:** RC10 GitHub-Paket mit Content- und QA-Optimierungen  
**Ergebnis:** Verbesserte interne Testversion; keine Produktionsfreigabe.

## 1. Gesamtbefund

Die RC10-App-Struktur und Denkwerkstatt bleiben erhalten. Die RC11-Arbeit konzentrierte sich auf die sieben Wissenswelten und die redaktionelle QA. Alle 100 Aufgaben in Natur & Umwelt haben nun mindestens einen kontextbezogenen Hinweisentwurf. Zusätzlich wurden vier kurze Erklärungen erweitert, sieben imperative Mathematik-Aufgaben formal abgeschlossen, eine lange Aufgabenstellung gekürzt und zwei auffällig unausgewogene Antwortsets parallelisiert.

## 2. Umfang

- 5 App-Hauptbereiche
- 7 Wissenswelten mit 700 Aufgaben
- 5 Denkbereiche mit 142 Aufgaben
- 12 aktive Inhaltsdateien mit insgesamt 842 Aufgaben
- Alle 842 IDs und die Reihenfolge innerhalb der 20 Aufgaben-Dateien im Vergleich zu RC10 erhalten
- Keine Aufgaben gelöscht; keine Antwortschlüssel bei den zwei Optionskorrekturen geändert

## 3. QA-Regelkorrektur

RC10 erzeugte 164 automatische Warnungen. Davon stammten 140 aus der pauschalen Regel, jede einwortige Antwortoption zu beanstanden. Diese Regel erzeugte Fehlalarme bei Namen, Orten, Jahreszahlen, Zahlenwerten, Einheiten und Fachbegriffen. Die neue Regel prüft nur noch isolierte Kurzoptionen in deutlich unausgewogenen Antwortsets.

Die bisherige Fragezeichen-Regel beanstandete außerdem imperative Arbeitsaufträge wie „Berechne …“. Die neue Regel prüft Satzschlusszeichen und berücksichtigt schließende Anführungszeichen. Die wenigen tatsächlich fehlenden Satzzeichen wurden ergänzt.

Ergebnis nach Kalibrierung und Korrekturen: **1 verbleibender redaktioneller Warnhinweis in sieben Wissenswelten**, keine strukturellen Blocker. Dieser eine Fall bleibt offen, weil die betroffene Quelldatei durch ihren SHA-256-Provenienznachweis unverändert bleiben muss.

Dies bedeutet nicht, dass die fachliche Richtigkeit aller 842 Aufgaben manuell bestätigt wurde. Die Quality Gates prüfen Datenstruktur und ausgewählte formale Kriterien.

## 4. Tests

| Prüfung | Ergebnis |
|---|---:|
| Python-Regression | 107/107 bestanden |
| Node-Regression | 24/24 bestanden |
| Content-Validierung | 842/842 bestanden |
| Wissens-Quality-Gates | 7/7 ohne Blocker; 1 redaktioneller Warnhinweis |
| Natur-&-Umwelt-Hinweise | 100/100 vorhanden |
| Exakte Aufgaben-ID-Dubletten | 0 |

Zusätzliche automatisierte Prüfung: kein Hinweis enthält die vollständige korrekte Antwortoption bzw. erwartete Kurzantwort als exakte Zeichenfolge. Das ist kein vollständiger semantischer Leak-Test.

## 5. Inhaltlicher Status

- 742 Aufgaben `draft`
- 100 Aufgaben `reviewed`
- 0 Aufgaben `published`

Die 100 neuen Hinweise sind redaktionelle Entwürfe. Sie machen die Aufgaben nicht automatisch fachlich freigegeben. Bei öffentlicher GitHub-Pages-Auslieferung sind statische JSON-Dateien abrufbar; Statusfelder schützen Inhalte nicht.

## 6. Offene Freigabepunkte

- Fachliche und redaktionelle Einzelprüfung aller 842 Aufgaben
- Semantische und didaktische Prüfung der 100 neuen Natur-&-Umwelt-Hinweise
- Manuelle Prüfung der 33 Denk-Ähnlichkeitspaare aus RC8
- Erfolgreiches `npm ci`, vollständiger TypeScript-Typcheck und Vite-Produktionsbuild
- Browser-, iPhone-/Safari-, Tablet- und Offline-Abnahme
- WCAG 2.2 AA- und Screenreader-Abnahme
- Veröffentlichung nur nach expliziter redaktioneller Freigabe

## 7. Freigabeentscheidung

**RC11 ist für interne Tests und kontrollierte GitHub-Validierung geeignet. Keine Produktionsfreigabe.** Das Release-Gate bleibt wegen 0 `published`-Datensätzen erwartungsgemäß blockiert.
