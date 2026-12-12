# Nexoria V0.9.6-RC29 – Nexoria teilen

**Datum:** 12.12.2026 · Wunsch des Projektinhabers: den Link zur App aus der App heraus teilen

## Was sich ändert
- **Profil → „Nexoria teilen“:** zeigt den Link zur App. „Link teilen“ öffnet das Teilen-Menü des Geräts (z. B. Nachrichten, WhatsApp, Mail, AirDrop). „Link kopieren“ legt den Link in die Zwischenablage. Geräte ohne Teilen-Menü (viele Desktop-Browser) zeigen nur „Link kopieren“.
- **Startseite:** Knopf „Nexoria teilen“ unter den Hinweisen.
- Geteilt wird immer die Startadresse der App (`https://xlentz.github.io/Nexoria/`), nie eine Unterseite oder Daten aus dem Lernstand. Der Begleittext lautet: „Nexoria – Wissen entdecken, Denken trainieren und für die Schule lernen. Kostenlos und ohne Anmeldung.“
- Abbrechen im Teilen-Menü erzeugt keine Fehlermeldung.

## Prüfungen
Python 197/197, Node 35/35, Typecheck, Inhaltsvalidierung, Spiegel, Produktions-Gate PASS, Quality Gates 10/10. Browser (Chromium): Teilen mit simuliertem Teilen-Menü (iPhone-Größe) und Kopieren in die Zwischenablage (Desktop); Denkraum Weitermachen und Antwortfeld; Lernen Ende-zu-Ende, alle 203 Übungen lösbar; Geräte und offline; PWA; Tastatur; axe 0 Verstöße. Protokolle: `docs/verification/RC29/`.

## Hinweis
Das echte Teilen-Menü von iOS lässt sich hier nicht automatisch testen; bitte einmal auf dem iPhone ausprobieren.
