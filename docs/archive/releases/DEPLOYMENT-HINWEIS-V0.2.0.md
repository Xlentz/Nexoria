# Deployment-Hinweis V0.2.0

1. Vor dem Upload eine Sicherung des aktuellen Repository-Stands erstellen.
2. ZIP vollständig entpacken.
3. Den Inhalt des entpackten Projektordners in das Repository `Nexoria`, Branch `main`, übernehmen. Nicht nur die ZIP-Datei hochladen.
4. Bestehende Projektdateien durch die Version aus diesem Paket ersetzen; neue Ordner wie `schemas/`, `tests/`, `examples/` und `public/content/registry/` hinzufügen.
5. `.github/workflows/deploy-pages.yml` muss im Pfad `.github/workflows/deploy-pages.yml` erhalten bleiben.
6. `node_modules/`, `dist/` und `.git/` sind nicht Teil dieses Pakets und dürfen nicht hochgeladen werden.
7. Nach dem Commit GitHub Actions abwarten. Erst bei erfolgreichem Build/Deployment auf dem iPhone testen.
8. Normaler Einstieg: `https://xlentz.github.io/Nexoria/#wissen`
9. Pilotvorschau: `https://xlentz.github.io/Nexoria/?pilot=1#wissen`

Wichtig: Die Pilotdaten sind Entwürfe. Der Pilotmodus ist sichtbar gekennzeichnet, aber die JSON-Datei liegt öffentlich auf GitHub Pages. Vor einem öffentlichen Deployment ist zu entscheiden, ob die Vorschau bereits öffentlich erreichbar sein soll.
