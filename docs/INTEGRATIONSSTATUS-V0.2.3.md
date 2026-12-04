# Integrationsstatus V0.2.3

## Änderungen

- Aufgabenreihenfolge wird beim Laden pro Sitzung zufällig gemischt.
- Single-Choice-Optionen werden pro Aufgabe einmalig gemischt; Labels A–D folgen der sichtbaren Position.
- Zuordnungsoptionen werden gemischt.
- Sortieraufgaben starten mit gemischter Ausgangsreihenfolge.
- Sortieraufgaben unterstützen Ziehen per Touch/Maus über den Griff; Pfeiltasten bleiben als alternative Bedienung erhalten.
- Interne IDs und Lösungsschlüssel bleiben unverändert.
- Version auf 0.2.3 angehoben; der Service-Worker-Cache erhält dadurch eine neue Versionskennung beim Build.

## Prüfungen

- Content-Schema: 20/20 bestanden.
- Validator-Tests: 8/8 bestanden.
- Vollständiger TypeScript-/Vite-Build: in der aktuellen Arbeitsumgebung nicht nachweisbar, da die installierten TypeScript-Typdefinitionen unvollständig sind (fehlende Typbibliotheken wie `react` und `prop-types`). Vor Deployment muss GitHub Actions den vollständigen Build erfolgreich abschließen.
- Drag-and-drop auf echtem iPhone: nach Deployment noch manuell zu testen.

## Release-Status

Arbeitsversion, noch nicht veröffentlicht. Aufgaben bleiben im Status `draft`.
