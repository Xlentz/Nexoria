# Redaktionsprozess für Aufgaben

**Gültig ab:** RC16 (09.12.2026)

## Grundsatz

Nexoria hat keine getrennte menschliche Freigabestufe. Eine „Vier-Augen-Prüfung“ oder andere offene Prüfvermerke gibt es nicht mehr.

Jede Aufgabe wird **bei der Erstellung bzw. Änderung** von Claude redaktionell geprüft. Erstellung und Prüfung sind ein Arbeitsschritt. Eine Aufgabe wird erst gespeichert, wenn alle fünf Prüfungen bestanden sind. Sonst wird sie korrigiert oder verworfen.

Die Prüfung ist eine sorgfältige KI-Redaktionsprüfung. Sie wird nicht als menschliche Prüfung ausgegeben.

## Die fünf Prüfungen

| Prüfung (`checks`) | Was geprüft wird |
|---|---|
| `factual` | Die Aussage ist fachlich richtig und durch die angegebene Quelle gedeckt. Die Quelle ist seriös und passt zum Inhalt. |
| `didactic` | Frage, Hinweise und Erklärung sind verständlich und altersgerecht. Hinweise helfen, ohne die Lösung zu verraten. Die Erklärung begründet die Lösung. Lernziel, Schwierigkeit und Kompetenz passen zur Frage. |
| `answerLogic` | Es gibt genau eine eindeutig richtige Lösung. Eintippaufgaben (Kurzantwort) haben eine Lösung aus höchstens zwei Wörtern, z. B. „Leon“, „45 Minuten“; gleichwertige Schreibweisen sind akzeptiert. Braucht die Lösung einen Satz oder zwei Angaben, wird die Frage enger gestellt oder es wird eine Auswahlaufgabe. Die Ablenker sind plausibel, aber eindeutig falsch. Die richtige Antwort fällt nicht durch ihre Länge auf. Die Frage verrät die Antwort nicht. |
| `duplicates` | Es gibt keine inhaltliche Dublette in derselben Welt, auch nicht in umgekehrter Richtung (Begriff → Definition und Definition → Begriff). |
| `technical` | Die Aufgabe ist schemakonform. IDs, Payload-Verweise, Status und `contentVersion` stimmen. Es gibt keine Redaktionsnotizen im Nutzertext. |

## Pflichtangaben jeder veröffentlichten Aufgabe

```json
"review": {
  "reviewedAt": "JJJJ-MM-TT",
  "reviewer": "Nexoria-Redaktion – Claude (KI-Redaktionsprüfung)",
  "checks": { "factual": true, "didactic": true, "answerLogic": true, "duplicates": true, "technical": true }
}
```

Bei jeder inhaltlichen Änderung einer Aufgabe:
- `contentVersion` um 1 erhöhen;
- `reviewedAt` aktualisieren;
- die ID beibehalten.

Eine Aufgabe, die nicht mehr gezeigt werden soll, wird auf `retired` gesetzt und nicht gelöscht.

## Ablauf bei neuen Inhalten

1. Aufgabe schreiben und dabei die fünf Prüfungen durchführen.
2. Gegen den Bestand der Welt auf Dubletten prüfen.
3. Aufgabe in `public/content/<bereich>/<welt>/tasks.json` mit Status `published` und vollständigem `review`-Feld speichern. Diese Datei ist der maßgebliche Stand.
4. `npm run sync:content` ausführen (Spiegel unter `content/`).
5. Diese Prüfläufe ausführen; alle müssen bestehen:
   - `npm run validate:content`
   - `npm test`
   - `npm run release:gate`
   - `npm run build`
6. Gefundene Probleme und ihre Korrekturen in den Release Notes festhalten.

## Automatische Absicherung

`npm run release:gate` blockiert eine veröffentlichte Aufgabe, wenn einer dieser Fälle zutrifft:
- das `review`-Feld fehlt;
- eine der fünf Prüfungen ist nicht `true`;
- der Prüfer enthält einen offenen Vermerk wie „ausstehend“, „pending“, „offen“ oder „Vier-Augen“.

`tests/test_rc16_editorial_review.py` sichert diese Regel zusätzlich ab.

## Grenzen

- Quellen-URLs werden bei der Erstellung geprüft, soweit ein Netzzugang besteht. Ob die Links später noch erreichbar sind, wird nicht laufend überwacht.
- Seit RC21 sind Quellen ein interner Rechercheleg: Sie bleiben im Feld `sources` jeder Aufgabe gespeichert und sind für neue Wissensaufgaben Pflicht, werden in der App aber nicht angezeigt. Sie dienen der Prüfung beim Erstellen und der Nachprüfung bei Rückfragen oder veralteten Fakten.
- Die Lernakademie (Tab „Lernen“) ist für eigenständige schulische Lernthemen vorgesehen. Für ihre Inhalte gilt derselbe Prozess. Zusätzlich muss jede Übung zur Niveaustufe des Rahmenlehrplans Berlin-Brandenburg passen, die der Klassenstufe entspricht (fachliche und didaktische Prüfung). Inhalte höherer Niveaustufen werden nicht aufgenommen.
