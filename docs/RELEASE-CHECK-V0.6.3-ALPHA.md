# Technischer Release-Check – V0.6.3-alpha

Datum: 04.12.2026

## Durchgeführte Änderungen

- `package.json` und `package-lock.json`: Version einheitlich `0.6.3-alpha`.
- `tests/test_quality_gate.py`: robuster Import aus `scripts/quality_gate.py` unabhängig vom aktuellen Arbeitsverzeichnis.
- GitHub Actions: Python-Setup, Content-Validator, Quality Gate, Python-Tests, npm-Tests und Produktionsbuild in einer verpflichtenden Pipeline.
- Node-Testskript: Adaptive-Engine- und Task-Selection-Tests gemeinsam.
- README und Deployment-Anleitung: tatsächlichen Alpha-Status, öffentliche Pilotdateien und offene Freigaben dokumentiert.

## Prüfergebnisse in dieser Umgebung

| Prüfung | Ergebnis | Details |
|---|---|---|
| Content-Validator | PASS | 100 Datensätze, keine strukturellen Fehler |
| Quality Gate | PASS_WITH_EDITORIAL_REVIEW | 0 Blocker, 13 Hinweise; kein Ersatz für Quellen- und Didaktikprüfung |
| Python-Tests | PASS | 12/12 |
| Adaptive-/Task-Selection-Tests | PASS | 27/27 |
| `npm ci` | NICHT ABGESCHLOSSEN | Installationslauf überschritt das verfügbare Zeitlimit; `node_modules` blieb unvollständig |
| TypeScript-/Vite-Produktionsbuild | FAIL / NICHT VERIFIZIERBAR | TypeScript meldet fehlende Typdefinitionen (`react`, `react-dom`, `babel__core`, `prop-types`, `estree` u. a.), Folge der unvollständigen Installation; kein Build-Artefakt freigegeben |

## Release-Entscheidung

**Nicht freigegeben.** Die Fixes sind vorbereitet und die Python- sowie Node-Tests bestehen. Ein vollständiger reproduzierbarer `npm ci`-Lauf und ein erfolgreicher `npm run build` müssen in GitHub Actions nach dem Commit nachgewiesen werden.

Unabhängig davon bleiben die redaktionelle Einzelprüfung der 100 Aufgaben und der vollständige iPhone-Regressionstest offen. Die Aufgaben sind weiterhin `draft`; eine öffentliche GitHub-Pages-Veröffentlichung würde die JSON-Daten öffentlich lesbar machen.
