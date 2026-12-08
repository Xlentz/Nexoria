# Nexoria RC13 – Repository- und Inhaltsstand

Dieses Dokument beschreibt den aktuellen Stand des Repositorys `Xlentz/Nexoria`. Es ist keine Anleitung für einen temporären Testbetrieb.

## Aktueller Inhalt

- React-/TypeScript-/Vite-App unter `src/`
- redaktionelle Quelldaten unter `content/`
- veröffentlichungsnahe Runtime-Daten unter `public/content/`
- GitHub-Pages-Workflow unter `.github/workflows/deploy-pages.yml`
- Deployment-Sanitizer unter `scripts/sanitize-deployment.mjs`
- allgemeine Regressionstests und Content-Qualitätsprüfungen unter `tests/` und `scripts/`

## Veröffentlichungslogik

Der Build veröffentlicht ausschließlich Datensätze mit `status: "published"`. Entwürfe, `reviewed`-Quelldaten, `retired`-Datensätze sowie redaktionelle Batch-Verzeichnisse werden aus der Deployment-Kopie entfernt. Die Quelldaten im Repository werden dabei nicht verändert.

Der Runtime-Bestand enthält 808 veröffentlichte Aufgaben. Weitere 34 Datensätze sind ausgemustert und bleiben inaktiv.

## Entfernte temporäre Testfunktionen

Die isolierten zehn `[TEST]`-Aufgaben, `test-content/`, `scripts/merge-test-content.mjs`, `tests/testContentMode.test.mjs` und die URL-Abfrage `?nexoriaTest=1` wurden entfernt. Der Sanitizer akzeptiert ausschließlich `published`-Datensätze.

Die regulären automatisierten Regressionstests bleiben erhalten. Sie dienen der Wartbarkeit des Projekts und werden nicht als Lerninhalte in die App ausgeliefert.
