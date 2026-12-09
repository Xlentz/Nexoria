# Nexoria V0.9.6-RC16 – Redaktionsprüfung des Gesamtbestands

**Stand:** 09.12.2026  
**Basis:** RC15

## 1. Tab „Lernen“ wieder Platzhalter

Der Tab ist für eigenständige schulische Lernthemen vorgesehen und hat keinen Bezug zu den Wissenswelten und zum Denkraum. Die RC15-Lernakademie (Wiederholung, Themenempfehlung, Fortschritt je Wissenswelt) wurde deshalb entfernt. Der Tab zeigt wieder einen Platzhalter „Schulische Lernthemen“.

## 2. Keine Vier-Augen-Prüfung mehr

Die Markierung „Vier-Augen-Prüfung ausstehend“ und alle Anforderungen an eine nachgelagerte menschliche Freigabe sind entfallen. Neu gilt:

- Claude prüft jede Aufgabe bei ihrer Erstellung oder Änderung, nach `docs/REDAKTIONSPROZESS.md`. Es werden fünf Punkte geprüft:
  - fachlich;
  - didaktisch;
  - Antwortlogik;
  - Dubletten;
  - technisch.
- Alle 808 veröffentlichten Aufgaben tragen jetzt diesen Prüfvermerk:

  ```json
  "review": { "reviewedAt": "2026-12-09", "reviewer": "Nexoria-Redaktion – Claude (KI-Redaktionsprüfung)", "checks": { … alle true } }
  ```

- `npm run release:gate` blockiert jetzt eine veröffentlichte Aufgabe, wenn einer dieser Fälle zutrifft:
  - das `review`-Feld fehlt;
  - eine der fünf Prüfungen fehlt oder ist nicht bestanden;
  - der Prüfvermerk ist offen, etwa „ausstehend“, „pending“, „offen“ oder „Vier-Augen“.
- `CLAUDE.md` im Projektstamm legt diese Regel für jede künftige Arbeit an den Inhalten fest.
- Aktualisierte Dokumente und Daten:
  - `RELEASE-GATE-CHECKLIST.md`;
  - die README der Wissenswelten Sport und Technik;
  - die `BATCH-MANIFESTS` und `CATEGORY-QA-OVERVIEW`;
  - die `releaseRule` in `scripts/quality_gate.py` und in allen QA-Berichten.
- Historische Dokumente bleiben unverändert und erwähnen die menschliche Freigabe noch. Das betrifft:
  - die Release Notes RC13 bis RC15;
  - `docs/archive/`;
  - die Batch-Ordner;
  - die Quellen-Mappings.

  Für sie gilt dieser Abschnitt.

## 3. Redaktionsprüfung aller 808 veröffentlichten Aufgaben

Ich habe jede veröffentlichte Aufgabe einzeln gelesen: Frage, Antworten, Lösung, Hinweise, Erklärung und Lernziel. Bei 95 Aufgaben habe ich etwas korrigiert. Ihre `contentVersion` ist erhöht, ihre IDs sind unverändert.

| Welt | Korrigiert |
|---|---:|
| Technik & Digitales | 35 |
| Geschichte & Welt | 11 |
| Natur & Umwelt | 11 |
| Sprache & Kommunikation | 8 |
| Wissenschaft & Weltall | 8 |
| Zahlen & Mathematik | 7 |
| Knobelaufgaben | 3 |
| Muster & Zahlenfolgen | 3 |
| Strategie & Planung | 3 |
| Sport & Bewegung | 3 |
| Logisches Denken | 2 |
| Räumliches Denken | 1 |

### Echte Fehler in der Lösungslogik

- **Mathematik (…7f2b96672b23):** Die Frage handelte von ähnlichen Dreiecken. Lösung und Erklärung betrafen aber einen Nebenwinkel (62°). Die Frage lautet jetzt: „Ein Winkel ist 118° groß. Wie groß ist sein Nebenwinkel?“
- **Knobelaufgabe 12 Münzen (…0d990b138ddd):** Gefragt war die „richtige“ erste Wägung. Bei bekannt schwererer Münze funktioniert aber jede Aufteilung von 2:2 bis 6:6, die Lösung war also nicht eindeutig. Neu wird nach der Mindestzahl von Wägungen gefragt. Die Antwort ist 3.

### Weitere Befunde

- **Dubletten:** 13 Aufgaben fragten dasselbe wie eine andere Aufgabe derselben Welt, teils in umgekehrter Richtung. Ich habe sie durch neue Fragen ersetzt, zum Beispiel:
  - Cusco als Hauptstadt der Inka;
  - der Sturm auf die Bastille;
  - Steinkohle in der Industrialisierung;
  - Konsumenten zweiter Ordnung;
  - Ökosystemvielfalt;
  - Innenwinkel im Viereck.

  Fünf Begriffsfragen in Wissenschaft & Weltall sind jetzt Anwendungs- und Rechenaufgaben.
- **Unklare oder widersprüchliche Fragen:**
  - Zwei Geschichtsfragen verrieten die Lösung im Fragetext (Mongolen, Great Zimbabwe).
  - Eine Logikaufgabe nannte die Kisten nicht, die in den Antworten vorkamen.
  - Eine Strategieaufgabe widersprach sich selbst.
  - Eine Sportfrage verlangte eine „Aussage“, die Antworten nannten aber Ort und Jahr.
- **Hinweise passten nicht:**
  - 33 allgemeine Platzhalter-Hinweise in Technik & Digitales sind durch konkrete Hinweise ersetzt.
  - Hinweise, die zu einer anderen Aufgabe gehörten, sind korrigiert.
  - Ein Hinweis nannte die Lösung wörtlich; er ist ersetzt.
- **Erklärungen:**
  - Eine Redaktionsnotiz stand im Nutzertext und ist entfernt.
  - Erklärungen verwiesen auf Antwortbuchstaben, die die App nicht anzeigt; sie sind umformuliert.
  - Eine englische Erklärung in Sprache & Kommunikation ist jetzt auf Deutsch.
  - Mehrere Erklärungen sind fachlich präzisiert.
- **Antworten:**
  - Kurzantworten akzeptieren weitere gleichwertige Schreibweisen, zum Beispiel `5,6 · 10^-4`, `0,6`, „3 Wägungen“.
  - Unpassende Ablenker sind ersetzt.
  - Zwei Schwierigkeitsgrade sind angepasst.
- **Lernziele und Kompetenzen:** 14 umgeschriebene Aufgaben haben passende Lernziele erhalten. Zwei Aufgaben sind der richtigen Kompetenz zugeordnet.

Bewusst belassen habe ich Paare, die ähnlich klingen, aber verschiedene Kompetenzen prüfen. Ein Beispiel ist Fachbegriff gegenüber Prinzip in der Physik.

### Grenzen dieser Prüfung

- Die Prüfung ist eine sorgfältige KI-Redaktionsprüfung. Fachliche Richtigkeit, Didaktik und Antwortlogik habe ich inhaltlich beurteilt.
- Die Quellen-URLs habe ich in dieser Runde nicht erneut einzeln aufgerufen. Ob sie noch erreichbar sind, ist nicht neu geprüft.

## 4. Technik

- `npm run sync:technology-digital` hätte `technik-digitales/tasks.json` aus den historischen Entwurfs-Batches neu erzeugt und damit alle Korrekturen überschrieben. Das Skript bricht jetzt ohne `--overwrite-from-batches` ab.
- Neue Tests in `tests/test_rc16_editorial_review.py` prüfen:
  - dass es keine offenen Prüfvermerke gibt;
  - dass alle Prüfvermerke vollständig sind;
  - dass der Release-Gate unvollständige Vermerke ablehnt;
  - dass der Redaktionsprozess dokumentiert ist;
  - dass das Technik-Sync-Skript abbricht;
  - die beiden korrigierten Lösungsfehler;
  - dass es keine wörtlich gleichen Fragen gibt.
- Version `0.9.6-rc.16`, Service-Worker-Cache `nexoria-shell-0.9.6-rc.16`.

## 5. Noch offen

- Test auf echten Geräten: iPhone/Safari, Tablet, PWA-Installation und Offline-Betrieb.
- Bestätigung, dass der GitHub-Actions-Lauf nach dem Hochladen auf GitHub durchläuft.
- Prüfung, ob die Quellen-URLs noch erreichbar sind.
- In etwa 45 % der Auswahlaufgaben ist die richtige Antwort noch knapp die längste. Die Tests verhindern deutliche Ausreißer.
- Inhalte für den Tab „Lernen“.

Prüfprotokolle: `docs/verification/RC16/`.
