# Nexoria V0.9.6-RC24 – Tab „Lernen“ nach Fächern gegliedert

**Stand:** 09.12.2026  
**Basis:** RC23

## 1. Rückmeldung aus dem iPhone-Test von RC23

1. Die Aufgabe „Jonas erzählt seiner Freundin in der Pause von seinem Wochenende. Welche Zeitform benutzt er dabei meistens?“ ist für Viertklässler zu abstrakt: Das Kind soll vermuten, wie eine fremde Person spricht.
2. Sonst passt die Einheit.
3. Wunsch: Den Tab „Lernen“ nach Fächern gliedern, damit später weitere Deutschthemen (und andere Fächer) übersichtlich bleiben.

## 2. Aufgaben konkreter gefasst

Beide Aufgaben, die nach einem „meistens“-Verhalten fragten, arbeiten jetzt mit einem konkreten Satz. Das Kind bestimmt die Zeitform dieses Satzes.

| Vorher | Jetzt | Lösung |
|---|---|---|
| Jonas erzählt seiner Freundin in der Pause von seinem Wochenende. Welche Zeitform benutzt er dabei meistens? | In der Pause erzählst du: „Am Wochenende habe ich Fußball gespielt.“ In welcher Zeitform steht dein Satz? | Perfekt |
| „Es war einmal ein König, der hatte drei Töchter.“ In welcher Zeitform werden Märchen meistens erzählt? | In welcher Zeitform steht dieser Märchenanfang? „Es war einmal ein König, der hatte drei Töchter.“ | Präteritum |

- Die Erklärungen nennen weiterhin die Regel (mündlich meist Perfekt, Märchen im Präteritum). Sie steht aber erst in der Rückmeldung und ist nicht mehr Voraussetzung zum Lösen.
- Beide Aufgaben wurden beim Schreiben redaktionell geprüft (fachlich, didaktisch, Antwortlogik, Dubletten, technisch); `contentVersion` 3, Prüfvermerk vom 09.12.2026.
- Ein Test stellt sicher, dass keine veröffentlichte Übung mehr nach „Jonas“ fragt.
- Die Regel „Aufgaben konkret stellen“ steht jetzt in `docs/ARBEITSSTAND.md` für alle künftigen Lerneinheiten.

## 3. Gliederung nach Fächern

- **Übersicht „Wähle ein Fach“:** Jede Fachkarte zeigt die Lerneinheiten, deren Anzahl, die Übungen und die Klassenstufen.
- **Fachseite:** Die Lerneinheiten des Fachs, gruppiert nach Klasse. „Zurück zu den Fächern“ führt zur Übersicht.
- **Lerneinheit:** Der Rückweg heißt jetzt „Zurück zu Deutsch“ (bzw. zum jeweiligen Fach).
- **Adressen:** `?fach=deutsch#lernen` öffnet das Fach direkt, `?unit=…#lernen` weiterhin die Einheit. Der Zurück-Button des Browsers funktioniert auf allen Ebenen.
- **Fokus:** Nach jedem Wechsel steht der Tastatur- und Screenreader-Fokus auf der Überschrift der neuen Seite bzw. beim Zurückgehen auf dem zuletzt gewählten Button.
- Ein neues Fach erscheint automatisch, sobald eine Einheit dafür angelegt ist. Der Lernstand bleibt unverändert erhalten.

## 4. Prüfungen

| Prüfung | Ergebnis |
|---|---|
| Python-Tests | 170/170 bestanden (3 neue für RC24) |
| Node-Tests | 35/35 bestanden |
| Content-Schema, Spiegel, Produktions-Gate | bestanden, PASS (881 veröffentlicht, 39 ausgemustert) |
| Quality-Gates Wissenswelten und Lerneinheit | 8/8 ohne Blocker |
| TypeScript, Build | bestanden |
| Tab „Lernen“ Ende-zu-Ende | 140 Einzelprüfungen bestanden, inkl. Fächer, Fachseite, Rückwege und Fokus; alle 73 Übungen lösbar, jede Runde mischt alle Zeitformen |
| Geräte-Emulation, Offline, PWA-Manifest | bestanden |
| Barrierefreiheit (axe, WCAG 2.2 AA) | 0 Verstöße, auch auf der neuen Fachseite |
| Tastatur und Fokus | bestanden, kein Fokusverlust |

Protokolle: `docs/verification/RC24/`.
