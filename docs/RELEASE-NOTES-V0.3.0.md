# Nexoria V0.3.0 – Adaptive Pilot und Textgrößen-Fix

**Basis:** V0.2.6  
**Status:** Implementiert; TypeScript-/Produktionsbuild in dieser Umgebung nicht abschließend verifiziert.

## 1. Adaptive Schwierigkeitssteuerung – Pilot Natur & Umwelt

- Profilpräferenz wird an die Wissenswelt übergeben.
- `adaptive` startet bei `easy` und lädt den lokal gespeicherten Kompetenzstand.
- Ergebnisse werden lokal in IndexedDB gespeichert.
- Ergebnisgewichtung: selbstständig richtig 1,0; richtig mit Hinweis 0,6; falsch 0,0.
- Reguläre Anpassung nach acht Ergebnissen: Hochstufung bei Durchschnitt >= 0,80 und mindestens fünf selbstständigen richtigen Antworten; Herabstufung bei Durchschnitt <= 0,40.
- Drei aufeinanderfolgende falsche Antworten lösen ab fünf Ergebnissen eine vorläufige Entlastung aus.
- Pro Entscheidung maximal eine Schwierigkeitsstufe.
- Manuelle Präferenzen steuern die Aufgabenpriorisierung und setzen automatische Anpassung aus.
- Aufgaben werden nach Präferenz priorisiert; verfügbare Ausweichaufgaben bleiben erreichbar.
- Die Pilot-Auswertung verwendet zunächst einen gemeinsamen Kompetenzbereich `knowledge.nature-environment`, da die 20 Pilotaufgaben jeweils unterschiedliche Lernziele besitzen und für eine belastbare Einzelkompetenz-Auswertung nicht genügend Wiederholungen vorhanden sind.

## 2. Textgröße

Die bisherige Einstellung änderte zwar `data-text-scale`, viele feste CSS-Schriftgrößen waren jedoch in Pixeln definiert und reagierten nicht auf `--font-scale`. Alle CSS-`font-size`-Deklarationen wurden deshalb an die Skalierungsvariable gekoppelt. Die Stufen Standard, Groß und Sehr groß sollen nun die typografischen Größen konsistent skalieren.

## 3. Lernhistorie und Grenzen

- Speicherung erfolgt lokal in IndexedDB; keine Synchronisierung oder externe Übertragung.
- Der Pilot zählt jeden abgeschlossenen Aufgabenlauf einmal.
- Der aktuelle Aufgaben-Pilot bietet noch keine erneuten Versuche; `attemptCount` bleibt deshalb 1.
- Spaced Repetition, langfristige Behaltensanalyse, Alters-/Klassenstufenprofilfilter und bereichsübergreifende Kompetenzprofile sind nicht Bestandteil dieses Releases.
- Die Inhalte behalten ihren bisherigen Entwurfsstatus; diese technische Integration erteilt keine redaktionelle Veröffentlichungsfreigabe.

## 4. Tests

Automatisierte Engine-Tests: `npm run test:adaptive`.

Content-Tests: `npm run test:content` und `npm run validate:content`.

Vor Veröffentlichung muss zusätzlich `npm ci` und `npm run build` in GitHub Actions erfolgreich laufen. Der lokale Build wurde hier wegen des Zeitlimits bei der Installation der npm-Abhängigkeiten nicht bestätigt.
