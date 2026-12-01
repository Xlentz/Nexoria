# Testprotokoll – Nexoria App-Hülle V0.1.0

Stand: 01.12.2026

## Bestanden

- Manifest wurde als JSON geparst.
- Alle mitgelieferten SVG-Dateien sind wohlgeformtes XML.
- App-Icon-Dateien haben die erwarteten Abmessungen 192×192, 512×512 und 512×512 (maskable).
- Vorschau-JavaScript besteht `node --check`.
- Service Worker und Build-Generator bestehen `node --check`.
- React-/TypeScript-Quelldateien bestehen einen strikten Quell-/Typstrukturcheck mit temporären React-/Vite-Deklarations-Shims.
- CSS-Stylesheet wurde mit tinycss2 geparst: 0 Syntaxfehler auf oberster Ebene.
- Profil-Speicherlogik wurde isoliert geprüft: Standardwerte, Speichern/Laden, Prüfung erlaubter Avatar-/Theme-/Textgrößenwerte und Fehler bei blockiertem Storage – 4/4 Tests bestanden.
- Service-Worker-Generator wurde mit simuliertem Vite-Build geprüft. Gehashte JS-/CSS-Dateien werden in die Precache-Liste übernommen; Cache-Namensraum und Versionsbezug stimmen.

## Noch offen

- Ein vollständiger `npm run build` wurde in der Ausführungsumgebung nicht erzeugt: Die Paketabfrage beim npm-Registry-Zugriff lief in einen Timeout; React/Vite-Abhängigkeiten stehen hier nicht lokal bereit.
- Ein vollständiger Browser-/iPhone-Test war in dieser Umgebung blockiert (`ERR_BLOCKED_BY_ADMINISTRATOR`). Daher sind echte Touch-Bedienung, PWA-Installation und Offline-Start auf iOS noch nicht abgenommen.
- Die eigenständige HTML-Vorschau ist syntaktisch geprüft, aber nicht als vollständiger Ersatz für den React-Produktionsbuild freigegeben.

## Freigabestatus

**Entwicklungsstand: App-Hülle V0.1.0 – Quellstand und Vorschau erstellt.**

Noch keine Produktionsfreigabe. Vor dem GitHub-Pages-Release sind `npm install`, `npm run typecheck`, `npm run build` und Tests auf iPhone/iPad/Desktop sowie Online-/Offline-Verhalten durchzuführen.
