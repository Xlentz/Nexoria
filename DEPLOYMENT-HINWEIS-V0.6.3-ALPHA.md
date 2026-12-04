# Deployment-Hinweis – Nexoria V0.6.3-alpha

## Zweck

Dieses Paket ist ein technischer Alpha-Release-Kandidat. Es ist **keine Produktionsfreigabe**. Die Natur-&-Umwelt-Aufgaben stehen weiterhin auf `draft`; die JSON-Datei ist bei GitHub Pages öffentlich abrufbar.

## Übernahme in GitHub

1. Vorhandenen Repository-Stand sichern.
2. ZIP vollständig entpacken und Projektdateien in das bestehende Repository `Nexoria` übernehmen.
3. Verzeichnisstruktur einschließlich `.github/workflows/` vollständig erhalten.
4. `node_modules/`, `dist/` und `.git/` nicht hochladen.
5. Änderungen auf `main` committen oder den Workflow manuell starten.
6. GitHub Actions muss alle Schritte erfolgreich abschließen: Content-Validierung, Quality Gate, Python-Tests, `npm ci`, `npm test` und `npm run build`.
7. Erst nach erfolgreichem Deployment die Alpha auf dem iPhone testen. Ein grüner CI-Lauf ersetzt den iPhone-Test nicht.

## URLs

- App: `https://xlentz.github.io/Nexoria/`
- Pilot: `https://xlentz.github.io/Nexoria/?pilot=1#wissen`

## Freigabegrenzen

- `draft` ist kein Zugriffsschutz. Alle Dateien unter `public/` werden öffentlich ausgeliefert.
- Die 100 Aufgaben sind nicht als redaktionell freigegebener Produktionsbestand zu behandeln.
- Kein öffentlicher Produktions-Go-live, bevor Quellenprüfung, redaktionelle Freigabe, vollständige technische Tests und iPhone-Regression dokumentiert bestanden sind.
