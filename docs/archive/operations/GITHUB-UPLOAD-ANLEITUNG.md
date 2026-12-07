# GitHub-Upload – Nexoria V0.9.6-RC11

1. ZIP lokal entpacken.
2. Den Inhalt des entpackten Projektordners auswählen: `src`, `public`, `scripts`, `schemas`, `tests`, `.github` sowie `package.json`, `package-lock.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `README.md` und die übrigen Projektdateien.
3. Diese Inhalte direkt in den Root des bestehenden Nexoria-Repositories hochladen. Nicht den gesamten übergeordneten ZIP-Ordner als Unterordner in das Repository legen.
4. Änderungen committen und nach `main` übertragen.
5. In GitHub unter **Actions** den Workflow „Nexoria – technische Validierung (ohne Deployment)“ öffnen. Er muss erfolgreich durchlaufen.

## Vor dem Upload

- Vorhandenen Repository-Stand sichern oder einen eigenen Branch verwenden.
- `node_modules/` und `dist/` nicht hochladen; sie werden lokal bzw. in CI erzeugt.
- Bestehende Git-Historie nicht durch einen neuen `.git`-Ordner ersetzen. Dieses Paket enthält keinen Repository-Verlauf.

## Nach dem Upload

Die CI installiert die Abhängigkeiten frisch, validiert die Inhalte, führt Tests aus und versucht den Produktionsbuild. Der Workflow deployt nicht automatisch auf GitHub Pages. RC11 darf erst nach erfolgreichem Build sowie Browser-, iPhone- und Offline-Abnahme als Produktionsversion veröffentlicht werden.
