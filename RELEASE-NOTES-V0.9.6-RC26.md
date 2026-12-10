# Nexoria V0.9.6-RC26 – Startseite, Profil und Update-Suche

**Datum:** 10.12.2026 · Inhalte unverändert gegenüber RC25 (1011 veröffentlichte Aufgaben)

## Startseite neu
- Begrüßung mit Namen und ein Satz, was Nexoria bietet.
- **Weitermachen:** Gibt es falsch beantwortete Aufgaben, führt „Jetzt wiederholen“ direkt dorthin; sonst öffnet „Weitermachen“ den zuletzt bearbeiteten Bereich.
- **Was möchtest du tun?** Drei Karten: Wissen entdecken (7 Wissenswelten, Zahl der Aufgaben), Denken trainieren (5 Denkbereiche), Für die Schule lernen (Fächer, Klassen, Lerneinheiten). Jede Karte zeigt den eigenen Fortschritt.
- **Dein Lernstand:** bearbeitet, richtig, Übungen in „Lernen“, mit Link ins Profil.
- Entfernt: doppelter Profil-Button, große Logo-Karte, Lernhistorie (jetzt nur im Profil).

## Profil neu gegliedert
1. **Über dich:** Avatar, Name.
2. **Mein Lernstand:** Gesamtwert; Wissen, Denken und – neu – Lernen als aufklappbare Gruppen; Lernhistorie.
3. **Einstellungen:** Erscheinungsbild, Textgröße und Schwierigkeit als Umschalter.
4. **App und Updates:** Version und Build, Status der Update-Suche, Knopf „Nach Updates suchen“, Hinweis zur lokalen Speicherung.
5. **Alles zurücksetzen.**

## Update-Suche (nach dem Vorbild der Hydra-App)
- Der Build schreibt `version.json` (Version und Build). Die App vergleicht sie mit dem laufenden Build.
- Automatisch beim Öffnen, beim Zurückkehren in die App, alle 30 Minuten und wenn das Netz zurückkommt. Bei einer neuen Version erscheint oben „Neue Version verfügbar“ mit „Jetzt aktualisieren“ und „Später“.
- „Nach Updates suchen“ im Profil prüft sofort und lädt eine neue Version direkt. Danach meldet die App „Nexoria ist aktualisiert“.
- Offline: klare Meldung; die App läuft aus dem Speicher weiter.
- Technisch: Der Service Worker speichert `version.json` nie und fragt die Startseite beim Server nach (`no-cache`); die Registrierung nutzt `updateViaCache: 'none'`. Ein Schleifenschutz verhindert wiederholtes Neuladen.

## Prüfungen
- Python 185/185, Node 35/35, Typecheck, Inhaltsvalidierung, Spiegel, Produktions-Gate PASS, Quality Gates 10/10.
- Browser (Chromium): Update-Ablauf mit zwei Builds bestanden; Lernen Ende-zu-Ende und alle 203 Übungen lösbar; Geräte- und Offline-Test; PWA-Manifest; Tastatur und Fokus; axe-core 0 Verstöße (hell/dunkel, Desktop/iPhone).
- Protokolle: `docs/verification/RC26/`.

## Offen
- Den Update-Knopf auf dem iPhone ausprobieren, sobald nach RC26 ein weiteres Release erscheint.
