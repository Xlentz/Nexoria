# Nexoria V0.9.6-RC19 – Tastaturbedienung, Fokus und Quellenangaben

**Stand:** 09.12.2026  
**Basis:** RC18

## 1. Tastatur und Screenreader: Fokus geht nicht mehr verloren

Ein neuer Tastaturtest hat einen Fehler gezeigt, den die automatische WCAG-Prüfung nicht erkennt. Betroffen waren drei Stellen:

- Öffnen einer Wissenswelt
- „Antwort prüfen“
- „Nächste Aufgabe“

An diesen Stellen verschwand der Button, der gerade den Fokus hatte, und der Fokus fiel an den Seitenanfang. Wer mit Tastatur oder Screenreader (VoiceOver, TalkBack) arbeitet, musste sich danach jedes Mal neu durch die Navigation bewegen. Der Screenreader las außerdem das Ergebnis nicht zuverlässig vor.

**Korrektur**
- Der Fokus springt jetzt an die passende Stelle: auf die neue Aufgabe, auf die Rückmeldung (richtig oder falsch, mit Erklärung) und auf das Ergebnis. Der Screenreader liest dort direkt weiter.
- Das gilt in den Wissenswelten und in der Denkwerkstatt, dort auch für „Bereich öffnen“, „Runde beenden“ und „Zurück zu den Denkbereichen“.
- Neue Funktion `useMoveFocus` in `src/features/shared.tsx`. Beim ersten Laden einer Seite verschiebt sie den Fokus nicht, damit die Navigation nicht gestört wird.
- Mit Maus oder Touch ändert sich am Aussehen nichts. Einen sichtbaren Fokusrahmen gibt es nur bei Tastaturbedienung.

**Weitere Verbesserungen**
- Die sieben Buttons „Aufgaben öffnen“ hießen für Screenreader alle gleich. Sie nennen jetzt die Wissenswelt, zum Beispiel „Aufgaben öffnen: Natur & Umwelt“. Der Zusatz ist nur für Screenreader hörbar und nicht sichtbar.
- Ein sichtbarer Fokusrahmen gilt jetzt auch für Links (z. B. Quellen), Auswahllisten und den Ziehgriff bei Sortieraufgaben, nicht mehr nur für Buttons und Eingabefelder.

**Test:** `docs/verification/RC19/werkzeuge/tastatur-test.cjs`, Ergebnis in `tastatur-und-fokus.txt`. Geprüft wird:
- ob alle Hauptseiten per Tab bedienbar sind und den Fokus sichtbar zeigen;
- fünf Aufgaben, nur mit der Tastatur beantwortet;
- der komplette Ablauf in der Denkwerkstatt.

Kein Fokusverlust, keine Fehler.

## 2. Quellenangaben mit echtem Titel

In 20 Aufgaben stand als Quelle nur „Fachquelle“. Das betraf 18 Aufgaben in Sport & Bewegung und 2 in Wissenschaft & Welt. In der App erschien deshalb „Quelle: Fachquelle · DOSB“. Jetzt steht dort der Titel, zum Beispiel:

- Ethik-Code des Deutschen Olympischen Sportbundes
- Safe Sport Code des DOSB
- FAQs zum Safe Sport Code
- IOC: Prevention of competition manipulation

`contentVersion` und `reviewedAt` sind aktualisiert. Ein neuer Test verhindert solche Platzhalter künftig.

## 3. Quellenlinks: weitere 14 bestätigt

Die 49 Links, die in RC18 nicht automatisch prüfbar waren, habe ich über einen zweiten Abrufweg erneut geprüft.

**Bestätigt (14):**
- alle 11 Links von British Council LearnEnglish;
- TeachingEnglish;
- beide Open-University-Seiten.

Alle 14 sind erreichbar und passen zur Quellenangabe.

**Stand gesamt:** 310 von 345 Links sind bestätigt erreichbar, kein Link ist bekannt tot.

**Weiterhin nicht automatisch prüfbar (35):** Diese Websites sperren automatische Abrufe auf beiden Wegen mit 403, 429 oder 503:
- Metropolitan Museum
- Olympics.com
- UK Parliament
- Cloudflare
- Europarat
- Smithsonian
- BMJ
- College of Policing
- Umweltbundesamt-Atlas
- Nationalpark Wattenmeer
- Lübeck
- ARD alpha

Die Liste steht in `docs/verification/RC19/quellenlinks.txt`.

## 4. Prüfungen (RC19)

Protokolle liegen in `docs/verification/RC19/`.

- **Content-Schema:** 842 Datensätze; Spiegel `content/` = `public/content/`
- **Tests:** Python 154/154, Node 35/35
- **Produktions-Gate:** PASS (published=808, retired=34)
- **Quality Gates:** alle 7 Wissenswelten `PASS_WITH_EDITORIAL_REVIEW`
- **TypeScript-Check und Vite-Build:** bestanden
- **Geräte-Emulation (iPhone, iPad) und Offline-Test:** bestanden
- **axe-core, WCAG 2.2 AA:** 0 Verstöße
- **Tastatur- und Fokustest:** bestanden (neu)

## 5. Weiterhin offen

Diese Punkte lassen sich in der Cloud-Umgebung nicht prüfen:

- Test auf echten Apple-Geräten mit Safari und Installation als App. Eine Checkliste steht in `docs/ARBEITSSTAND.md`.
- Kurzer Test mit VoiceOver auf iPhone oder iPad. Der Tastaturtest deckt die Fokussteuerung ab, aber nicht die echte Sprachausgabe.
- 35 Quellenlinks einmal im Browser öffnen.
- Inhalte für den Tab „Lernen“.
