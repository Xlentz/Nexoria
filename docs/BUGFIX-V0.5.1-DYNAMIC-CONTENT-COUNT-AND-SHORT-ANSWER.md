# Nexoria V0.5.1 Alpha – Bugfix

## 1. Dynamische Aufgabenanzeige
- Die Wissenswelt-Karte liest Anzahl der Aufgaben, Aufgabentypen und Schwierigkeitsstufen aus derselben JSON-Datei wie der Lernbereich.
- Keine fest codierten Angaben wie „20 Aufgaben“ mehr.
- Beim Ergänzen oder Entfernen von Aufgaben aktualisieren sich die angezeigten Werte automatisch beim Laden der Wissensseite.
- Bei Ladefehlern wird keine veraltete Zahl angezeigt, sondern ein Ladehinweis.

## 2. Kurzantwort Pflanzenfresser
- Fehlerursache: Frage und Eingabehinweis legten die knappe Antwort „Pflanzen“ nahe, im Antwortschlüssel war aber ausschließlich „Pflanzliche Nahrung“ zugelassen.
- Korrektur: „Pflanzen“ und fachlich gleichwertige kurze Antworten werden akzeptiert.
- Erklärung nennt Beispiele, ohne eine einzelne Formulierung als einzig gültig zu verlangen.
- Aufgaben-ID bleibt erhalten; contentVersion wurde erhöht.

## 3. Qualitätssicherungsregel
Kurzantwort-Aufgaben müssen die naheliegende, fachlich richtige Antwort akzeptieren, die Frage tatsächlich verlangt. Platzhalter, Hinweise und Antwortschlüssel sind gegeneinander zu prüfen. Inhaltlich richtige Synonyme und Oberbegriffe dürfen nicht als falsch gewertet werden, sofern sie die Frage beantworten.

## 4. Prüfgrenzen
- JSON-Datei: 100 Aufgaben, eindeutige IDs.
- Betroffene Aufgabe: Antwortvarianten ergänzt.
- Vollständiger npm-Build und Browser-/iPhone-Test müssen nach Installation der Abhängigkeiten noch ausgeführt werden.
- Alle Inhalte bleiben im redaktionellen Entwurfsstatus; der Testbetrieb ist keine Produktionsfreigabe.
