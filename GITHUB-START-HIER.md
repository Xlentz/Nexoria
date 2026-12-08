# GitHub – Nexoria RC13

## Repository und Deployment

- Repository: `Xlentz/Nexoria`
- Produktionsbranch: `main`
- Aktiver Workflow: `.github/workflows/deploy-pages.yml`
- Hosting: GitHub Pages

Ein Push auf `main` startet den Pages-Workflow automatisch. Ein manueller Start verwendet denselben Produktionsbuild; es gibt keine zusätzlichen Testmodus-Eingaben.

## Deployment-Ablauf

1. Repository auschecken
2. Node.js 22 einrichten
3. `npm ci` ausführen
4. `npm run build` ausführen (TypeScript, Vite, Deployment-Sanitizer und Service-Worker-Generierung)
5. Das erzeugte Verzeichnis `dist/` auf GitHub Pages veröffentlichen

## Inhalte

- Der Runtime-Bestand enthält 808 Aufgaben mit Status `published`.
- 34 Datensätze mit Status `retired` werden nicht ausgeliefert.
- Nicht veröffentlichte Aufgaben und redaktionelle Batch-Arbeitsordner werden beim Build aus der Deployment-Kopie entfernt.
- Die ursprünglichen Quelldaten und redaktionellen Statuswerte bleiben im Repository erhalten.

## Aufräumstatus

Die zehn synthetischen Testaufgaben, das Testcontent-Merge-Skript und der URL-basierte Testmodus wurden entfernt. Die allgemeinen Regressionstests und Content-Qualitätsprüfungen bleiben als Entwicklungswerkzeuge erhalten.
