# Release Notes – V0.6.3-alpha

## Änderungen

- `package.json` und `package-lock.json` verwenden einheitlich `0.6.3-alpha`.
- `test_quality_gate.py` ergänzt den Projektpfad `scripts/` kontrolliert zum Python-Importpfad; der Import ist damit unabhängig vom aktuellen Arbeitsverzeichnis.
- GitHub Actions setzt Python explizit auf und führt Content-Validator, Quality Gate, vollständige Python-Tests, `npm test` und den Produktionsbuild aus.
- `npm test` umfasst Validator-/Quality-Gate-Python-Tests sowie Adaptive- und Task-Selection-Tests.
- README und Deployment-Hinweis beschreiben den Alpha-Status, die öffentlich lesbaren Pilotdaten und die noch offenen Freigaben korrekt.

## Freigabestatus

Technischer Release-Kandidat. Redaktionelle Freigabe und iPhone-Regression sind nicht Bestandteil dieses Fixes und bleiben zwingende Voraussetzungen für einen Produktions-Go-live.
