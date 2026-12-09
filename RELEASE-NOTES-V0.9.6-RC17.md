# Nexoria V0.9.6-RC17 – Offene Punkte aus RC16

**Stand:** 09.12.2026  
**Basis:** RC16

## 1. Antwortlängen ausgeglichen

Bisher war die richtige Antwort in 44 % der 621 Auswahlaufgaben die längste. Bei zufälliger Verteilung wären es etwa 27 %. So ließ sich die Lösung oft ohne Wissen erraten.

- In 183 Aufgaben habe ich Ablenker verlängert. Wo die Lösung unnötig ausführlich war, habe ich sie gestrafft. Jeder geänderte Ablenker bleibt eindeutig falsch.
- Wo der Lösungstext geändert wurde, habe ich Erklärung und Hinweise gegengeprüft. Sie passen weiterhin.
- **Ergebnis:**
  - Die richtige Antwort ist jetzt in 22 % der Aufgaben die längste.
  - Sie ist nur in 10 % die kürzeste; es gibt also keinen umgekehrten Bias.
- **Neue Tests in `tests/test_rc16_editorial_review.py`:**
  - Die Lösung darf nicht häufiger die längste sein, als der Zufall erwarten lässt.
  - Die Lösung darf nicht in mehr als 25 % der Aufgaben die kürzeste sein.
- `contentVersion` und `reviewedAt` der geänderten Aufgaben sind aktualisiert.
- Eine Korrektur betraf meinen eigenen ersten Entwurf: In einer Werturteil-Aufgabe hatte ich mit „drei große Spielplätze“ selbst ein wertendes Wort in einen Ablenker gebracht. Ich habe es vor der Auslieferung entfernt.

## 2. Geräte- und Offline-Test (Emulation)

Getestet habe ich mit Playwright in Chromium mit diesen Geräteprofilen: iPhone 13, iPhone SE, iPad hochkant und iPad quer.

- Alle Hauptseiten haben kein horizontales Scrollen.
- Die Touch-Ziele der Navigation sind mindestens 44 px groß.
- Eine Aufgabe in einer Wissenswelt lässt sich beantworten, ein Denkbereich lässt sich starten.
- Es gab keine Konsolenfehler.
- **Offline:** Der Service Worker ist aktiv. Ohne Netz starten die App und Wissenswelten, auch eine, die vorher nie geöffnet wurde.
- Skript: `docs/verification/RC17/werkzeuge/geraete-und-offline-test.cjs`.

**Grenze:** Das ist eine Emulation in Chromium. Safari/WebKit war in der Umgebung nicht verfügbar. Ein Test auf echten Apple-Geräten und die PWA-Installation bleiben offen.

## 3. Barrierefreiheit

Mit axe-core habe ich die WCAG-Regeln 2.0, 2.1 und 2.2 der Stufen A und AA geprüft:
- alle Hauptseiten sowie eine Wissenswelt und einen Denkbereich;
- im hellen und im dunklen Design;
- auf Desktop und Mobil.

Behoben:
- **Kontrast im hellen Design:**
  - Haupt-Buttons hatten 3,5:1, jetzt 5,9:1.
  - Akzent- und Hilfstexte hatten 4,3 bzw. 4,4:1, jetzt über 5:1.
  - Der „Zurücksetzen“-Button und Fehlermeldungen hatten 2,4:1, jetzt 6,5:1.
- **Logo-Button:** Der Name für Screenreader stimmte nicht mit dem sichtbaren Text überein. Jetzt liest der Screenreader den sichtbaren Text vor, ergänzt um „zur Startseite“.

Ergebnis: 0 Verstöße. Skript: `docs/verification/RC17/werkzeuge/barrierefreiheit-axe.cjs`.

**Grenze:** Automatische Tests finden nur einen Teil möglicher Barrieren. Eine manuelle Prüfung mit Screenreader und Tastatur bleibt offen.

## 4. Quellenlinks – nicht prüfbar

Ich habe versucht, alle 346 Quellen-URLs abzurufen. Es gab zwei Wege; beide scheiterten:
- **Direkter Abruf:** Die Cloud-Umgebung hat die 114 betroffenen Websites durch ihre Netzwerkregeln blockiert.
- **Web-Abruf:** Auch dieser erreichte keine der Seiten.

Es liegt also kein Ergebnis zu den Links selbst vor. Für die Prüfung muss der Netzzugang der Umgebung für diese Websites freigegeben werden.

## 5. Weiterhin offen

- Quellenlinks prüfen (Netzwerkfreigabe nötig).
- Test auf echten Geräten mit Safari, PWA-Installation, manuelle Screenreader-Prüfung.
- GitHub-Actions-Lauf nach dem Hochladen bestätigen.
- Tab „Lernen“: Inhalte folgen später; das ist bewusst so.

Prüfprotokolle: `docs/verification/RC17/`.
