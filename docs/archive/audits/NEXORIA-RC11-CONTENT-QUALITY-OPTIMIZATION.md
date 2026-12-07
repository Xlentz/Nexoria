# Nexoria V0.9.6-RC11 – Content-Qualitätsoptimierung

**Stand:** 06.12.2026  
**Basis:** RC10 GitHub-Projektpaket  
**Ergebnis:** RC11-Testversion; keine Produktionsfreigabe.

## 1. Umfang der Optimierung

- In Natur & Umwelt wurden alle 100 Aufgaben mit jeweils mindestens einem kontextbezogenen, nicht als direkte Lösung formulierten Hinweis ergänzt.
- Aufgaben-IDs und Antwortschlüssel blieben unverändert. Die geänderten Datensätze wurden versioniert.
- Vier knappe Erklärungen wurden fachlich nachvollziehbar erweitert.
- Sieben imperative Mathematik-Aufgaben erhielten fehlende Satzschlusszeichen; die Aufgaben bleiben Arbeitsaufträge und wurden nicht künstlich in Fragen umformuliert.
- Eine lange Mathematik-Frage wurde sprachlich gekürzt, ohne Zahlenverhältnis oder Lernziel zu verändern.
- Zwei auffällig unausgewogene Antwortsets wurden sprachlich parallelisiert; die richtigen Antwort-IDs blieben unverändert.

## 2. Qualitätsregelwerk nachgeschärft

Der RC10-Quality-Gate löste 140 Warnungen aus, weil jede einwortige Antwortoption pauschal beanstandet wurde. Das war für Eigennamen, Orte, Jahreszahlen, Einheiten, mathematische Werte und Fachbegriffe zu unspezifisch. Die neue Regel beanstandet nur noch isolierte Kurzoptionen in deutlich unausgewogenen Antwortsets.

Auch die bisherige Regel „ohne Fragezeichen“ war zu grob: Rechen- und Sortieraufträge sind häufig Imperative und benötigen kein Fragezeichen. Geprüft wird nun ein korrektes Satzschlusszeichen; abschließende Anführungszeichen werden berücksichtigt.

**Ergebnis:** 164 bisherige automatische Warnungen auf 1 verbleibenden redaktionellen Warnhinweis reduziert. Der verbleibende Fall betrifft eine kurze korrekte Fachbezeichnung gegenüber längeren Distraktoren in Sprache & Kommunikation. Die zugehörige Quelldatei ist durch einen SHA-256-Provenienznachweis geschützt und wurde deshalb unverändert gelassen. Das ist eine Verbesserung der formalen QA-Regel und kein Beleg dafür, dass sämtliche 842 Aufgaben fachlich-redaktionell manuell freigegeben wurden.

## 3. Prüfergebnisse

| Prüfung | Ergebnis |
|---|---:|
| Python-Tests | 107/107 bestanden |
| Node-Tests | 24/24 bestanden |
| Content-Validierung | 842/842 bestanden |
| Wissens-Quality-Gates | 7/7 ohne Blocker; 1 redaktioneller Warnhinweis |
| Natur-&-Umwelt-Hinweise | 100/100 Aufgaben |
| Exakte Aufgaben-ID-Dubletten | 0 |

Die Hinweise wurden zusätzlich auf exakte vollständige Übereinstimmung mit korrekten Antwortoptionen bzw. erwarteten Kurzantworten geprüft. Dieser automatisierte Scan ersetzt keine semantische Prüfung jedes Hinweises.

## 4. Bewusst unverändert

- Alle Aufgaben bleiben in ihrem bisherigen Veröffentlichungsstatus.
- Es wurden keine Aufgaben gelöscht und keine Aufgaben-IDs geändert.
- Antwortschlüssel und fachliche Kernaussagen wurden bei den zwei parallelisierten Antwortsets nicht geändert.
- Alle Denkaufgaben und die App-Engine bleiben unverändert gegenüber RC10.

## 5. Offene Freigabepunkte

- Die fachliche und redaktionelle Einzelprüfung aller 842 Aufgaben ist nicht abgeschlossen.
- Die neu ergänzten 100 Hinweise sind redaktionelle Entwürfe und müssen im Nutzungskontext geprüft werden.
- 33 Denk-Ähnlichkeitspaare aus RC8 sind weiterhin Kandidaten für manuelle Prüfung, keine bestätigten Dubletten.
- Vollständige npm-Installation, TypeScript-Typcheck und Vite-Produktionsbuild sind offen.
- iPhone/Safari, Tablet, Offline-Verhalten, Screenreader und WCAG 2.2 AA sind nicht manuell abgenommen.
- Kein Datensatz ist als `published` freigegeben; ein öffentliches Release bleibt blockiert.

## 6. Freigabeentscheidung

**RC11 ist eine verbesserte interne Testversion. Keine Produktionsfreigabe.**
