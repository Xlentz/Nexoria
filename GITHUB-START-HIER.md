# GitHub – Nexoria RC24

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
4. Python-Prüfwerkzeuge aus `requirements-content.txt` in einer virtuellen Umgebung installieren
5. `npm run validate:content` (Schema-Validierung aller 13 Inhaltsdateien: 7 Wissenswelten, 5 Denkbereiche, 1 Lerneinheit) und `npm run check:content-mirror` (`content/` = `public/content/`)
6. `npm test` (Python- und Node-Regressionstests)
7. `npm run release:gate` (Produktions-Gate: nur `published` und `retired` zulässig; jede veröffentlichte Aufgabe braucht einen vollständigen Prüfvermerk)
8. `npm run build` ausführen (TypeScript, Vite, Deployment-Sanitizer, Inhaltskatalog und Service-Worker-Generierung)
9. Das erzeugte Verzeichnis `dist/` auf GitHub Pages veröffentlichen

Schlägt einer der Schritte 5–8 fehl, wird nichts veröffentlicht. Die bisher live geschaltete Version bleibt dann unverändert.

## Inhalte

- Der Runtime-Bestand enthält 881 Aufgaben mit Status `published` (davon 73 im Tab „Lernen“), alle redaktionell durch Claude geprüft (`docs/REDAKTIONSPROZESS.md`).
- 34 Datensätze mit Status `retired` werden nicht ausgeliefert.
- Nicht veröffentlichte Aufgaben und redaktionelle Batch-Arbeitsordner werden beim Build aus der Deployment-Kopie entfernt.
- `public/content/` ist der maßgebliche Inhaltsstand; `content/` ist ein exakter Spiegel davon (Prüfung im Workflow).

## Aufräumstatus

Die zehn synthetischen Testaufgaben, das Testcontent-Merge-Skript und der URL-basierte Testmodus wurden entfernt. Die allgemeinen Regressionstests und Content-Qualitätsprüfungen bleiben als Entwicklungswerkzeuge erhalten.
