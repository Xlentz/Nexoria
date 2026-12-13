# Nexoria V0.9.6-RC31 – Auf den Home-Bildschirm

**Datum:** 13.12.2026 · Wunsch des Projektinhabers: ergänzend zum Teilen eine Kurzanleitung zur „Installation“ auf dem Home-Bildschirm

## Was sich ändert
- **Profil → „Auf den Home-Bildschirm“** (unter „Nexoria teilen“): Kurzanleitung passend zum Gerät.
  - iPhone/iPad: Safari → Teilen-Symbol (ggf. erst „…“) → „Zum Home-Bildschirm“ → „Hinzufügen“.
  - Android: Chrome → Menü (drei Punkte) → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.
  - Computer: Chrome oder Edge → Symbol „Installieren“ in der Adressleiste.
  - Die Anleitungen für die anderen Geräte sind aufklappbar, damit man sie z. B. für Familie oder Freunde nachlesen kann.
  - Bietet der Browser die Installation selbst an (Chrome, Edge), gibt es zusätzlich den Knopf „Jetzt installieren“.
  - Hinweis: Auf iPhone/iPad hat die App vom Home-Bildschirm einen eigenen Speicher; der Lernstand aus Safari wird nicht übernommen.
- **Startseite:** aufklappbarer Hinweis „Als App auf den Home-Bildschirm“ unter „Nexoria teilen“.
- Läuft Nexoria bereits vom Home-Bildschirm, entfällt der Hinweis auf der Startseite; das Profil meldet „Du nutzt Nexoria bereits als App vom Home-Bildschirm.“

## Versionsnummer
RC30 (Gedicht) wurde zurückgezogen und aus der Historie entfernt. Diese Version heißt deshalb RC31; die Nummer RC30 wird nicht wieder vergeben, damit Geräte, die RC30 kurz geladen hatten, sauber aktualisieren.

## Prüfungen
Python 201/201, Node 35/35, Typecheck, Inhaltsvalidierung, Spiegel, Produktions-Gate PASS, Quality Gates 10/10 (Inhalte unverändert). Browser (Chromium): Home-Bildschirm-Anleitung für iPhone, Android mit simuliertem Installationsangebot, Computer und bereits installierte App; Teilen; Denkraum; Lernen Ende-zu-Ende, alle 203 Übungen lösbar; Geräte und offline; PWA; Tastatur; axe 0 Verstöße. Protokolle: `docs/verification/RC31/`.

## Hinweis
Das echte Teilen-Menü von iOS und das Installationsfenster von Chrome lassen sich hier nur nachbilden; bitte die Schritte einmal auf dem iPhone nachvollziehen.
