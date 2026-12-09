# Nexoria V0.9.6-RC23 – Lerneinheit Zeitformen ausgebaut

**Stand:** 09.12.2026  
**Basis:** RC22

## 1. Rückmeldung aus dem iPhone-Test (09.12.2026)

Der Projektinhaber hat den Tab „Lernen“ online und offline auf dem iPhone getestet. Beides funktioniert. Es gab zwei inhaltliche Befunde:

1. Die Frage „Mit welchem Ausdruck zeigst du, dass etwas als Letztes passiert?“ passt nicht zu „Zeitformen des Verbs“.
2. 10 Aufgaben pro Runde sind in Ordnung, aber es sollten mehr und abwechslungsreichere Aufgaben sein. In der getesteten Runde kamen nur Präsens und Präteritum vor.

**Ursachen**
- Zu 1: Die Aufgaben zur reinen Reihenfolge („zuerst“, „dann“, „zum Schluss“, „bevor“, „während“) stehen im Rahmenlehrplan im selben Standardbereich wie die Tempora. Mit Verbformen haben sie aber nichts zu tun.
- Zu 2: Präsens und Präteritum waren übervertreten. Perfekt und Futur hatten zusammen nur 17 von 42 Übungen. Die Runden wurden außerdem rein zufällig zusammengestellt.

## 2. Änderungen an der Einheit

**Ausgemustert (5)**
- Die zwei Sortieraufgaben (Kuchen backen, Emmas Morgen) und die drei Auswahlaufgaben zu „bevor“, „während“ und „zum Schluss“ sind jetzt `retired`.
- Die Erklärkarte „Zeitliche Abfolgen“ ist ersetzt durch „Welche Zeitform passt wann?“: Präsens für jetzt und immer wieder, Futur für später, Präteritum beim Aufschreiben, Perfekt beim mündlichen Erzählen; in einer Geschichte bei einer Zeitform bleiben.
- Zeitliche Abfolgen können später eine eigene Lerneinheit werden.

**Neu (36 Übungen)**, alle beim Schreiben redaktionell geprüft:

| Zeitform | vorher | jetzt | Beispiele für neue Übungen |
|---|---:|---:|---|
| Präsens | 6 | 15 | „fährt“, „sprichst“, „seid“ statt „seit“, Formen von „laufen“ zuordnen |
| Präteritum | 11 | 16 | Grundform und Präteritum zuordnen (ging, sah, kam, fand), „brachte“ statt „bringte“, in einer Geschichte im Präteritum bleiben |
| Perfekt | 11 | 19 | „geschrieben“, „gekauft“, „sind gerannt“ oder „hast aufgeräumt“, richtig gebildetes Perfekt finden |
| Futur | 6 | 13 | Formen von „werden“, richtig gebildetes Futur finden, Falle „Mein Bruder wird morgen zehn Jahre alt.“ (Präsens) |
| Vergleich | 3 | 10 | „Ich lese / las / habe gelesen / werde lesen“ zuordnen, Grundform zu „sang“ und „ist gefahren“, welche Zeitformen ein Hilfsverb brauchen |
| **Gesamt** | **37** | **73** | |

- Die Zahl „vorher“ zählt die 37 Übungen von RC22, die in der Einheit bleiben.
- Aufgabentypen: 39 Auswahl, 25 Kurzantwort, 9 Zuordnung. Jede Zeitform hat mindestens drei Aufgabentypen.
- Schwierigkeit: 28 leicht, 37 mittel, 8 schwer.
- Antwortlängen: Die richtige Antwort ist in 5 von 39 Auswahlaufgaben die längste; nach Zufall wären es etwa 10.
- Sätze, die mehrere Zeitformen zulassen, sind vermieden. Zwei geplante Aufgaben („Gerade ___ Ben ein Buch.“, „Jeden Abend ___ Oma …“) habe ich verworfen bzw. umgebaut, weil dort auch eine Vergangenheitsform grammatisch möglich wäre. Wo die Zeitform nicht aus dem Satz folgt, nennt die Aufgabe sie ausdrücklich.
- Die 37 übernommenen Übungen haben ein neues Thema (`topicId` je Zeitform) und deshalb `contentVersion` 2.

## 3. Gemischte Übungsrunden

- Die Übungen sind nach Themen gegliedert: Präsens, Präteritum, Perfekt, Futur und Vergleich.
- Eine Runde zieht reihum aus allen Themen, bei 10 Aufgaben also je zwei pro Thema, und mischt danach die Reihenfolge.
- Noch nicht richtig gelöste Übungen haben weiter Vorrang. Erst wenn ein Thema keine offenen Übungen mehr hat, füllen andere Themen die Runde auf.
- Das gilt für alle künftigen Lerneinheiten. Die Regel für neue Einheiten steht in `docs/ARBEITSSTAND.md`: Jede Übung muss zum Titel passen, und jedes Thema braucht genug Übungen.

## 4. Tests und Prüfungen

- **Neue Tests:** Jede Zeitform hat mindestens 12 Übungen und 3 Aufgabentypen. Die Einheit enthält keine Reihenfolge-Aufgaben mehr. Die Runden mischen die Themen.
- **Angepasste Tests:** Bestandszahlen (881 veröffentlicht, 39 ausgemustert, 920 Datensätze).
- **Ergebnisse:**
  - Python 167/167 und Node 35/35 bestanden.
  - Schema-Validierung bestanden, Produktions-Gate PASS.
  - Quality Gates: 8/8 ohne Blocker und ohne Hinweise.
- **Browser (Chromium):**
  - Ende-zu-Ende-Test des Tabs mit 133 Einzelprüfungen bestanden.
  - Alle 73 Übungen sind mit der hinterlegten Lösung lösbar.
  - Die ersten fünf Runden enthalten jeweils alle fünf Themen.
  - Geräte- und Offline-Test, PWA-Manifest, Tastaturtest und axe-core (0 Verstöße) bestanden.
- Die Protokolle liegen in `docs/verification/RC23/`.

## 5. Hinweis zum Lernstand

Der gespeicherte Lernstand bleibt erhalten. Schon gelöste Übungen zählen weiter. Die Übersicht zeigt jetzt „x von 73 schon richtig gelöst“.
