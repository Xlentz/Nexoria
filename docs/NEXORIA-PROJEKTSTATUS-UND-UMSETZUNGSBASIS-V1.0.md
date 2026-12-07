# NEXORIA – Projektstatus und verbindliche Umsetzungsbasis

**Dokumenttyp:** Projekt- und Entwicklungsdokumentation  
**Dokumentversion:** 1.0  
**Stand:** 01.12.2026  
**Projekt:** Nexoria  
**Aktueller App-Stand:** App-Hülle V0.1.0  
**Status:** Arbeitsgrundlage für alle weiteren Entwicklungsarbeiten  
**Hosting:** GitHub Pages  
**Öffentliche Projektadresse:** https://xlentz.github.io/Nexoria/

---

## 0. Zweck und Verbindlichkeit dieses Dokuments

Diese Dokumentation hält den aktuell vereinbarten Produktumfang, die technischen und gestalterischen Entscheidungen, den tatsächlich erreichten Entwicklungsstand sowie die noch offenen Arbeiten fest.

Sie soll insbesondere verhindern, dass bei späteren Änderungen:

- bereits getroffene Produktentscheidungen unbemerkt verändert werden,
- alte Fehler oder unzureichend geprüfte Inhalte in die neue App übernommen werden,
- Funktionen als fertig gelten, obwohl sie nur als Platzhalter existieren,
- technische Anforderungen wie lokale Speicherung, stabile IDs oder Offline-Funktion vergessen werden,
- die Navigations- und Inhaltsstruktur ohne Abstimmung auseinanderläuft,
- Fortschritt, Empfehlungen oder Lernleistungen angezeigt werden, die tatsächlich noch nicht existieren.

### 0.1 Statuskennzeichnung

| Kennzeichnung | Bedeutung |
|---|---|
| **FREIGEGEBEN** | Produktentscheidung wurde festgelegt. |
| **UMGESETZT** | Im aktuellen App-Quellstand vorhanden. |
| **TEILWEISE** | Ein Teil ist umgesetzt; die vollständige Anforderung fehlt noch. |
| **GEPLANT** | Gehört zum vereinbarten Zielbild, ist aber noch nicht umgesetzt. |
| **VERTAGT** | Bewusst nicht Bestandteil der aktuellen Ausbaustufe. |
| **OFFEN / ABGLEICH** | Es gibt eine Abweichung zwischen Dokumenten oder Entscheidungen, die vor dem betroffenen Ausbau formal harmonisiert werden muss. |

### 0.2 Rangfolge bei widersprüchlichen Festlegungen

Die freigegebene **NEXORIA MASTER-REVISION V1.0** ist die formale Produkt- und Entwicklungsgrundlage. Im späteren Projektverlauf wurden einzelne Punkte konkreter gefasst oder verändert. Diese späteren, ausdrücklich bestätigten Entscheidungen gelten für die aktuelle App-Hülle als operative Arbeitsgrundlage.

Abweichungen werden in Abschnitt 23 offen dokumentiert. Sie dürfen nicht stillschweigend übergangen werden. Vor dem Ausbau der betroffenen Funktionsbereiche ist die Master-Revision in einer Folgerevision zu harmonisieren.

---

# 1. Produktdefinition und Zielbild

## 1.1 Was Nexoria ist

**FREIGEGEBEN**

Nexoria ist eine modulare, spielerische Wissens-, Lern- und Denkplattform. Sie verbindet:

- Allgemeinwissen und Wissensquizze,
- logische Herausforderungen und Denkaufgaben,
- schulische Lernhilfe,
- systematisches Üben und Wiederholen,
- regelmäßig aktualisierte Bildungs- und Entdeckungsthemen.

Nexoria soll Nutzer dabei unterstützen, neues Wissen zu erwerben, vorhandenes Wissen zu festigen, logisches und analytisches Denken zu trainieren, Zusammenhänge zu verstehen und schulische Kompetenzen zu verbessern.

Die Plattform ist **nicht ausschließlich für Kinder** gedacht. Sie soll von Menschen verschiedener Altersgruppen genutzt werden können. Die Schwierigkeit richtet sich nicht allein nach dem Alter, sondern zunehmend nach Kompetenz und tatsächlichem Lernstand.

## 1.2 Pädagogische Leitlinie

**FREIGEGEBEN**

Der tatsächliche Lernfortschritt steht über Punkten, Levels und Streaks. Gamification unterstützt das Lernen, ersetzt es aber nicht.

Daraus folgen verbindliche Leitlinien:

1. Fachliche Richtigkeit geht vor Spielmechanik.
2. Aufgaben müssen eindeutig lösbar und fair prüfbar sein.
3. Nach jeder beantworteten Wissens- oder Denkaufgabe folgt eine verständliche Erklärung.
4. Hinweise und Hilfestellungen dürfen sinnvoll in die Lernbewertung eingehen.
5. Zeitdruck ist kein verpflichtendes Grundprinzip.
6. XP und andere Belohnungen dürfen nicht durch wiederholtes Ausführen derselben Leistung unbegrenzt erzeugt werden.
7. Inhalte und Aufgaben müssen zum Kompetenzstand passen.
8. Lernen soll verständlich, motivierend und ohne künstlichen Leistungsdruck möglich sein.

## 1.3 Produktgrundsätze

**FREIGEGEBEN**

- inhaltliche und fachliche Richtigkeit,
- alters- und niveaugerechte Vermittlung,
- verständliche, intuitive Interaktion,
- unterschiedliche Lern- und Spielformen,
- individuelle Anpassung an den Lernstand,
- Erweiterbarkeit ohne grundlegende Programmänderungen,
- Offline-Nutzbarkeit,
- Datenschutz und Datensparsamkeit,
- regelmäßige inhaltliche Aktualisierung,
- einheitliches Design und Bedienverhalten.

---

# 2. Verbindliche Hauptnavigation und Seitenstruktur

## 2.1 Aktuell freigegebene Navigation

**FREIGEGEBEN / UMGESETZT**

Die aktuelle App besitzt genau fünf Hauptbereiche:

1. **Start** – persönliches Dashboard und zentraler Einstieg.
2. **Wissen** – Wissenswelten und Faktenwissen.
3. **Denken** – Logik, Muster, Strategie und Rätsel.
4. **Lernen** – systematisches und insbesondere schulisches Lernen.
5. **Profil** – eine persönliche Profileinheit und lokale Einstellungen.

Die Navigation ist auf Mobilgeräten eine feste Leiste am unteren Rand. Auf größeren Bildschirmen wird sie als linke Seitenleiste dargestellt.

Die Bereiche werden modular umgesetzt. Inhalte eines Bereichs sollen ergänzt werden können, ohne die gesamte App-Oberfläche neu zu programmieren.

## 2.2 Start – Dashboard

**FREIGEGEBEN / TEILWEISE UMGESETZT**

Start ist keine eigene Wissenskategorie und kein statischer Inhaltsbereich, sondern die persönliche Übersichts- und Einstiegsseite.

Langfristig vorgesehene Inhalte:

- persönliche Begrüßung,
- aktueller Lernfortschritt,
- sinnvoller Einstieg zum Weiterlernen,
- empfohlene Tages-Challenge, sofern vorhanden und sinnvoll,
- fällige Wiederholungsaufgaben,
- zuletzt bearbeitete Lerninhalte,
- neue Themen und Herausforderungen,
- direkte Einstiege in Wissen, Denken und Lernen.

Die Startseite soll sich mit dem individuellen Lernprofil verändern.

**Bereits umgesetzt:** Begrüßung, großes Nexoria-Logo, Profil-Einstieg, Dashboard-Platzhalter für Weiterlernen und Fortschritt sowie Verknüpfungen zu Wissen, Denken und Lernen.

**Noch nicht umgesetzt:** echte Empfehlungen, Tages-Challenge, Lernfortschritt, Wiederholungen und zuletzt bearbeitete Inhalte. Bis diese Funktionen existieren, müssen die Bereiche als leer oder noch nicht verfügbar gekennzeichnet bleiben. Es dürfen keine Kennzahlen oder Empfehlungen erfunden werden.

## 2.3 Wissen – Wissenswelten

**FREIGEGEBEN / STRUKTUR GEPLANT**

Wissen ist die dauerhafte Sammlung von Allgemeinwissen und thematischem Faktenwissen. Nutzer sollen Inhalte frei entdecken und spielerisch üben können.

Eine Wissenskategorie soll grundsätzlich Folgendes enthalten können:

- Name, Beschreibung und Symbol,
- optionale Unterthemen,
- Aufgaben und unterschiedliche Aufgabentypen,
- Erklärungen zu den Antworten,
- Kompetenz- und Fortschrittsanzeige,
- offene Entdeckungsmöglichkeit ohne starre Lernreihenfolge.

Die Kategorien werden datengetrieben verwaltet. Die Benutzeroberfläche darf nicht für jede neue Kategorie individuell umgebaut werden müssen.

## 2.4 Denken – Denkbereiche und Rätselwelten

**FREIGEGEBEN / STRUKTUR GEPLANT**

Denken ist ein eigenständiger, dauerhaft verfügbarer Bereich für kognitive Fähigkeiten. Reine Faktenfragen gehören in Wissen. Systematische Lernsequenzen gehören in Lernen.

Vorgesehene Einstiege:

- Weiterdenken,
- Eine Aufgabe lösen,
- Denkbereiche,
- Rätselwelten,
- Alle Aufgaben.

Die Einteilung in Denkbereiche und die Spielmodi werden in Abschnitt 5 konkretisiert.

## 2.5 Lernen – Lernakademie

**FREIGEGEBEN / STRUKTUR GEPLANT**

Lernen ist der systematische Lernbereich, zunächst mit einem Schwerpunkt auf schulischen Themen. Er soll langfristig über Bundesland, Klassenstufe, Schulfach, Thema und Kompetenzstand personalisiert werden können.

Erster regionaler Schwerpunkt ist **Brandenburg**. Weitere Bundesländer sollen später ergänzt werden können.

Der Aufbau eines Lernmoduls ist in Abschnitt 6 festgehalten.

## 2.6 Profil

**FREIGEGEBEN / TEILWEISE UMGESETZT**

Es gibt genau **ein persönliches Profil pro App-Installation**. Keine Familienprofile, keine Mehrprofilverwaltung und keine Nutzerkonten in der ersten Ausbaustufe.

Das Profil enthält persönliche Angaben und Einstellungen. Lernfortschritt und Einstellungen bleiben lokal auf dem jeweiligen Gerät.

## 2.7 Aktuelles und Entdecken

**OFFEN / ABGLEICH**

Die Master-Revision V1.0 beschreibt „Aktuelles & Entdecken“ noch als eigenen fünften Hauptbereich. Die spätere, für die App-Hülle bestätigte Navigation verwendet stattdessen „Profil“ als fünften Hauptbereich.

In der aktuellen Hülle existiert deshalb kein separater Navigationspunkt „Aktuelles“. Die spätere redaktionelle und funktionale Einordnung aktueller Themen muss noch festgelegt werden – beispielsweise als eigener Bereich innerhalb von Wissen oder als Entdeckungsmodul auf Start. Eine eigenständige sechste Navigation wird nicht ohne ausdrückliche Entscheidung ergänzt.

---

# 3. Wissenswelten – aktuelle Taxonomie

## 3.1 Sieben freigegebene Startkategorien

**FREIGEGEBEN – spätere Festlegung gegenüber den acht Alt-Kategorien**

Die neue Wissensstruktur beginnt mit sieben dynamischen Kategorien:

| ID (technisch stabil zu definieren) | Neue Kategorie | Herkunft / Zuordnung |
|---|---|---|
| natur-umwelt | **Natur & Umwelt** | Weiterentwicklung von Bio-Dschungel |
| zahlen-mathematik | **Zahlen & Mathematik** | Weiterentwicklung von Zahlen-Zauber |
| geschichte-welt | **Geschichte & Welt** | Zeitreise, ergänzt um Geografie und Kulturen |
| wissenschaft-weltall | **Wissenschaft & Weltall** | Teile aus Kosmos & Technik |
| technik-digitales | **Technik & Digitales** | Teile aus Kosmos & Technik sowie Medien-Macher |
| sport-bewegung | **Sport & Bewegung** | Weiterentwicklung von Sport & Spiel |
| sprache-kommunikation | **Sprache & Kommunikation** | English Explorer; später erweiterbar um weitere Sprachen |

Sieben ist die Startgröße, **keine feste Obergrenze**. Weitere Themenbereiche können ergänzt werden, sobald ein ausreichender Umfang und eine klare fachliche Abgrenzung vorhanden sind.

## 3.2 Datengetriebene Kategorien

**FREIGEGEBEN / NOCH NICHT UMGESETZT**

Jede Kategorie erhält mindestens:

- eine dauerhaft stabile ID,
- Name,
- Beschreibung,
- Icon/Symbol,
- Sortierreihenfolge,
- optional Unterkategorien bzw. Themen.

Umbenennen oder Umsortieren darf keine Lernstände ungültig machen. Die Benutzeroberfläche liest Kategorien aus Metadaten und darf keine feste Zahl von Kategorien voraussetzen.

Bei deutlich wachsender Anzahl können Gruppierungen oder Filter ergänzt werden. Mögliche spätere Themen wie Kunst & Kultur, Gesellschaft oder Alltagsfinanzen sind Ideen, keine bereits freigegebenen Startkategorien.

## 3.3 Abgrenzung zu Denken und Lernen

**FREIGEGEBEN**

- „Rätsel-Reich“ wird nicht als eigene Wissenskategorie fortgeführt.
- Reine Logik-, Muster- und Kombinationsaufgaben gehören in **Denken**.
- Faktenfragen, auch wenn sie als Quiz formuliert sind, gehören in die passende Wissenskategorie.
- Systematische, aufeinander aufbauende Lerninhalte gehören in **Lernen**.
- Ein Fakt darf als Kontext einer Denkaufgabe vorkommen; die Aufgabe muss aber tatsächlich Denkfähigkeit und nicht bloß Faktenwissen prüfen.

## 3.4 Übernahme des Altbestands

**GEPLANT – NICHT AUTOMATISCH ÜBERNEHMEN**

Die acht bisherigen JSON-Dateien sind Rohmaterial und Referenz, kein freigegebener neuer Inhaltsbestand. Vor der Übernahme sind Fragen zuzuordnen, zu prüfen, gegebenenfalls umzuschreiben und mit stabilen IDs zu versehen.

Die bisherige Anzahl von 1.191 Fragen ist ein Audit-Bestand und kein freigegebener Umfang der neuen App.

---

# 4. Aufgabenmodell für Wissen

## 4.1 Aufgabentypen

**FREIGEGEBEN – modularer Aufgabenmix**

Die Wissensaufgabe soll unterschiedliche Antwortformate unterstützen. Der Typ richtet sich nach dem Lernziel und dem Inhalt, nicht nach zufälliger Abwechslung.

Als Startformate vorgesehen:

- Auswahl-/Multiple-Choice-Aufgabe,
- Texteingabe,
- Zuordnung/Matching,
- Sortieren/Reihenfolge,
- interaktive Muster- oder Bildaufgabe.

Weitere Formate werden erst dann eingeführt, wenn konkrete Inhalte davon profitieren.

## 4.2 Rückmeldung und Erklärung

**FREIGEGEBEN**

Nach jeder Antwort muss eine verständliche Erklärung folgen – auch nach einer richtigen Antwort. Eine zusätzliche Vertiefung kann angeboten werden, wenn sie einen echten Mehrwert liefert.

Nicht jede Aufgabe muss mehrstufig sein. Mehrere Schritte, Hinweise oder Zusatzinformationen werden nur verwendet, wenn dies didaktisch sinnvoll ist.

## 4.3 Schwierigkeitsgrad

**FREIGEGEBEN**

Schwierigkeit wird primär über Kompetenz und fachlichen Anspruch gesteuert, nicht allein über das Alter. Nutzer sollen nicht durch starre Altersgruppen unnötig eingeschränkt werden.

Die drei bisherigen Altersstufen können als grobe Orientierung erhalten bleiben, dürfen aber nicht das alleinige Steuerungskriterium sein:

- Junior: 8–10 Jahre,
- Senior: 11–14 Jahre,
- Experte: ab 15 Jahren.

Fachbezogene Einstufungen und der individuelle Kompetenzstand sind zusätzlich zu berücksichtigen.

---

# 5. Denken – Struktur, Spielmodi und Aufgabenmodell

## 5.1 Fünf Denkbereiche

**FREIGEGEBEN**

1. **Logik & Schlussfolgern**
2. **Muster & Reihen**
3. **Räumliches Denken**
4. **Strategie & Planung**
5. **Knobelaufgaben**

Die Denkbereiche bilden die fachliche Taxonomie. Spielmodi sind alternative Einstiege in dieselben Aufgabenbestände und keine getrennten, unverbundenen Inhaltssysteme.

## 5.2 Vorgesehene Spielmodi

**FREIGEGEBEN ALS ZIELSTRUKTUR**

- **Kurzaufgabe** – eine einzelne Aufgabe für eine kurze Einheit.
- **Rätselkette** – mehrere logisch verbundene Aufgaben.
- **Escape-Raum** – eine thematisch zusammenhängende Folge von Rätseln.
- **Freies Knobeln** – freie Auswahl und Bearbeitung einzelner Aufgaben.
- **Daily Challenge** – optionaler späterer Modus; keine verpflichtenden Streaks und kein Druck, jeden Tag teilzunehmen.

Vorgesehene Einstiege: Weiterdenken, Eine Aufgabe lösen, Denkbereiche, Rätselwelten und Alle Aufgaben.

## 5.3 Aufgabenfelder / Datenmodell

**KONZEPT FREIGEGEBEN – TECHNISCH NOCH NICHT AUSGEARBEITET**

Jede Denkaufgabe soll mindestens enthalten:

- stabile, unveränderliche ID,
- Kategorie und optional Unterthema,
- Aufgabenstellung,
- Antwortformat und Antwortdaten,
- Lösung bzw. eindeutige Bewertungskriterien,
- nachvollziehbare Erklärung,
- Schwierigkeitsgrad.

Optional:

- gestufte Hinweise,
- vertiefende Erklärung,
- Medien bzw. Bilder,
- Abhängigkeiten zu anderen Aufgaben,
- Tags und Kompetenzzuordnungen.

Rätselketten und Escape-Räume sollen anfangs über eine Liste von Aufgaben-IDs aufgebaut werden. Sie bekommen nicht sofort ein vollständig getrenntes eigenes Aufgaben-Datenmodell.

## 5.4 Antwortprüfung

**VERBINDLICHE QUALITÄTSANFORDERUNG**

Jede Aufgabe muss eine eindeutige Lösung oder klar definierte Akzeptanzkriterien besitzen. Allgemeine Teilzeichenketten-Prüfungen sind unzulässig. Bei Texteingaben sind Normalisierung, erlaubte Antwortvarianten, Zahlenformate, Einheiten und gegebenenfalls Toleranzen explizit zu definieren.

---

# 6. Lernen – Lernakademie

## 6.1 Personalisierung

**FREIGEGEBEN ALS ZIEL**

Die Lernakademie soll berücksichtigen:

- Bundesland,
- Klassenstufe,
- Schulfach,
- Thema,
- individuellen Kompetenzstand.

Erster Schwerpunkt: Brandenburg. Die Architektur muss weitere Bundesländer später aufnehmen können, ohne die Lernlogik neu zu bauen.

## 6.2 Aufbau eines Lernmoduls

**FREIGEGEBEN ALS ZIEL**

1. Thema und Lernziel.
2. Verständliche Einführung.
3. Anschauliche Erklärung.
4. Beispiele.
5. Geführte Übungen.
6. Selbstständige Aufgaben.
7. Abschließender Wissenstest.
8. Persönliche Auswertung und Wiederholungsempfehlung.

Die separat entwickelte Brandenburg-Lernhilfe ist eine Ausgangsbasis für eine spätere Integration. Sie wird nicht ungeprüft in die Hülle kopiert; Inhalte und Funktionen müssen modular angepasst werden.

## 6.3 Aktueller Stand

**NOCH NICHT UMGESETZT**

Die Seite Lernen ist aktuell ein Platzhalter. Es existiert noch keine integrierte Lernakademie, keine Klassenstufenverwaltung und keine Lernstandsdiagnostik.

---

# 7. Adaptives Lernen, Wiederholung und Gamification

## 7.1 Adaptives Lernen

**FREIGEGEBEN ALS ZIEL – NOCH NICHT UMGESETZT**

Der Lernstand darf nicht nur anhand der Trefferquote berechnet werden. Zu berücksichtigen sind perspektivisch:

- richtige und falsche Antworten,
- Anzahl der Antwortversuche,
- benötigte Hinweise,
- wiederkehrende Fehler,
- Aufgabenschwierigkeit,
- zeitlicher Lernverlauf,
- langfristige Behaltensleistung.

Daraus sollen individuelle Empfehlungen und angepasste Schwierigkeitsgrade entstehen.

## 7.2 Spaced Repetition

**FREIGEGEBEN ALS ZIEL – NOCH NICHT UMGESETZT**

- Jede Aufgabe hat eine dauerhafte ID.
- Wiederholungsintervalle werden individuell berechnet.
- Fehler beeinflussen den Wiederholungsplan.
- Hinweise können bei der Bewertung berücksichtigt werden.
- Sicher beherrschte Inhalte werden seltener wiederholt.
- Vergessene Inhalte werden erneut eingeplant.
- Wiederholungen dürfen keine unbegrenzte XP-Vergabe ermöglichen.

Eine Datenmigration des alten Wiederholungsstands darf keine Lernstände stillschweigend falschen Aufgaben zuordnen.

## 7.3 Gamification

**FREIGEGEBEN ALS ZIEL – NOCH NICHT UMGESETZT**

XP, Level, Ränge, Abzeichen und Tages-Challenges können erhalten bzw. weiterentwickelt werden. Ergänzend vorgesehen sind Lernserien, Themenmissionen, persönliche Lernziele, Kompetenzabzeichen, Fortschrittsübersichten und Wochenherausforderungen.

Verbindliche Regeln:

- Belohnung nur für klar definierte Leistungen.
- Keine wiederholte Vergütung derselben einmaligen Leistung.
- Zeitlimits optional und angemessen.
- Keine verpflichtenden Geschwindigkeitstests.
- Streaks dürfen kein Druckmittel sein.

---

# 8. Profil, lokale Einstellungen und Personalisierung

## 8.1 Bereits freigegebene Profilentscheidungen

**FREIGEGEBEN**

- Genau ein Profil pro Installation.
- Kein Familien-/Mehrprofilmodus.
- Frei wählbarer und änderbarer Anzeigename; kein Klarnamenzwang.
- Avatar nur aus vorgegebenen Motiven.
- Kein persönliches Foto und kein eigener Bild-Upload.
- Darstellung: Dunkel, Hell oder System.
- Textgröße einstellbar.
- Profil und Einstellungen werden lokal auf dem Gerät gespeichert.

## 8.2 In V0.1.0 tatsächlich umgesetzt

**UMGESETZT**

- Anzeigename, im aktuellen UI maximal 24 Zeichen.
- Vorgegebene Avatar-Auswahl.
- Dunkel-/Hell-/Systemdarstellung.
- Drei Textgrößen: Standard, Groß, Sehr groß.
- Lokale Speicherung über `localStorage` mit Schlüssel `nexoria.profile.v1`.
- einfache Typ-/Wertprüfung beim Laden und Fehlerbehandlung bei nicht verfügbarem Storage.
- sichtbarer Hinweis, ob lokale Speicherung verfügbar ist.

Die aktuelle Avatar-Auswahl besteht aus vorgegebenen Emoji-Motiven. Sie ist keine Upload-Funktion.

## 8.3 Noch offen bzw. spätere Profilfunktionen

**GEPLANT / TEILWEISE NICHT ENTSCHIEDEN**

- Datenexport und Datenimport,
- geschützte Rücksetzfunktion,
- erweiterte Lernprofil-/Kompetenzdaten,
- gegebenenfalls Interessen zur Steuerung von Empfehlungen,
- gegebenenfalls manuell wählbares Lernniveau bzw. adaptive Einstufung,
- mögliche Lernziele (täglich/wöchentlich),
- mögliche Soundeffekt-Einstellung,
- gegebenenfalls zusätzliche Barrierefreiheitsoptionen wie hoher Kontrast.

Die letztgenannten Optionen sind Vorschläge bzw. spätere Ausbauspunkte und keine bereits nachweislich vollständig freigegebenen V0.1-Funktionen. Vor Umsetzung im Profil ist der gewünschte Umfang festzulegen. Eine Spracheinstellung ist derzeit nicht vorgesehen, da die App zunächst deutschsprachig geführt wird.

---

# 9. Designsystem und Markenidentität

## 9.1 Gestaltungsziel

**FREIGEGEBEN**

Nexoria soll modern, hochwertig, eigenständig und zugänglich wirken. Das Design nutzt eine klare Typografie, eine deutliche visuelle Hierarchie, konsistente Icons, einheitliche Abstände, hochwertige Karten und dezente Animationen.

Der Dark Mode ist Standard. Helle und systemabhängige Darstellung bleiben möglich.

## 9.2 Verbindliches Logo

**GESTALTERISCHE RICHTUNG FREIGEGEBEN; TECHNISCHE ASSETS VORHANDEN**

Der Nutzer hat ausdrücklich die ausgewählte Logo-Komposition mit folgenden Merkmalen festgelegt:

- plastisches, dynamisches N-Symbol,
- Blau-/Türkis-Verläufe,
- geschwungener goldener Aufwärtsweg,
- goldener, leuchtender vierzackiger Stern,
- Wortmarke NEXORIA mit türkisfarbenem X,
- geschwungener türkiser Unterstrich,
- Claim: **WISSEN · DENKEN · LERNEN · ENTDECKEN**.

Das gewählte dunkle App-Icon mit dunkelblauem Hintergrund ist die Standardvariante. Helle und türkisfarbene Alternativen können als Varianten archiviert bleiben, sind aber nicht das Standard-Icon.

Die ausgewählte Bildkomposition wurde technisch als SVG rekonstruiert und in App-Assets überführt. Diese SVG-Rekonstruktion ist eine nachgezeichnete Vektorfassung, keine pixelgenaue Originaldatei bzw. kein unveränderliches Original-Vektor-Master. Für weitere Arbeiten gilt die vom Nutzer ausgewählte Bildvorlage als gestalterische Referenz. Das Logo darf nicht ohne Freigabe auf eine nüchterne, vollständig flache oder anders proportionierte Variante reduziert werden.

## 9.3 Einsatz des Logos

**FREIGEGEBEN / TEILWEISE UMGESETZT**

- App-Icon: Symbol ohne Schriftzug.
- Startseite: vollständige Logo-Komposition als großer visueller Mittelpunkt.
- Unterseiten: kompaktes Zeichen im App-Chrome bzw. in der Navigation.
- Installierte PWA: App-Icon aus den freigegebenen Icon-Dateien.

Das Logo soll auf jeder Seite wiedererkennbar sein. Es muss nicht auf jeder Unterseite groß wiederholt werden.

## 9.4 Farben und Effekte

Die verbindliche Referenz ist die ausgewählte Logo-Komposition. Die Blau-/Türkis-/Gold-Farbwirkung und die plastische, lebendige Anmutung sind beizubehalten. Effekte dürfen für kleine Icon-Größen technisch angepasst werden, jedoch nur so weit, dass die Wiedererkennbarkeit erhalten bleibt.

Die App-Hülle verwendet derzeit unter anderem folgende CSS-Farbwerte im Dark Theme: Hintergrund `#071a31`, Panel `#102944`, Text `#f1f7fc`, Türkis `#24cbd0`, Türkis dunkel `#078e9b`, Cyan `#36b9ed` und Gold `#f7bd4d`. Das Light Theme verwendet einen hellen Hintergrund (`#f2f6f9`) und angepasste Kontrastfarben. Diese Werte sind die aktuelle Implementierung, nicht automatisch ein unveränderlicher Markenfarbstandard für alle künftigen Medien.

---

# 10. Technische Zielarchitektur

## 10.1 Verbindlicher Technologie-Stack

**FREIGEGEBEN**

- React für die Benutzeroberfläche.
- TypeScript mit strikter Typprüfung.
- Vite als Build-System.
- HTML5 und modernes CSS.
- JSON als strukturiertes Inhaltsformat.
- IndexedDB für umfangreiche lokale Lerndaten.
- Service Worker für Offline-Funktionalität.
- GitHub Pages für Hosting und Veröffentlichung.

Die Entwicklung erfolgt modular. Inhalte und Programmlogik müssen getrennt bleiben.

## 10.2 Aktuelle technische Version

**UMGESETZT / TEILWEISE**

Im App-Hüllen-Projekt sind aktuell vorgesehen bzw. enthalten:

- React 18.3.x,
- TypeScript 5.7.x mit `strict: true`,
- Vite 6.x,
- modularer Quellcode unter `src/`,
- öffentliche statische Ressourcen unter `public/`,
- Vite-Build nach `dist/`,
- relativer Asset-Pfad `base: './'` für GitHub-Pages-Projektpfade.

Die Versionsbereiche ergeben sich aus `package.json`; sie sind keine Festlegung, dass diese Versionsstände dauerhaft ungeprüft bleiben müssen. Updates müssen getestet und dokumentiert werden.

## 10.3 Vorgesehene Ordnerstruktur

Die Master-Revision beschreibt die folgende Zielstruktur. Die App-Hülle V0.1.0 setzt wesentliche Teile davon bereits um; einzelne Ordner sind vorbereitet und noch leer.

```text
nexoria/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── public/
│   ├── content/
│   │   ├── knowledge/
│   │   ├── logic/
│   │   ├── learning/
│   │   └── current/
│   ├── icons/
│   ├── images/
│   ├── manifest.webmanifest
│   └── sw.js
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   │   ├── knowledge/
│   │   ├── logic/
│   │   ├── academy/
│   │   ├── current/
│   │   ├── progress/
│   │   └── profile/
│   ├── engine/
│   ├── data/
│   ├── services/
│   ├── storage/
│   ├── styles/
│   └── utils/
├── scripts/
├── docs/
├── tests/                 # noch anzulegen bzw. zu vervollständigen
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

Die tatsächliche Navigation enthält zusätzlich `start/` als Feature. Der Master-Ordner `current/` ist bislang nur vorbereitet.

## 10.4 Inhaltsverwaltung und Datenmodell

**FREIGEGEBEN ALS ARCHITEKTURVORGABE – NOCH NICHT UMGESETZT**

Inhalte müssen vollständig von der eigentlichen Spiellogik und der zentralen Benutzeroberfläche getrennt sein. Neue Quizze, Rätsel und Lernmodule sollen durch Ergänzen und Validieren von Inhaltsdateien eingebracht werden können, ohne zentrale UI-Komponenten ändern zu müssen.

Ein Inhalt benötigt mindestens:

- eindeutige, unveränderliche ID,
- Version,
- Inhaltstyp,
- Kategorie bzw. Fach,
- Alters-/Klassenstufenbezug,
- Schwierigkeitsgrad,
- Lernziel bzw. Kompetenz,
- Fragestellung,
- Antwortmöglichkeiten bzw. erwartete Lösung,
- Erklärung,
- Hinweise,
- bei Bedarf Quellen und Aktualisierungsdatum.

Neue Inhalte müssen gegen ein festgelegtes Schema validiert werden. Änderungen an Namen, Reihenfolgen oder Texten dürfen IDs und Lernstände nicht ungewollt verändern.

## 10.5 Speicherung und Datenmigration

**FREIGEGEBEN ALS ZIEL – TEILWEISE UMGESETZT**

- Profildaten und Einstellungen lokal speichern.
- Umfangreiche Lernstände und Aufgabenfortschritte lokal speichern; hierfür IndexedDB vorsehen.
- Profil-, Einstellungs- und Lerninhalte voneinander trennen.
- Datenmodelle versionieren.
- Bestehenden Lernstand sicher migrieren, sofern er nach Prüfung übernommen werden kann.
- Export und Import ermöglichen.
- Schutz vor versehentlichem Verlust.
- Fehlerbehandlung bei blockiertem oder vollem Speicher.

Eine geräteübergreifende Synchronisierung ist lediglich eine spätere Erweiterungsoption. Sie ist kein Bestandteil der ersten Ausbaustufe.

**Aktueller Stand:** Nur das Profil wird lokal in `localStorage` gespeichert. Noch keine IndexedDB-Lernspeicherung, keine Migration alter Spielstände und kein Export-/Importdialog.

## 10.6 PWA und Offline

**ZIEL FREIGEGEBEN – TECHNISCH TEILWEISE VORBEREITET; REALTEST OFFEN**

Die App soll installierbar und offline nutzbar sein. Anforderungen:

- funktionsfähiger Service Worker,
- Offline-Verfügbarkeit der App-Shell und der jeweils freigegebenen Inhalte,
- Navigation ohne Internet,
- kontrollierte Aktualisierung von App und Lernpaketen,
- definierter Umgang mit fehlenden Ressourcen,
- keine leeren oder veralteten Lernpakete, die als gültige Inhalte erscheinen.

Der aktuelle Quellstand enthält ein Manifest, Icon-Dateien, einen Service Worker und einen Build-Generator für einen versionsbezogenen Precache. Die Offline-Funktion wurde aber noch nicht unter echten iPhone-Bedingungen abgenommen.

---

# 11. Datenschutz, Sicherheit und Veröffentlichungsmodell

## 11.1 Local-first

**FREIGEGEBEN**

- keine verpflichtenden Benutzerkonten,
- kein Backend in der ersten Ausbaustufe,
- keine Cloud-Synchronisierung,
- keine unnötige Erhebung personenbezogener Daten,
- kein Klarnamenzwang,
- keine Veröffentlichung persönlicher Lernstände,
- keine offenen KI-API-Schlüssel im Frontend,
- keine ungeprüfte Übernahme externer Inhalte.

Die App ist lokal auf dem jeweiligen Gerät nutzbar. Einstellungen und Lernstand sollen nicht ohne Zustimmung an Dritte übertragen werden.

## 11.2 GitHub und öffentliche Erreichbarkeit

**FREIGEGEBEN**

Die App wird als statische Web-App über GitHub Pages bereitgestellt. Der gemeinsame Link darf von anderen geöffnet und die PWA installiert werden. Eine Zugriffssperre oder private Benutzerverwaltung ist nicht vorgesehen.

Das GitHub-Repository ist öffentlich bzw. für die Veröffentlichung öffentlich zugänglich. Der Quellcode ist damit einsehbar. „Privat“ bedeutet in diesem Projekt private Nutzung/Intention, nicht technische Zugriffsbeschränkung.

## 11.3 Nicht-Ziele der ersten Ausbaustufe

**VERTAGT**

- native Veröffentlichung im Apple App Store oder Google Play Store,
- Benutzerkonten mit Cloud-Synchronisierung,
- Mehrprofil-/Familienverwaltung,
- Multiplayer und öffentliche Ranglisten,
- Live-KI-Chat direkt in der Kinder-Lernumgebung,
- Monetarisierung und Werbesysteme.

Diese Themen können später separat bewertet werden.

---

# 12. Design, Mobile First und Barrierefreiheit

## 12.1 Responsive Darstellung

**FREIGEGEBEN / SHELL VISUELL BESTÄTIGT**

- Smartphone-Nutzung ist primäres Entwicklungsziel.
- Die App muss außerdem auf Tablet und Desktop funktionieren.
- Touch-Flächen müssen ausreichend groß sein.
- Inhalte dürfen nicht abgeschnitten werden.
- Bildschirmtastatur und Eingabefelder müssen bedienbar bleiben.
- Zoom darf nicht deaktiviert werden.
- Safe Areas und feste mobile Navigation müssen berücksichtigt werden.

## 12.2 Barrierefreiheit

**ZIELSTANDARD FREIGEGEBEN – UMSETZUNG NICHT VOLLSTÄNDIG GEPRÜFT**

Ziel ist WCAG 2.2 AA. Dazu gehören:

- ausreichende Farbkontraste,
- Tastaturbedienbarkeit,
- sichtbare Fokuszustände,
- semantische Bedienelemente,
- Screenreader-Unterstützung,
- verständliche Fehlermeldungen,
- alternative Darstellungen für visuelle Aufgaben, soweit sinnvoll.

Die App-Hülle berücksichtigt bereits semantische Buttons/Formularelemente, Zoom und reduzierte Animationen. Eine vollständige WCAG-Prüfung wurde nicht durchgeführt.

---

# 13. KI-gestützte Content-Pipeline

**FREIGEGEBEN ALS VERFAHREN – NOCH NICHT UMGESETZT**

KI darf bei der Erstellung und Aufbereitung von Lerninhalten helfen. Inhalte dürfen aber nicht ungeprüft direkt in die App veröffentlicht werden.

Verbindlicher Prozess:

1. Thema und Zielgruppe bestimmen.
2. Relevante Quellen recherchieren.
3. Lernziele definieren.
4. Lerntext und Aufgaben erstellen.
5. Lösungen fachlich überprüfen.
6. Alters- und Niveauangemessenheit prüfen.
7. Dublettenprüfung durchführen.
8. Datenmodell und technische Validierung ausführen.
9. Redaktionelle Freigabe erteilen.
10. Als versioniertes Lernpaket veröffentlichen.

Jedes Lernpaket muss fachlich korrekt, didaktisch nachvollziehbar, sprachlich angemessen, eindeutig lösbar, technisch valide und widerspruchsfrei sein.

Zeitabhängige Inhalte benötigen eine zusätzliche Aktualitätsprüfung. Die KI-Content-Erstellung findet zunächst außerhalb der App statt. Die App erhält ausschließlich geprüfte und freigegebene Inhalte.

---

# 14. Bereits umgesetzter Stand – App-Hülle V0.1.0

## 14.1 Projektaufbau

**UMGESETZT**

Das neue Projekt wurde als eigenständige React-/TypeScript-/Vite-Anwendung neu aufgebaut. Der alte HTML-Monolith wird nicht als starre technische Basis weitergeführt.

Die Hülle enthält modular getrennte Seiten und gemeinsame Komponenten. Die `nexoria-shell-preview.html` ist eine separate Einzeldatei zur schnellen Vorschau; sie ist nicht die maßgebliche Produktionsanwendung.

## 14.2 Implementierte Seiten

| Seite | Implementierter Stand |
|---|---|
| Start | Begrüßung, Profilzugriff, großes Logo, leere Weiterlernen-/Fortschrittskarten, Links zu Wissen/Denken/Lernen |
| Wissen | Seitenkopf und gekennzeichneter Leerzustand |
| Denken | Seitenkopf und gekennzeichneter Leerzustand |
| Lernen | Seitenkopf und gekennzeichneter Leerzustand |
| Profil | Name, Avatar, Darstellung und Textgröße |

Es sind keine alten Lernfragen, Rätsel, XP-Stände oder erfundenen Statistiken eingebaut.

## 14.3 Implementierte gemeinsame Komponenten

- mobile Bottom-Navigation,
- Desktop-Seitenleiste,
- gemeinsame Seiten-Metadaten,
- Icon-Komponente,
- gemeinsames Stylesheet und Designsystem,
- Profilzustand und lokale Speicherung,
- Dark-/Light-/System-Darstellung,
- Textgrößensteuerung.

## 14.4 Aktuelle lokale Daten

Der aktuelle Storage-Schlüssel lautet `nexoria.profile.v1`. Er speichert:

- Anzeigename,
- Avatar,
- Theme-Präferenz,
- Textgröße.

Die Daten werden im Browser auf dem jeweiligen Gerät gespeichert. Wird der Browser-/Website-Speicher gelöscht, können diese Angaben verloren gehen. Eine Sicherungs-/Exportfunktion gibt es noch nicht.

## 14.5 Aktuelle App-Dateistruktur (Auszug)

```text
src/
├── app/App.tsx
├── components/
│   ├── Icon.tsx
│   └── Navigation.tsx
├── features/
│   ├── start/StartPage.tsx
│   ├── knowledge/KnowledgePage.tsx
│   ├── logic/ThinkingPage.tsx
│   ├── academy/LearningPage.tsx
│   ├── profile/ProfilePage.tsx
│   └── shared.tsx
├── storage/profile.ts
├── styles/app.css
├── types.ts
└── main.tsx

public/
├── content/
│   ├── knowledge/
│   ├── logic/
│   ├── learning/
│   └── current/
├── icons/
├── images/
├── .nojekyll
└── sw.js

scripts/
├── generate-sw.mjs
└── create-preview.py

docs/
├── APP-SHELL-DECISIONS.md
└── TESTPROTOKOLL-V0.1.0.md
```

Die Content-Ordner sind bislang Platzhalter. Das Vorhandensein eines Ordners bedeutet nicht, dass der dazugehörige Inhaltsbereich bereits funktionsfähig ist.

---

# 15. Qualitätssicherung – tatsächlicher Prüfstand

## 15.1 Durchgeführte Quellprüfungen für V0.1.0

**BESTANDEN LAUT TESTPROTOKOLL**

- Manifest wurde als JSON geparst.
- SVG-Dateien sind wohlgeformtes XML.
- PWA-Icon-Dateien haben die erwarteten Abmessungen.
- JavaScript der Einzeldatei-Vorschau besteht Syntaxprüfung.
- Service Worker und Build-Generator bestehen Syntaxprüfung.
- React-/TypeScript-Quelldateien bestanden einen strikten Quell-/Typstrukturcheck mit temporären React-/Vite-Deklarations-Shims.
- CSS-Stylesheet wurde ohne Syntaxfehler auf oberster Ebene geparst.
- Profil-Speicherlogik wurde isoliert geprüft: Standardwerte, Speichern/Laden, erlaubte Werte und Storage-Fehler – 4/4 Tests.
- Service-Worker-Generator wurde mit simuliertem Vite-Build geprüft.

## 15.2 Noch nicht nachgewiesene Prüfungen

**OFFEN**

- vollständiger lokaler Produktionsbuild in der ursprünglichen Prüfungsumgebung,
- vollständige automatisierte Test-Suite,
- echte iOS-PWA-Installation auf dem Homescreen,
- echter Offline-Start und Offline-Navigation auf iPhone,
- Update- und Cache-Verhalten auf einem bereits installierten Gerät,
- vollständige iPad- und Desktop-Abnahme,
- WCAG-2.2-AA-Prüfung,
- Export-/Import- und Datenmigrationstests.

Die ursprüngliche Testumgebung konnte den vollständigen Build wegen eines npm-Registry-Timeouts nicht abschließen. Später wurde die App über GitHub Pages auf dem iPhone aufgerufen. Der Nutzer hat bestätigt, dass die Hülle sichtbar korrekt dargestellt wird und die Navigation ohne sichtbare Fehler funktioniert. Das ist eine positive visuelle/Bedien-Smoke-Prüfung, aber kein Ersatz für die noch offenen Offline-, Installations-, Barrierefreiheits- und Regressionstests.

## 15.3 Aktuelle Benutzerabnahme

**VISUELL VORLÄUFIG ABGENOMMEN**

Der Nutzer hat die veröffentlichte Hülle auf dem iPhone geöffnet und zurückgemeldet:

> „Das Grundgerüst hat erstmal keine sichtbaren Fehler und alles wird korrekt angezeigt. Die App Hülle scheint gut zu funktionieren.“

Damit ist das Grundgerüst visuell vorläufig akzeptiert. Eine technische Produktionsfreigabe der gesamten PWA ist damit nicht erteilt.

---

# 16. GitHub-Repository und Veröffentlichung

## 16.1 Aktueller Veröffentlichungsweg

**UMGESETZT / ERREICHBAR**

- Repository: `Nexoria`
- Branch: `main`
- Hosting: GitHub Pages
- Website: https://xlentz.github.io/Nexoria/
- Build-Tool: Vite
- Ausgabeordner: `dist/`
- Vite-Basis: `./` für den Projektpfad `/Nexoria/`.

Die App wurde nach Einrichtung des eigenen Workflows über die öffentliche GitHub-Pages-Adresse auf dem iPhone sichtbar geladen.

## 16.2 GitHub-Actions-Workflow

**EINGERICHTET**

Der benutzerdefinierte Workflow befindet sich im Repository unter:

```text
.github/workflows/deploy-pages.yml
```

Er reagiert auf Pushes in `main` sowie auf manuellen Start. Der vorgesehene Ablauf:

1. Repository auschecken.
2. Node.js bereitstellen.
3. Abhängigkeiten installieren.
4. `npm run build` ausführen.
5. den Vite-Ordner `dist/` als Pages-Artefakt hochladen.
6. das Artefakt auf GitHub Pages veröffentlichen.

Die Workflow-Datei muss immer im Verzeichnis `.github/workflows/` liegen – nicht im Repository-Hauptverzeichnis. Der Ordnername beginnt mit einem Punkt.

## 16.3 iPhone-Upload und Repository-Struktur

**OPERATIV FESTGELEGT**

Die Dateien müssen mit ihrer Ordnerstruktur direkt im Repository-Hauptverzeichnis liegen. Es darf keine zusätzliche Ebene wie `nexoria-github-upload-v0.1.0/` um den gesamten Projektinhalt entstehen.

Beim Hochladen nicht als Projektdateien übernehmen:

- `node_modules/`,
- `dist/`,
- die ZIP-Datei als einzige Repository-Datei.

GitHub entpackt eine hochgeladene ZIP nicht automatisch als Projektstruktur.

Bei iPhone-Bearbeitung ist besonders darauf zu achten, dass versteckte Pfade wie `.github/workflows/` korrekt angelegt werden.

## 16.4 Noch offene CI-/Release-Verbesserungen

- `package-lock.json` erzeugen und ins Repository übernehmen.
- Workflow danach möglichst auf `npm ci` umstellen, um reproduzierbare Installationen zu erhalten.
- Build- und Typecheck-Status vor jedem Deployment eindeutig ausweisen.
- automatisierte Tests in CI integrieren.
- verwendete GitHub-Actions-Versionen regelmäßig prüfen und aktualisieren.
- veröffentlichte Version/Commit und Build-Protokoll dokumentieren.

---

# 17. Altbestand und technisches Audit

## 17.1 Umfang des alten Bestands

Das technische Audit vom 01.12.2026 untersuchte den früher bereitgestellten Stand aus:

- `index.html`,
- `category-1.json` bis `category-8.json`,
- `logic-data.json`,
- `sw.js`,
- `manifest.json`.

Audit-Bestand:

| Alte Kategorie | Aufgaben |
|---|---:|
| Bio-Dschungel | 229 |
| Zahlen-Zauber | 216 |
| Zeitreise | 130 |
| Kosmos & Technik | 127 |
| Rätsel-Reich | 125 |
| Sport & Spiel | 122 |
| English Explorer | 129 |
| Medien-Macher | 113 |
| **Gesamt** | **1.191** |

Aufgabentypen:

- 1.101 Multiple-Choice,
- 40 Eingabeaufgaben (`code`),
- 26 Musteraufgaben (`pattern`),
- 24 Hybrid-Aufgaben.

Zusätzlich:

- 28 Denkraum-Rätsel,
- 6 Escape Rooms mit jeweils 4 Schritten,
- 12 Puzzle-Boards.

Diese Zahlen beschreiben den alten Datenbestand, nicht bereits freigegebene Inhalte der neuen Nexoria-App.

## 17.2 Kritische Altfehler (P0)

**MÜSSEN BEI EINER EVENTUELLEN ÜBERNAHME BERÜCKSICHTIGT WERDEN**

1. Alter Service Worker `sw.js` ist syntaktisch ungültig und nicht zuverlässig ausführbar.
2. Denkraum konnte für wiederholt gelöste Rätsel erneut XP vergeben.
3. Antwortprüfung akzeptierte teilweise bloße Teilzeichenketten statt eindeutig definierter Antworten.
4. Gemischte Daily Challenges konnten falsche Kategorie-Statistiken erzeugen.
5. Logikaufgabe d009 hatte eine falsche gespeicherte Lösung; laut Audit ist A statt C korrekt.
6. Logikaufgabe d027 ist unter den vorhandenen Bedingungen nicht eindeutig lösbar.
7. Das 12-Kugel-Rätsel enthält keinen vollständigen, nachvollziehbaren Entscheidungsbaum.

## 17.3 Weitere Altprobleme (P1)

1. 0 von 1.191 Wissensfragen besitzt eine eigene stabile ID.
2. Tageslogik nutzt UTC statt sauberer `Europe/Berlin`-Kalenderlogik.
3. Alter Offline-Cache enthält nicht alle benötigten Inhalte und lieferte teilweise synthetisch leere JSON-Ersatzdaten.
4. Cache-first-Strategie konnte aktualisierte Inhalte veralten lassen.
5. Alter Service Worker konnte fremde Origin-Caches löschen.
6. Alte Speicherlogik war nicht ausreichend gegen Storage-Fehler und ungültige Daten abgesichert.
7. Streak zählte nur abgeschlossene Quizrunden, nicht andere Lernaktivitäten.
8. Statistikdiagramm verwendete eine veränderliche Rundengröße als Nenner.
9. Es gab inhaltliche Dubletten.
10. Weitere fachliche/semantische Probleme bestanden in einzelnen Wissensfragen und Logik-Boards.

## 17.4 UX-/Wartbarkeitsthemen (P2)

- **Zoom:** Der Altbestand beschränkte Vergrößerung auf Mobilgeräten (`maximum-scale=1.0`, `user-scalable=no`). Die neue Hülle darf Zoom nicht deaktivieren.
- **Barrierefreiheit:** Im Altbestand fehlten ARIA-/Role-Auszeichnungen; klickbare `div`-Elemente und nicht programmatisch verbundene Labels erschwerten die Bedienung. Die neue Hülle muss semantische Bedienelemente, verknüpfte Labels, Tastaturbedienung, sichtbaren Fokus, Screenreader-Statusmeldungen und Kontrastprüfung berücksichtigen.
- **Animationen:** Die alte Animation berücksichtigte `prefers-reduced-motion` nicht und pausierte nicht bei inaktiver Seite. Die neue Hülle enthält bereits eine reduzierte-Bewegung-Berücksichtigung; die Laufzeit ist noch zu prüfen.
- **Sichere Inhaltsausgabe:** Im Altbestand wurden dynamische Inhalte häufig per `innerHTML` eingesetzt. Neue Inhalte dürfen nicht ungeprüft als HTML interpretiert werden; Textausgabe, sichere DOM-Komponenten oder Sanitizing sind zu verwenden.
- **Responsive Layout:** Der alte Inhaltsbereich war auf etwa 500 px begrenzt. Die neue Hülle hat mobile Navigation und Desktop-Seitenleiste; die vollständige Tablet-/Desktop-Abnahme ist offen.
- **Gamification/Timer:** Das Abzeichen „Perfektionist“ passte im Altbestand nicht konsistent zur Vergaberegel; für die Expertenstufe wurde ein Timer erzwungen, obwohl eine allgemeine Timer-Einstellung bestand. Solche Regeln müssen in der neuen App explizit und konsistent definiert werden.

## 17.5 Umgang mit dem alten Code und den alten Inhalten

**FREIGEGEBENE VORGEHENSWEISE: NEUE HÜLLE, GEPRÜFTE MIGRATION**

Die neue App wird nicht als starre Weiterentwicklung des alten HTML-Monolithen behandelt. Der alte Stand dient als Referenz für vorhandene Inhalte, Aufgabenideen und Funktionen. Er wird nicht ungeprüft übernommen.

Die neuen App-Module werden unabhängig aufgebaut. Inhalte werden anschließend einzeln bzw. paketweise fachlich, didaktisch und technisch geprüft und in die neue Datenstruktur überführt.

Das alte Audit bleibt als Migrations- und Qualitäts-Backlog relevant. Es ist nicht automatisch ein Auftrag, sämtliche Fehler im alten HTML-Monolithen vor dem Ausbau der neuen App zu reparieren.

---

# 18. Was noch umzusetzen ist – priorisiertes Backlog

## 18.1 Kurzfristig: Hülle technisch festigen

| Priorität | Aufgabe | Status / Abnahmekriterium |
|---|---|---|
| P0 | Repository-/Workflow-Struktur dauerhaft sichern | `.github/workflows/deploy-pages.yml` liegt direkt im Repo-Hauptpfad; Push auf `main` startet den Vite-Build. |
| P0 | Reproduzierbaren Dependency-Stand schaffen | `package-lock.json` vorhanden; CI kann `npm ci` ausführen. |
| P0 | Vite-Produktionsbuild verlässlich nachweisen | `npm run typecheck` und `npm run build` laufen in CI erfolgreich. |
| P1 | iPhone-PWA installieren | App über HTTPS zum Homescreen hinzufügen; Icon, Name und Startverhalten prüfen. |
| P1 | Offline-Verhalten testen | Nach Online-Erststart Flugmodus aktivieren; Hülle und Navigation müssen erreichbar sein. |
| P1 | Update-Verhalten testen | Neue Version veröffentlichen; vorhandene Installation erhält kontrolliert die neue Version. |
| P1 | Desktop-/Tablet-Abnahme | Responsive Layout und Navigation testen. |
| P1 | Profilfunktion weiter absichern | Name, Avatar, Theme und Textgröße nach Reload korrekt erhalten; Storage-Fehler sichtbar behandeln. |
| P2 | automatisierte Testumgebung | Test-Runner und erste Komponenten-/Storage-/Navigationstests ergänzen. |
| P2 | WCAG-2.2-AA-Prüfung | Kontrast, Tastatur, Fokus, Screenreader, Zoom und Touch prüfen. |

## 18.2 Mittelfristig: gemeinsame technische Grundlagen

- Inhaltsdatenmodell und JSON-Schemata festlegen.
- Versionierte und unveränderliche IDs für alle Aufgaben einführen.
- dynamische Kategorien-Metadaten implementieren.
- einheitliche Antwort-Engine definieren und testen.
- Erklärung-/Hinweis-Komponenten entwickeln.
- IndexedDB-Storage und Datenmodellversionierung aufbauen.
- Export/Import und Schutz vor Datenverlust umsetzen.
- Content Loader, Validierung und Fehlerzustände implementieren.
- Lernfortschritt und Aufgabenhistorie getrennt von den Inhaltsdateien speichern.

## 18.3 Wissen

- sieben freigegebene Kategorien als Metadaten einführen,
- Kategorienübersicht und Unterthemen umsetzen,
- Aufgabenformate integrieren,
- nach jeder Antwort Erklärung anzeigen,
- Kompetenz-/Fortschrittserfassung aufbauen,
- alte 1.191 Fragen zuordnen, fachlich prüfen und bereinigen,
- Duplikate erkennen und vermeiden,
- Inhaltsversionierung und Regression sicherstellen.

## 18.4 Denken

- fünf Denkbereiche implementieren,
- Einstiege und Spielmodi umsetzen,
- gemeinsames Aufgabenmodell technisch definieren,
- Antwortformate (Auswahl, Eingabe, Matching, Sortieren, Muster) entwickeln,
- Hinweise und Erklärungen integrieren,
- Rätselketten/Escape-Räume über Aufgaben-IDs modellieren,
- Lösungen und Antwortkriterien formal prüfen,
- eindeutige Erfolge und einmalige XP-Vergabe sicherstellen.

## 18.5 Lernen

- Lernakademie-Grundstruktur,
- Bundesland-/Klassenstufen-/Fachauswahl,
- Brandenburg als erstes Lernpaket,
- Integration der separat entwickelten Brandenburg-Lernhilfe,
- einheitliche Lernmodulstruktur,
- Übungen, Tests, Auswertung und Wiederholung,
- Erweiterbarkeit auf andere Bundesländer.

## 18.6 Start und Fortschritt

- echtes persönliches Dashboard,
- Lernfortschritt aus gespeicherten Daten,
- sinnvolle Empfehlungen,
- fällige Wiederholungen,
- zuletzt bearbeitete Themen,
- Challenges und neue Inhalte nur dann anzeigen, wenn wirklich verfügbar.

## 18.7 Aktuelle Themen und Content-Pipeline

- Position von „Aktuelles & Entdecken“ in der Navigation klären,
- Content-Typ und Aktualitätsmetadaten definieren,
- Veröffentlichung-/Ereignisdatum und Quellen speichern,
- Aktualitäts- und Ablaufprüfung umsetzen,
- KI-gestützte Erstellung außerhalb der App organisieren,
- fachliche und redaktionelle Freigabe erzwingen,
- versionierte Lernpakete veröffentlichen.

---

# 19. Empfohlene Entwicklungsreihenfolge

Die folgende Reihenfolge verbindet die freigegebene Zielarchitektur mit der später ausdrücklich getroffenen Entscheidung, die neue App-Hülle zuerst aufzubauen.

### Phase A – App-Hülle festigen (aktueller Arbeitsschwerpunkt)

1. App-Hülle V0.1.0 visuell und funktional auf iPhone/Tablet/Desktop prüfen.
2. GitHub-Actions-Build reproduzierbar machen (`package-lock.json`, `npm ci`, Typecheck, Build).
3. PWA-Installation, Offline-Start und Update auf dem iPhone testen.
4. Profil- und lokale Speicherfunktionen absichern.
5. Offene Abweichungen in Master-Revision und Navigation dokumentarisch bereinigen.

### Phase B – gemeinsame Daten- und Lernbasis

1. Inhaltsmodell und JSON-Schemata.
2. stabile IDs und Versionierung.
3. Storage-Schicht (IndexedDB) und Migration.
4. Antwort-Engine, Hinweise und Erklärungskomponenten.
5. Test-/Validierungspipeline.

### Phase C – Wissen

1. Kategorie-Metadaten für die sieben Wissenswelten.
2. Kategorieübersicht und Unterthemen.
3. ausgewählte, geprüfte Aufgabenpakete.
4. weitere Aufgabenformate.
5. Fortschritt und Wiederholung.

### Phase D – Denken

1. Denkbereiche und Einstiegspunkte.
2. gemeinsame Denkaufgaben.
3. Erklärungen/Hinweise.
4. Rätselketten und Escape-Räume.
5. Fortschritt, Spielmodi und spätere Daily Challenge.

### Phase E – Lernen

1. Lernakademie-Grundstruktur.
2. Brandenburg-Lernmodule.
3. Integration der bestehenden Brandenburg-Lernhilfe.
4. Lernstandsdiagnostik und Wiederholung.
5. Ausbau auf weitere Fächer/Bundesländer.

### Phase F – adaptive Personalisierung und Aktualisierung

1. adaptive Schwierigkeit.
2. Spaced Repetition.
3. Empfehlungen und Start-Dashboard.
4. aktuelle Bildungsinhalte.
5. Content-Pipeline und redaktioneller Freigabeprozess.

Diese Phasen sind eine Empfehlung für die Umsetzung; einzelne Module dürfen parallel vorbereitet werden, aber nicht auf Kosten der Qualitäts- und Datenmodellgrundlagen.

---

# 20. Verbindliche Definition of Done

Eine neue Version darf erst veröffentlicht bzw. als fertig bezeichnet werden, wenn für den jeweiligen Funktionsumfang Folgendes erfüllt ist:

## 20.1 Allgemeine Release-Kriterien

- TypeScript-/Build-Fehlerfreiheit.
- CI-Build erfolgreich.
- keine kritischen bekannten Fehler.
- Navigation funktioniert.
- responsive Darstellung auf relevanten Geräten geprüft.
- Local-first-/Datenschutzanforderungen eingehalten.
- Fehlerzustände und leere Zustände sind verständlich.
- Regressionstests bestehen.
- Offline-/PWA-Verhalten getestet, soweit die Version es beansprucht.

## 20.2 Kriterien für Inhalte und Aufgaben

- stabile, unveränderliche IDs,
- Schema-Validierung,
- fachlich korrekte Lösung,
- eindeutige Fragestellung und Antwortprüfung,
- nachvollziehbare Erklärung,
- angemessenes Niveau,
- Quellenprüfung bei aktuellen bzw. externen Inhalten,
- Dublettenprüfung,
- kein unbegründeter XP- oder Fortschrittsgewinn.

## 20.3 Kriterien für Daten und Fortschritt

- Datenmodell versioniert,
- Lernstand wird dauerhaft korrekt gespeichert,
- Änderungen an Aufgaben- oder Kategorienreihenfolge brechen bestehende Zuordnungen nicht,
- Migration ist getestet,
- Export/Import ist getestet, sobald diese Funktionen freigegeben werden,
- Storage-Fehler führen nicht zu stillschweigendem Datenverlust.

## 20.4 Kriterien für PWA/Offline

- Installierbarkeit unter HTTPS,
- korrekte Icons und App-Metadaten,
- App-Shell offline verfügbar,
- nur freigegebene, vollständige Inhalte offline verfügbar,
- keine leeren Ersatzdaten für fehlende Lernpakete,
- kontrolliertes Update-Verhalten,
- keine fremden Cache-Daten löschen.

---

# 21. Nicht verhandelbare Umsetzungsregeln

Diese Regeln sind bei jeder künftigen Änderung zu beachten:

1. **Keine erfundenen Lernstände:** Keine Fortschrittswerte, Empfehlungen oder letzten Aktivitäten anzeigen, wenn keine echten Daten existieren.
2. **Keine unkritische Altübernahme:** Alte HTML-Logik und alte JSON-Inhalte sind nicht automatisch freigegeben.
3. **Stabile IDs:** Aufgaben, Kategorien und Lernmodule erhalten stabile IDs; Array-Positionen sind keine Identität.
4. **Erklärung nach jeder Antwort:** Richtige wie falsche Antworten erhalten eine verständliche Erklärung.
5. **Einmalige Leistung, einmalige Belohnung:** Wiederholungen dürfen nicht unbegrenzt XP und Erfolge erzeugen.
6. **Kompetenz vor Alter:** Alter ist Orientierung, der tatsächliche Kompetenzstand ist maßgeblich; in der Lernakademie zählt zusätzlich die Klassenstufe.
7. **Daten getrennt von UI:** Inhalte werden als versionierte, validierte Datenpakete verwaltet.
8. **Local-first:** Keine Benutzerkonten, Cloud oder externe Datentransfers ohne gesonderte Freigabe.
9. **Ein Profil:** Kein Mehrprofilmodus ohne ausdrückliche neue Entscheidung.
10. **Logo-Referenz beibehalten:** Das vom Nutzer gewählte Logo ist maßgeblich; Designänderungen daran benötigen Freigabe.
11. **Mobile First:** iPhone-Bedienung zuerst berücksichtigen, Tablet/Desktop jedoch mitprüfen.
12. **Keine Veröffentlichung ohne Prüfung:** Jeder neue Funktionsumfang erhält angemessene Tests und eine dokumentierte Abnahme.
13. **Keine stillen Architekturwechsel:** Technologie, Speicherstrategie, Navigation und Datenmodelle nicht ohne Dokumentation ändern.
14. **Änderungen nachvollziehbar halten:** Version, Änderungsdatum, betroffene Funktionen, Tests und offene Punkte dokumentieren.

---

# 22. Offene Abweichungen zur Master-Revision V1.0

Diese Punkte sind besonders wichtig, weil die aktuelle operative Lösung und das freigegebene Master-Dokument noch nicht vollständig übereinstimmen.

| Thema | Master-Revision V1.0 | Spätere operative Entscheidung / aktueller Stand | Erforderliche Maßnahme |
|---|---|---|---|
| Hauptnavigation | Home, Wissenswelten, Denkraum, Lernakademie, Aktuelles & Entdecken | Start, Wissen, Denken, Lernen, Profil | Master-Revision V1.1 harmonisieren; Position von Aktuelles festlegen. |
| Wissenskategorien | Acht alte Kategorien grundsätzlich fortführen | Sieben neu zugeschnittene, dynamische Kategorien | Kategorienmapping und Migration verbindlich in V1.1 übernehmen. |
| Rätsel-Reich | Bestandteil der alten Wissenswelten | Logik und Muster gehören in Denken; Faktenwissen bleibt in Wissen | Alle alten Inhalte klassifizieren und migrieren. |
| Entwicklungsreihenfolge | zuerst umfangreiche Stabilisierung des alten Systems, danach Architektur/Design | neue App-Hülle zuerst; alte App als Referenz, Inhalte/Funktionen geprüft migrieren | Roadmap in V1.1 an tatsächliche Strategie anpassen. |
| Profil | Im alten Master nicht als aktueller fünfter Hauptbereich ausgearbeitet | ein lokales Profil pro Installation als fünfter Hauptbereich | Profilregeln in Master V1.1 aufnehmen. |
| Aktuelles & Entdecken | eigener Hauptbereich | aktueller Navigationspunkt fehlt | Unterbereich von Wissen/Start oder eigener späterer Bereich entscheiden. |
| Speicher | IndexedDB für umfangreiche lokale Lerndaten | Profil derzeit localStorage; Lernspeicher noch nicht gebaut | IndexedDB erst für Lernstände einführen; Profil und Lerndaten trennen. |

Bis zur formalen Revision gilt für die aktuelle App-Hülle die später bestätigte Navigation und die sieben Wissenswelten als operative Arbeitsgrundlage. Die Konflikte bleiben dennoch sichtbar und müssen vor dem entsprechenden inhaltlichen Ausbau bereinigt werden.

---

# 23. Aktueller Projektstatus in Kurzform

| Themenfeld | Status | Einordnung |
|---|---|---|
| Produktziel Nexoria | **FREIGEGEBEN** | Wissens-, Lern- und Denkplattform für verschiedene Altersgruppen. |
| Navigation Start/Wissen/Denken/Lernen/Profil | **FREIGEGEBEN / UMGESETZT** | Alle fünf Bereiche sind in der Hülle vorhanden. |
| Responsive App-Hülle | **UMGESETZT / VISUELL VORLÄUFIG ABGENOMMEN** | iPhone-Screenshot durch Nutzer geprüft. Vollständige Geräteabnahme offen. |
| Nexoria-Logo | **GESTALTERISCH FREIGEGEBEN** | Vom Nutzer ausgewählte Version ist maßgebliche Referenz. |
| SVG-/PWA-Icons | **TECHNISCH VORHANDEN** | Rekonstruierte Assets liegen im Projekt. Offline-/Installationsprüfung offen. |
| Profil | **TEILWEISE UMGESETZT** | Name, Avatar, Theme und Textgröße lokal gespeichert. |
| Wissen | **PLATZHALTER** | Keine Inhalte oder Aufgaben integriert. |
| Denken | **PLATZHALTER** | Keine Rätsel oder Aufgaben integriert. |
| Lernen | **PLATZHALTER** | Keine Lernmodule integriert. |
| IndexedDB | **OFFEN** | Noch keine Lernstandsdatenbank. |
| Export/Import | **OFFEN** | Noch nicht implementiert. |
| Adaptives Lernen | **OFFEN** | Konzept vorhanden, Algorithmus nicht implementiert. |
| Spaced Repetition | **OFFEN** | Noch nicht implementiert. |
| Gamification | **OFFEN** | Keine XP/Level/Streaks in der neuen Hülle. |
| Content-Datenmodell | **OFFEN** | JSON-Ordner vorbereitet, Schema noch zu definieren. |
| GitHub Pages | **ERREICHBAR** | App wurde auf dem iPhone geöffnet. |
| GitHub Actions | **EINGERICHTET** | Vite-Build-/Deploy-Workflow vorhanden; CI-Stabilisierung offen. |
| PWA Offline | **TEILWEISE VORBEREITET** | Service Worker und Precache-Generator vorhanden; realer Offline-Test offen. |
| WCAG 2.2 AA | **ZIEL FREIGEGEBEN / OFFEN** | Keine vollständige Prüfung. |
| Content-Pipeline | **KONZEPT FREIGEGEBEN / OFFEN** | Erstellung und Freigabe zunächst außerhalb der App. |

---

# 24. Relevante Projektdateien und Dokumentationsbasis

Die folgenden Unterlagen wurden für diesen Statusabgleich verwendet:

1. `NEXORIA MASTER-REVISION V1.0.txt` – freigegebene formale Produkt- und Entwicklungsgrundlage.
2. `# Nexoria – Technisches Audit und priorisiertes Fehler-Backlog.txt` – Audit des alten HTML-/JSON-Stands.
3. `nexoria-app-shell-v0.1.0.zip` – Quellprojekt der neuen App-Hülle.
4. `nexoria-github-upload-v0.1.0.zip` – für das Repository vorbereitete Projektdateien und Workflow.
5. `docs/APP-SHELL-DECISIONS.md` – Entscheidungen der App-Hülle V0.1.
6. `docs/TESTPROTOKOLL-V0.1.0.md` – Quell- und Teiltests der Hülle.
7. `deploy-pages.yml` bzw. Repository-Datei `.github/workflows/deploy-pages.yml` – GitHub-Pages-Build und Deployment.
8. vom Nutzer ausgewählte Nexoria-Logo-Vorlage und daraus rekonstruierte SVG-/PNG-Assets.
9. Bestätigung des Nutzers, dass die neue Hülle auf dem iPhone ohne sichtbare Fehler dargestellt wird.

---

# 25. Nächster empfohlener Arbeitsschritt

Der nächste fachlich sinnvolle Schritt ist **nicht**, sofort große Inhaltsmengen zu importieren. Zuerst sollte die technische Hülle reproduzierbar gebaut und die lokale Profil-/Speicherbasis abgesichert werden.

Empfohlene unmittelbare Reihenfolge:

1. `package-lock.json` ergänzen und GitHub Actions auf reproduzierbare Installation umstellen.
2. erfolgreichen Vite-Build in GitHub Actions dokumentieren.
3. PWA-Installation sowie Offline- und Update-Verhalten am iPhone testen.
4. Profilfunktionen einschließlich lokaler Persistenz und Fehlerfällen abnehmen.
5. Master-Revision V1.1 mit Navigation, sieben Wissenswelten und Shell-first-Roadmap harmonisieren.
6. danach Inhaltsdatenmodell und erste echte Wissenswelt implementieren.

**Wichtig:** Die aktuelle Hülle ist visuell vorläufig abgenommen, aber noch keine vollständig geprüfte Produktionsversion der gesamten Lernplattform. Die nächsten Schritte bauen auf dem bestehenden Stand auf; sie sollen ihn nicht ohne Anlass neu gestalten oder die bestätigten Produktentscheidungen verändern.

---

**Ende der Projektdokumentation – Nexoria V1.0**
