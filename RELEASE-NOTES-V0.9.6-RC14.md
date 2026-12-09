# Nexoria V0.9.6-RC14 – Korrekturen aus dem Audit vom 08.12.2026

**Basis:** RC13 (Bereinigung „nur produktiv“, 808 `published`, 34 `retired`)
**Umfang:** Audit-Punkte 1, 2, 3, 4, 6 und 10. Die übrigen Audit-Punkte sind unten als offen aufgeführt.

## Inhaltskorrekturen (bereits live betroffene Aufgaben)

| Aufgabe | Problem | Korrektur |
|---|---|---|
| `fd66ec31…` (Geschichte & Welt) | Frage nach einem **Jahr**, Antworten sind **Namen** | Frage lautet jetzt „Welcher Herrscher des Mali-Reiches brach 1324 zu einer berühmten Pilgerreise nach Mekka auf?“. Der erfundene Distraktor „Kankan Ture“ (Verwechslungsgefahr mit dem Beinamen „Kankan Musa“) wurde durch den Songhai-Herrscher „Sonni Ali“ ersetzt. `contentVersion` 4 → 5. |
| `4b78dccf…` (Sport & Bewegung) | Lösung „Gleichgewicht“ stand wörtlich in der Frage | Frage lautet jetzt „Welche Fähigkeit wird vor allem trainiert, wenn man mit geschlossenen Augen auf einem Bein steht oder über einen schmalen Balken läuft?“. Distraktor „Kraft“ durch „Beweglichkeit“ ersetzt (gleich lange Antwortoptionen). `contentVersion` 1 → 2. |

Beide Korrekturen sind in `public/content/` und `content/` identisch eingetragen (bei Sport zusätzlich in der Batch-Kopie). Der Review-Eintrag weist die Korrektur als „Vier-Augen-Prüfung ausstehend“ aus; eine menschliche Freigabe wurde nicht vorgetäuscht.

## Code-Korrekturen

- **Wiederholen-Zähler auf der Startseite:** Gezählt werden nur noch falsch beantwortete Aufgaben, die aktuell veröffentlicht sind. Zurückgezogene Aufgaben (`retired`) erhöhen die Zahl nicht mehr. Die Inhalte werden dafür nur geladen, wenn es überhaupt offene Fehler gibt. Ist der Inhalt offline nicht verfügbar, bleibt die bisherige, ungefilterte Zählung als Rückfall bestehen.
- **Wissenswelten ohne Lernspeicher:** Ist IndexedDB nicht verfügbar (privater Modus, deaktivierter Speicher, anderer Tab blockiert), startet die Wissenswelt trotzdem mit allen veröffentlichten Aufgaben in Präferenzreihenfolge. Ein Hinweis erklärt, dass ohne Priorisierung gearbeitet wird und Ergebnisse nicht gespeichert werden. Die gezielte Wiederholung zeigt in diesem Fall eine verständliche Meldung.
- **Schneller Wechsel zwischen Welten:** Ein abgebrochener, älterer Ladevorgang verändert den Zustand nicht mehr. Das Zurücksetzen erfolgt jetzt synchron zu Beginn des neuen Ladevorgangs.
- **Gemeinsames Inhaltsmodul** `src/features/knowledge/knowledgeContent.ts`: Welten-Katalog, Validierung (`isPublishedKnowledgeTask`) und Laden liegen an einer Stelle. Startseite und Wissen-Seite verwenden dieselbe Definition von „veröffentlicht“. Erfolgreich geladene Inhaltsdateien werden für die laufende Sitzung im Speicher gehalten. Dadurch fällt das wiederholte Herunterladen beim Öffnen einer Welt weg (teilweise Entlastung zu Audit-Punkt 11).

## Veröffentlichungs-Workflow

`.github/workflows/deploy-pages.yml` führt vor dem Build jetzt aus: Content-Schema-Validierung, alle Python- und Node-Tests und den Produktions-Gate. Schlägt eine Prüfung fehl, wird nicht veröffentlicht. Die Python-Werkzeuge werden in einer virtuellen Umgebung installiert. Es wird keine zusätzliche, ungepinnte Action verwendet.

## Tests

- Neu: `tests/test_rc14_audit_fixes.py` (9 Tests: beide Inhaltskorrekturen, Gleichstand `content/` ↔ `public/content/` für diese Aufgaben, Speicher-Rückfall, Abbruchschutz, gemeinsamer Katalog, Reihenfolge der Workflow-Prüfungen).
- Neu: Node-Test für die Zählung mit veröffentlichten IDs in `tests/taskSelection.test.mjs`.
- Angepasst: Quelltext-Prüfungen in fünf bestehenden Tests lesen den Welten-Katalog jetzt aus `knowledgeContent.ts`.

## Nachweise (siehe `docs/verification/RC14/`)

- `npm ci`: erfolgreich
- `npm run typecheck` (`tsc --noEmit`): erfolgreich, 0 Fehler. **Erstmals nachgewiesen.**
- `npm run build`: erfolgreich, 808 veröffentlichte Aufgaben im Deployment, Cache `nexoria-shell-0.9.6-rc.14`. **Erstmals nachgewiesen.**
- `npm run validate:content`: erfolgreich
- `npm test`: 128/128 Python-Tests, 29/29 Node-Tests
- `npm run release:gate`: PASS (published=808, retired=34)
- Browser-Prüfung (Chromium, Produktions-Build): Wiederholen-Button zeigt bei einem offenen Fehler an einer veröffentlichten und einer zurückgezogenen Aufgabe „· 1“ und startet mit „Aufgabe 1 von 1“. Ohne IndexedDB startet „Geschichte & Welt“ mit 99 Aufgaben und dem Hinweis. Ein schneller Wechsel Natur → Zurück → Mathematik zeigt die Mathematik-Aufgaben.

Gegenprobe mit demselben Ablauf im RC13-Build: Der Button zeigte „· 2“, und nach dem schnellen Wechsel erschien fälschlich „Noch keine Aufgaben veröffentlicht“. Beide Fehler waren also reproduzierbar und sind in RC14 behoben.

Nicht geprüft: der GitHub-Actions-Lauf selbst (erst nach dem Push sichtbar), echte iOS-/Safari-Geräte.

## Weiterhin offen (aus dem Audit)

- **5** `content/` und `public/content/` laufen außerhalb der zwei korrigierten Aufgaben weiterhin auseinander. `public/content/` ist der maßgebliche Stand. Vor jeder Neuerzeugung aus `content/` muss abgeglichen werden.
- **7** Bei 47 % der Auswahlaufgaben ist die richtige Antwort die längste.
- **8** 72 Kurzantwort-Aufgaben akzeptieren nur eine Schreibweise.
- **9** Sortieraufgaben können in richtiger Reihenfolge starten; 10 Zuordnungsaufgaben mit nur 2 Paaren.
- **11** `no-store` beim Abruf bleibt; nur die Mehrfachabrufe innerhalb einer Sitzung entfallen.
- Niedrige Punkte (Denkwerkstatt-Feedback, Platzhalter „Lernen“, Fehlerseite, Aufgabentitel in der Lernhistorie, Start-Flackern im hellen Design).
