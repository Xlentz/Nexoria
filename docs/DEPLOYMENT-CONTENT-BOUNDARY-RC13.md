# Nexoria RC13 – Deployment Content Boundary

**Status:** Implemented in the RC13 working copy  
**Scope:** Prevent editorial batch drafts from entering a public static deployment.

## Why this control exists

The supplied GitHub Pages artifact contained eight `batches/` directories with 200 records marked `draft` (100 in `Sport & Bewegung`, 100 in `Technik & Digitales`). Because Vite copies the `public/` directory into `dist/`, these editorial workspaces were publicly addressable even though the app did not precache them.

## Build behavior

The production build now runs these steps in order:

1. `tsc --noEmit`
2. `vite build`
3. `node scripts/sanitize-deployment.mjs`
4. `node scripts/generate-sw.mjs`

The sanitizer operates only on the generated `dist/content` tree. It:

- recursively removes directories named `batches`;
- recursively removes standalone editorial manifest files matching `BATCH-MANIFEST.json`, `BATCH-MANIFESTS.json`, or `BATCH-<suffix>-MANIFEST.json` (case-insensitive);
- verifies that no batch manifest remains in the deployment tree;
- parses every remaining `tasks.json` file;
- fails the build if a remaining task has `status: "draft"`;
- fails on unreadable JSON or a non-array task package.

The source data under `public/content` is not changed by this step. This makes the operation repeatable and avoids deleting editorial source material.

## Regression coverage

`tests/deploymentSanitization.test.mjs` verifies both expected paths:

- batch workspaces are removed and a clean deployment passes;
- a draft outside a batch directory blocks the build.

The test is part of `npm test`.

## Deployment requirement

The GitHub Pages deployment job must install Python validation dependencies, run `npm test`, and publish the generated `dist/` directory only after a successful `npm run build`. It must not publish `public/` directly or reuse an artifact generated before this control was added.

## Important release distinction

This control prevents `draft` batch records from being shipped. It does **not** promote `reviewed` records to `published`, and it does not override `scripts/release_gate.py`. The production release gate remains blocked while active records are not formally `published`. The current GitHub Pages workflow present in this source package is a validation workflow; a separate Pages deployment workflow was not included in the supplied source archive and therefore could not be verified here.


## Deployment-Variante 2 – App-Shell ohne nicht freigegebene Aufgaben

Der Build-Sanitizer arbeitet ausschließlich auf `dist/content` (dem Deployment-Abbild). Er entfernt redaktionelle `batches`-Verzeichnisse, Batch-Manifeste und sämtliche nicht für die Laufzeit benötigten redaktionellen Zusatzdateien (z. B. QA-Berichte, Quellenregister, Claim-Mappings und Arbeitsdokumente). Er schreibt jede `tasks.json` so um, dass ausschließlich Datensätze mit `status: "published"` enthalten bleiben. Erhalten bleiben nur `registry/category-registry.json` und die zwölf Laufzeit-`tasks.json`-Dateien. `reviewed`, `draft`, `retired`, fehlende oder unbekannte Statuswerte werden nicht veröffentlicht. Die Quelldateien unter `public/content` bleiben unverändert. Damit kann die App-Shell auf GitHub Pages bereitgestellt werden, ohne nicht freigegebene Aufgaben als statische JSON-Dateien auszuliefern.

Der GitHub-Pages-Workflow liegt ausschließlich unter `.github/workflows/deploy-pages.yml` und führt Python-Setup, `npm ci`, `npm test` und erst danach den Build aus.
