"""Lerneinheit „Deutsch · Klasse 4 · Die vier Fälle“ (RC25).

Aufruf: python3 build_unit_faelle.py <repo-root>
Grundlage: Rahmenlehrplan Berlin-Brandenburg, Teil C Deutsch, Niveaustufe C (Fachbegriffe: Fall – Nominativ,
Genitiv, Dativ, Akkusativ). Die Fälle werden – wie im Schulbuch – über Fragen mit dem Verb ermittelt.
Fallbestimmung nur bei vom Verb (bzw. beim Genitiv vom Nomen) abhängigen Wortgruppen, nicht nach Präpositionen.
"""
import sys

from learning_lib import Unit, grammis

KASUS = grammis('Kasus', 6915)
SUBJEKT = grammis('Subjekt', 6875)
OBJEKTE = grammis('Objekte', 6876)
F = ['Nominativ', 'Genitiv', 'Dativ', 'Akkusativ']

u = Unit('deutsch-4-faelle', 'deutsch.faelle', 'deutsch.kasus')

# ── Fragen und Überblick ───────────────────────────────────────────────────────────────────────────────
O_FRAGE = 'Den Fall eines Nomens mit der passenden Frage bestimmen.'
u.matching('frage-zuordnen', 'fragen', 'fragen', 'easy', 'Ordne jedem Fall die passende Frage zu.',
           [('Nominativ', 'Wer oder was?'), ('Genitiv', 'Wessen?'), ('Dativ', 'Wem?'), ('Akkusativ', 'Wen oder was?')],
           'Nominativ: Wer oder was? Genitiv: Wessen? Dativ: Wem? Akkusativ: Wen oder was?',
           'Die Fragen zu den vier Fällen kennen.',
           ['Zwei Fragen enden auf „oder was?“.', '„Wem?“ und „Wen?“ klingen ähnlich: Wem? gehört zum Dativ.'], [KASUS])
u.matching('nummer-zuordnen', 'fragen', 'fragen', 'easy', 'Ordne jedem Fall seinen Fachbegriff zu.',
           [('1. Fall', 'Nominativ'), ('2. Fall', 'Genitiv'), ('3. Fall', 'Dativ'), ('4. Fall', 'Akkusativ')],
           'Die Reihenfolge lautet: 1. Fall Nominativ, 2. Fall Genitiv, 3. Fall Dativ, 4. Fall Akkusativ.',
           'Die Fachbegriffe der Fälle ihrer Nummer zuordnen.',
           ['Der 1. Fall ist die Form, die im Wörterbuch steht.', 'Der Akkusativ ist der letzte Fall.'], [KASUS])
u.ordering('reihenfolge-hund', 'fragen', 'formen', 'medium',
           'Bringe die Formen von „der Hund“ in die Reihenfolge der Fälle: vom 1. bis zum 4. Fall.',
           ['der Hund', 'des Hundes', 'dem Hund', 'den Hund'],
           '1. Fall: der Hund (Wer oder was?), 2. Fall: des Hundes (Wessen?), 3. Fall: dem Hund (Wem?), 4. Fall: den Hund (Wen oder was?).',
           'Die Formen eines Nomens den vier Fällen zuordnen.',
           ['Der 1. Fall ist die Form aus dem Wörterbuch.', 'Beim 2. Fall bekommt „Hund“ ein -es am Ende.'], [KASUS])
u.sc('frage-wem', 'fragen', 'fragen', 'easy', 'Nach welchem Fall fragst du mit „Wem?“?', F, 'Dativ',
     'Mit „Wem?“ fragst du nach dem Dativ, dem 3. Fall: Wem gehört der Ball? – dem Jungen.', O_FRAGE,
     ['Es ist der 3. Fall.', 'Bei „Wen oder was?“ wäre es der Akkusativ.'], [KASUS])
u.sc('frage-wessen', 'fragen', 'fragen', 'easy', 'Nach welchem Fall fragst du mit „Wessen?“?', F, 'Genitiv',
     'Mit „Wessen?“ fragst du nach dem Genitiv, dem 2. Fall: Wessen Tasche ist das? – die Tasche des Lehrers.', O_FRAGE,
     ['Es ist der 2. Fall.', '„Wessen“ fragt danach, zu wem etwas gehört.'], [KASUS])
u.sc('frage-akkusativ', 'fragen', 'fragen', 'easy', 'Welche Frage gehört zum Akkusativ?',
     ['Wer oder was?', 'Wessen?', 'Wem?', 'Wen oder was?'], 'Wen oder was?',
     'Zum Akkusativ, dem 4. Fall, gehört die Frage „Wen oder was?“. „Wer oder was?“ gehört zum Nominativ.', O_FRAGE,
     ['Der Akkusativ ist der 4. Fall.', 'Achte auf den Unterschied zwischen „Wer“ und „Wen“.'], [KASUS])
u.sa('name-akkusativ', 'fragen', 'fachbegriffe', 'easy', 'Wie heißt der 4. Fall mit seinem Fachbegriff?', 'Akkusativ', [],
     'Der 4. Fall heißt Akkusativ. Du fragst nach ihm mit „Wen oder was?“.', 'Die Fachbegriffe der Fälle kennen.',
     ['Der Fachbegriff beginnt mit A.', 'Er wird mit zwei k geschrieben.'], [KASUS])
u.sa('name-nominativ', 'fragen', 'fachbegriffe', 'easy', 'Wie heißt der 1. Fall mit seinem Fachbegriff?', 'Nominativ', [],
     'Der 1. Fall heißt Nominativ. Du fragst nach ihm mit „Wer oder was?“.', 'Die Fachbegriffe der Fälle kennen.',
     ['Der Fachbegriff beginnt mit N.', 'In diesem Fall steht das Nomen im Wörterbuch.'], [KASUS])
u.sa('anzahl-faelle', 'fragen', 'fachbegriffe', 'easy', 'Wie viele Fälle gibt es im Deutschen? Schreibe die Zahl.', '4', ['vier'],
     'Es gibt vier Fälle: Nominativ, Genitiv, Dativ und Akkusativ.', 'Die vier Fälle kennen.',
     ['Zähle die Fragen: Wer oder was? Wessen? Wem? Wen oder was?', 'Zu jedem Fall gehört eine Frage.'], [KASUS])
u.sc('wie-bestimmen', 'fragen', 'fragen', 'medium', 'Wie findest du heraus, in welchem Fall ein Nomen in einem Satz steht?',
     ['Ich frage mit dem Verb nach dem Nomen.', 'Ich zähle die Buchstaben des Nomens.',
      'Ich schaue, ob das Nomen vorne steht.', 'Ich prüfe, ob es großgeschrieben ist.'],
     'Ich frage mit dem Verb nach dem Nomen.',
     'Du bildest eine Frage mit dem Verb des Satzes: „Ich helfe der Oma.“ – Wem helfe ich? Das Fragewort „Wem“ zeigt: Dativ.',
     'Den Fall mit einer Frage zum Verb ermitteln.',
     ['Denke an die vier Fragen: Wer oder was? Wessen? Wem? Wen oder was?', 'Nomen werden immer großgeschrieben. Das hilft hier nicht.'], [KASUS])
u.sc('frage-bilden-oma', 'fragen', 'fragen', 'medium',
     'Mit welcher Frage findest du den Fall von „der Oma“? „Ich helfe der Oma.“',
     ['Wem helfe ich?', 'Wen helfe ich?', 'Wer hilft?', 'Wessen Oma?'], 'Wem helfe ich?',
     '„Wem helfe ich? – der Oma.“ Die Frage mit „Wem?“ passt, also steht „der Oma“ im Dativ. „Wen helfe ich?“ ist kein richtiges Deutsch.',
     'Eine passende Frage mit dem Verb bilden.',
     ['Setze jede Frage in Gedanken mit dem Verb „helfen“ zusammen.', 'Man hilft „jemandem“, nicht „jemanden“.'], [KASUS, OBJEKTE])
u.matching('formen-ball', 'fragen', 'formen', 'medium', 'Ordne jeder Form von „der Ball“ den passenden Fall zu.',
           [('der Ball', 'Nominativ'), ('des Balles', 'Genitiv'), ('dem Ball', 'Dativ'), ('den Ball', 'Akkusativ')],
           'der Ball (Wer oder was?), des Balles (Wessen?), dem Ball (Wem?), den Ball (Wen oder was?). Beim Genitiv ist auch „des Balls“ richtig.',
           'Die Formen eines männlichen Nomens den Fällen zuordnen.',
           ['Achte auf den Artikel: der, des, dem, den.', 'Nur im Genitiv verändert sich auch das Nomen selbst.'], [KASUS])
u.matching('satz-fall', 'fragen', 'fall-bestimmen', 'medium',
           'Ordne jedem Satz den Fall der Wortgruppe in Klammern zu.',
           [('Ich sehe den Mond. (den Mond)', 'Akkusativ'), ('Ich helfe dem Kind. (dem Kind)', 'Dativ'),
            ('Der Mond scheint hell. (Der Mond)', 'Nominativ'), ('Das Licht des Mondes ist hell. (des Mondes)', 'Genitiv')],
           'Wen oder was sehe ich? – den Mond (Akkusativ). Wem helfe ich? – dem Kind (Dativ). Wer oder was scheint? – der Mond (Nominativ). Wessen Licht? – des Mondes (Genitiv).',
           'Den Fall von Wortgruppen in verschiedenen Sätzen bestimmen.',
           ['Bilde zu jedem Satz eine Frage mit dem Verb.', 'Beim Genitiv fragst du: Wessen Licht?'], [KASUS, OBJEKTE])

# ── Nominativ ──────────────────────────────────────────────────────────────────────────────────────────
O_NOM = 'Den Nominativ mit der Frage „Wer oder was?“ erkennen und bilden.'
u.sc('nom-hund', 'nominativ', 'fall-bestimmen', 'easy', 'In welchem Fall steht „der Hund“? „Der Hund bellt laut.“', F, 'Nominativ',
     'Wer oder was bellt laut? – der Hund. Die Frage „Wer oder was?“ zeigt den Nominativ.', O_NOM,
     ['Frage mit dem Verb „bellt“.', 'Wer oder was bellt?'], [KASUS, SUBJEKT])
u.sc('nom-amsel', 'nominativ', 'fall-bestimmen', 'easy', 'Welche Wortgruppe steht im Nominativ? „Am Abend singt die Amsel ein Lied.“',
     ['Am Abend', 'die Amsel', 'ein Lied', 'singt'], 'die Amsel',
     'Wer oder was singt ein Lied? – die Amsel. „ein Lied“ antwortet auf „Wen oder was singt die Amsel?“ und steht im Akkusativ.', O_NOM,
     ['Frage: Wer oder was singt?', '„singt“ ist das Verb, kein Nomen.'], [KASUS, SUBJEKT])
u.sa('nom-baecker', 'nominativ', 'fall-bilden', 'easy',
     '„Der Bäcker backt Brötchen.“ Wer oder was backt Brötchen? Schreibe die Wortgruppe mit Artikel.', 'der Bäcker', [],
     'Wer oder was backt Brötchen? – der Bäcker. „der Bäcker“ steht im Nominativ.', O_NOM,
     ['Die Antwort steht am Satzanfang.', 'Schreibe den Artikel mit.'], [KASUS, SUBJEKT])
u.sa('nom-ball', 'nominativ', 'fall-bilden', 'easy', 'Setze den bestimmten Artikel im Nominativ ein: ___ Ball rollt über die Straße.', 'der', [],
     'Wer oder was rollt? – der Ball. „Ball“ ist männlich, im Nominativ heißt der Artikel „der“.', O_NOM,
     ['Wie heißt der Ball im Wörterbuch?', 'Der bestimmte Artikel ist der, die oder das.'], [KASUS])
u.sa('nom-sonne', 'nominativ', 'fall-bilden', 'easy', 'Setze den bestimmten Artikel im Nominativ ein: ___ Sonne scheint warm.', 'die', [],
     'Wer oder was scheint? – die Sonne. „Sonne“ ist weiblich, im Nominativ heißt der Artikel „die“.', O_NOM,
     ['Sag laut: der, die oder das Sonne?', 'Der Nominativ ist die Wörterbuchform.'], [KASUS])
u.sa('nom-kinder', 'nominativ', 'fall-bilden', 'easy', 'Setze den bestimmten Artikel im Nominativ ein: ___ Kinder lachen laut.', 'die', [],
     'Wer oder was lacht? – die Kinder. In der Mehrzahl heißt der Artikel im Nominativ immer „die“.', O_NOM,
     ['„Kinder“ ist Mehrzahl.', 'In der Mehrzahl gibt es im Nominativ nur einen Artikel.'], [KASUS])
u.sc('nom-pferd', 'nominativ', 'fall-bestimmen', 'medium', 'In welchem Fall steht „das Pferd“? „Das Pferd frisst Heu.“', F, 'Nominativ',
     'Wer oder was frisst Heu? – das Pferd. Achtung: „das Pferd“ sieht im Akkusativ genauso aus. Erst die Frage zeigt den Fall.', O_NOM,
     ['Der Artikel „das“ allein verrät den Fall nicht.', 'Frage: Wer oder was frisst?'], [KASUS, SUBJEKT])
u.sc('nom-frage-kinder', 'nominativ', 'fragen', 'easy', 'Mit welcher Frage findest du „die Kinder“? „Die Kinder spielen im Hof.“',
     ['Wer spielt im Hof?', 'Wo spielen die Kinder?', 'Wen sehen die Kinder?', 'Wessen Hof ist das?'], 'Wer spielt im Hof?',
     'Wer spielt im Hof? – die Kinder. Die Frage „Wer?“ gehört zum Nominativ.', O_NOM,
     ['Die Frage muss das Verb „spielen“ enthalten.', 'Die Antwort soll „die Kinder“ sein.'], [KASUS, SUBJEKT])
u.sc('nom-papa', 'nominativ', 'fall-bestimmen', 'hard', 'Was steht im Nominativ? „Den Schlüssel hat Papa gefunden.“',
     ['Den Schlüssel', 'Papa', 'hat', 'gefunden'], 'Papa',
     'Wer hat den Schlüssel gefunden? – Papa. „Den Schlüssel“ steht zwar vorne, antwortet aber auf „Wen oder was hat Papa gefunden?“ und steht im Akkusativ.', O_NOM,
     ['Der Nominativ steht nicht immer am Satzanfang.', 'Frage: Wer hat gefunden?'], [KASUS, SUBJEKT])
u.sc('nom-fisch', 'nominativ', 'fall-bilden', 'easy', 'Welcher Artikel passt? „___ Fisch schwimmt im Teich.“', ['Der', 'Des', 'Dem', 'Den'], 'Der',
     'Wer oder was schwimmt? – der Fisch. Im Nominativ heißt der Artikel bei männlichen Nomen „der“.', O_NOM,
     ['Frage: Wer oder was schwimmt?', 'Nimm die Form aus dem Wörterbuch.'], [KASUS])
u.matching('nom-hahn', 'nominativ', 'fragen', 'easy',
           'Lies: „Der Hahn kräht, die Glocke läutet und das Baby lacht.“ Ordne jeder Frage die Antwort im Nominativ zu.',
           [('Wer kräht?', 'der Hahn'), ('Was läutet?', 'die Glocke'), ('Wer lacht?', 'das Baby')],
           'Wer kräht? – der Hahn. Was läutet? – die Glocke. Wer lacht? – das Baby. Alle drei stehen im Nominativ.', O_NOM,
           ['Lies jede Frage zusammen mit dem Satz.', 'Nach Menschen und Tieren fragst du mit „Wer?“, nach Dingen mit „Was?“.'], [KASUS])
u.sc('nom-lehrerin', 'nominativ', 'fall-bestimmen', 'medium', 'In welchem Fall steht „Die Lehrerin“? „Die Lehrerin erklärt die Aufgabe.“', F, 'Nominativ',
     'Wer erklärt die Aufgabe? – die Lehrerin: Nominativ. „die Aufgabe“ antwortet auf „Wen oder was erklärt die Lehrerin?“ und steht im Akkusativ.', O_NOM,
     ['Beide Nomen haben den Artikel „die“.', 'Frage: Wer erklärt?'], [KASUS, SUBJEKT])

# ── Genitiv ────────────────────────────────────────────────────────────────────────────────────────────
O_GEN = 'Den Genitiv mit der Frage „Wessen?“ erkennen und bilden.'
u.sc('gen-lehrer', 'genitiv', 'fall-bestimmen', 'easy', 'In welchem Fall steht „des Lehrers“? „Das ist die Tasche des Lehrers.“', F, 'Genitiv',
     'Wessen Tasche ist das? – die Tasche des Lehrers. Die Frage „Wessen?“ zeigt den Genitiv.', O_GEN,
     ['Frage: Wessen Tasche?', 'Der Artikel „des“ gibt es nur im Genitiv.'], [KASUS])
u.sa('gen-bruder', 'genitiv', 'fragen', 'easy', 'Wessen Fahrrad ist das? „Das ist das Fahrrad meines Bruders.“', 'meines Bruders', [],
     'Wessen Fahrrad? – das Fahrrad meines Bruders. „meines Bruders“ steht im Genitiv.', O_GEN,
     ['Die Antwort steht am Satzende.', 'Sie besteht aus zwei Wörtern.'], [KASUS])
u.sa('gen-haus', 'genitiv', 'fall-bilden', 'easy', 'Setze den Artikel im Genitiv ein: Das Dach ___ Hauses ist rot.', 'des', [],
     'Wessen Dach? – das Dach des Hauses. Bei männlichen und sächlichen Nomen heißt der Artikel im Genitiv „des“.', O_GEN,
     ['„Haus“ ist sächlich: das Haus.', 'Das Nomen hat schon die Genitiv-Endung -es.'], [KASUS])
u.sa('gen-blume', 'genitiv', 'fall-bilden', 'medium', 'Setze den Artikel im Genitiv ein: Die Farbe ___ Blume ist gelb.', 'der', [],
     'Wessen Farbe? – die Farbe der Blume. Bei weiblichen Nomen heißt der Artikel im Genitiv „der“.', O_GEN,
     ['„Blume“ ist weiblich: die Blume.', 'Bei weiblichen Nomen heißt es im Genitiv nicht „des“.'], [KASUS])
u.sc('gen-form-hund', 'genitiv', 'formen', 'easy', 'Welche Form ist der Genitiv von „der Hund“?',
     ['des Hundes', 'dem Hund', 'den Hund', 'der Hund'], 'des Hundes',
     'Genitiv: des Hundes (Wessen Napf? – der Napf des Hundes). „dem Hund“ ist Dativ, „den Hund“ ist Akkusativ.', O_GEN,
     ['Im Genitiv bekommt „Hund“ eine Endung.', 'Der Artikel im Genitiv ist bei männlichen Nomen „des“.'], [KASUS])
u.sc('gen-satz', 'genitiv', 'fall-bestimmen', 'medium', 'Welcher Satz enthält einen Genitiv?',
     ['Das ist der Ball des Jungen.', 'Ich gebe dem Jungen den Ball.', 'Der Junge wirft den Ball.', 'Den Ball fängt der Junge.'],
     'Das ist der Ball des Jungen.',
     'Wessen Ball? – der Ball des Jungen. Das ist ein Genitiv. In den anderen Sätzen findest du Nominativ, Dativ und Akkusativ.', O_GEN,
     ['Suche den Satz, in dem du mit „Wessen?“ fragen kannst.', 'Achte auf den Artikel „des“.'], [KASUS])
u.matching('gen-formen', 'genitiv', 'formen', 'medium', 'Ordne jedem Nomen seine Form im Genitiv zu.',
           [('der Baum', 'des Baumes'), ('die Tür', 'der Tür'), ('das Buch', 'des Buches'), ('die Maus', 'der Maus')],
           'Männlich und sächlich: des Baumes, des Buches (mit -es). Weiblich: der Tür, der Maus (ohne Endung).', O_GEN,
           ['Weibliche Nomen bekommen im Genitiv den Artikel „der“.', 'Männliche und sächliche Nomen bekommen „des“ und oft -es.'], [KASUS])
u.sc('gen-maedchen', 'genitiv', 'fall-bilden', 'medium', 'Welcher Artikel fehlt? „Die Jacke ___ Mädchens hängt am Haken.“',
     ['des', 'dem', 'den', 'das'], 'des',
     'Wessen Jacke? – die Jacke des Mädchens. „Mädchen“ ist sächlich, im Genitiv heißt der Artikel „des“ und das Nomen bekommt ein -s.', O_GEN,
     ['Frage: Wessen Jacke?', 'Achte auf das -s am Ende von „Mädchens“.'], [KASUS])
u.sa('gen-hase', 'genitiv', 'fragen', 'medium', 'Wessen Ohren sind lang? „Die Ohren des Hasen sind lang.“', 'des Hasen', [],
     'Wessen Ohren? – die Ohren des Hasen. „des Hasen“ ist Genitiv. Bei manchen Nomen wie „Hase“ endet der Genitiv auf -n.', O_GEN,
     ['Die Antwort hat zwei Wörter.', 'Sie beginnt mit „des“.'], [KASUS])
u.sc('gen-katze', 'genitiv', 'fall-bestimmen', 'hard', 'In welchem Fall steht „der Katze“? „Der Napf der Katze ist leer.“', F, 'Genitiv',
     'Wessen Napf ist leer? – der Napf der Katze: Genitiv. „der Katze“ könnte auch Dativ sein. Erst die Frage „Wessen?“ zeigt den Fall.', O_GEN,
     ['„der Katze“ sieht im Dativ und im Genitiv gleich aus.', 'Frage: Wessen Napf?'], [KASUS])
u.sc('gen-bedeutung', 'genitiv', 'fragen', 'easy', 'Was zeigt der Genitiv oft an?',
     ['zu wem etwas gehört', 'wann etwas passiert', 'wo etwas passiert', 'wie etwas passiert'], 'zu wem etwas gehört',
     'Der Genitiv zeigt oft, zu wem etwas gehört: das Fahrrad des Jungen, die Tasche der Lehrerin.', O_GEN,
     ['Denke an „Wessen Fahrrad?“.', 'Die Antwort hat etwas mit Besitz zu tun.'], [KASUS])
u.sa('gen-vater', 'genitiv', 'fall-bilden', 'medium', 'Bilde den Genitiv von „der Vater“: Das ist das Auto ___.', 'des Vaters', [],
     'Wessen Auto? – das Auto des Vaters. Im Genitiv: Artikel „des“ und -s am Nomen.', O_GEN,
     ['Der Artikel ändert sich von „der“ zu „des“.', 'Auch „Vater“ bekommt eine Endung.'], [KASUS])
u.sc('gen-weg', 'genitiv', 'fall-bestimmen', 'medium', 'In welchem Fall steht „des Weges“? „Am Rand des Weges wachsen Blumen.“', F, 'Genitiv',
     'Wessen Rand? – der Rand des Weges. „des Weges“ steht im Genitiv.', O_GEN,
     ['Frage: Wessen Rand?', 'Der Artikel „des“ kommt nur im Genitiv vor.'], [KASUS])

# ── Dativ ──────────────────────────────────────────────────────────────────────────────────────────────
O_DAT = 'Den Dativ mit der Frage „Wem?“ erkennen und bilden.'
u.sc('dat-hund', 'dativ', 'fall-bestimmen', 'easy', 'In welchem Fall steht „dem Hund“? „Lena gibt dem Hund einen Knochen.“', F, 'Dativ',
     'Wem gibt Lena einen Knochen? – dem Hund. Die Frage „Wem?“ zeigt den Dativ.', O_DAT,
     ['Frage: Wem gibt Lena etwas?', 'Der Artikel „dem“ ist typisch für den Dativ.'], [KASUS, OBJEKTE])
u.sa('dat-oma', 'dativ', 'fragen', 'easy', 'Wem hilft Tim? „Tim hilft seiner Oma.“', 'seiner Oma', [],
     'Wem hilft Tim? – seiner Oma. „seiner Oma“ steht im Dativ.', O_DAT,
     ['Die Antwort steht am Satzende.', 'Schreibe beide Wörter.'], [KASUS, OBJEKTE])
u.sa('dat-lehrer', 'dativ', 'fall-bilden', 'easy', 'Setze den Artikel im Dativ ein: Ich danke ___ Lehrer.', 'dem', [],
     'Wem danke ich? – dem Lehrer. „Lehrer“ ist männlich, im Dativ heißt der Artikel „dem“.', O_DAT,
     ['Man dankt „jemandem“.', 'Frage: Wem danke ich?'], [KASUS, OBJEKTE])
u.sa('dat-lehrerin', 'dativ', 'fall-bilden', 'medium', 'Setze den Artikel im Dativ ein: Das Buch gehört ___ Lehrerin.', 'der', [],
     'Wem gehört das Buch? – der Lehrerin. Bei weiblichen Nomen heißt der Artikel im Dativ „der“.', O_DAT,
     ['„Lehrerin“ ist weiblich.', 'Bei weiblichen Nomen heißt es im Dativ nicht „dem“.'], [KASUS, OBJEKTE])
u.sa('dat-kind', 'dativ', 'fall-bilden', 'easy', 'Setze den Artikel im Dativ ein: Wir schenken ___ Kind einen Ball.', 'dem', [],
     'Wem schenken wir einen Ball? – dem Kind. Bei sächlichen Nomen heißt der Artikel im Dativ „dem“.', O_DAT,
     ['„Kind“ ist sächlich: das Kind.', 'Frage: Wem schenken wir etwas?'], [KASUS, OBJEKTE])
u.sc('dat-form-katze', 'dativ', 'formen', 'medium', 'Welche Form ist der Dativ von „die Katze“?',
     ['der Katze', 'die Katze', 'den Katze', 'dem Katze'], 'der Katze',
     'Dativ: der Katze (Wem gibst du Futter? – der Katze). Bei weiblichen Nomen ändert sich nur der Artikel: die → der.', O_DAT,
     ['„Katze“ ist weiblich.', '„dem“ steht nur vor männlichen und sächlichen Nomen.'], [KASUS])
u.sc('dat-frage-freund', 'dativ', 'fragen', 'medium', 'Welche Frage passt zu „dem Freund“? „Paul schreibt dem Freund einen Brief.“',
     ['Wem schreibt Paul?', 'Wen schreibt Paul?', 'Wer schreibt?', 'Was schreibt Paul?'], 'Wem schreibt Paul?',
     'Wem schreibt Paul einen Brief? – dem Freund (Dativ). Nach „einen Brief“ fragst du mit „Was schreibt Paul?“.', O_DAT,
     ['Die Antwort soll „dem Freund“ sein.', 'Der Artikel „dem“ passt zur Frage „Wem?“.'], [KASUS, OBJEKTE])
u.matching('dat-formen', 'dativ', 'formen', 'medium', 'Ordne jedem Nomen seine Form im Dativ zu.',
           [('der Vater', 'dem Vater'), ('die Mutter', 'der Mutter'), ('das Baby', 'dem Baby'), ('die Kinder', 'den Kindern')],
           'Dativ: dem Vater, der Mutter, dem Baby, den Kindern. In der Mehrzahl heißt der Artikel „den“, und das Nomen bekommt oft ein -n.', O_DAT,
           ['Männlich und sächlich: „dem“. Weiblich: „der“.', 'In der Mehrzahl endet das Nomen im Dativ oft auf -n.'], [KASUS])
u.sa('dat-kindern', 'dativ', 'formen', 'hard', 'Setze „Kind“ in der Mehrzahl im Dativ ein: Der Lehrer hilft den ___.', 'Kindern', [],
     'Wem hilft der Lehrer? – den Kindern. In der Mehrzahl bekommt das Nomen im Dativ ein -n: die Kinder → den Kindern.', O_DAT,
     ['Die Mehrzahl von „Kind“ ist „Kinder“.', 'Im Dativ Mehrzahl kommt noch ein -n dazu.'], [KASUS])
u.sc('dat-richtig', 'dativ', 'fall-bilden', 'easy', 'Welcher Satz ist richtig? Achte auf den Dativ nach „helfen“.',
     ['Ich helfe dem Mann.', 'Ich helfe den Mann.', 'Ich helfe der Mann.', 'Ich helfe des Mann.'], 'Ich helfe dem Mann.',
     'Man hilft „jemandem“: Wem helfe ich? – dem Mann. „helfen“ verlangt den Dativ.', O_DAT,
     ['Frage: Wem helfe ich?', 'Nach „helfen“ steht der Dativ.'], [KASUS, OBJEKTE])
u.sc('dat-nachbarin', 'dativ', 'fall-bestimmen', 'hard', 'In welchem Fall steht „der Nachbarin“? „Wir winken der Nachbarin.“', F, 'Dativ',
     'Wem winken wir? – der Nachbarin: Dativ. „der Nachbarin“ könnte auch Genitiv sein, aber die Frage „Wem?“ passt.', O_DAT,
     ['Frage mit dem Verb: Wem winken wir?', 'Der Artikel „der“ allein verrät den Fall nicht.'], [KASUS, OBJEKTE])
u.sc('dat-schwester', 'dativ', 'fall-bestimmen', 'medium', 'Welche Wortgruppe steht im Dativ? „Mama schenkt meiner Schwester ein Fahrrad.“',
     ['Mama', 'meiner Schwester', 'ein Fahrrad', 'schenkt'], 'meiner Schwester',
     'Wem schenkt Mama ein Fahrrad? – meiner Schwester (Dativ). „ein Fahrrad“ antwortet auf „Wen oder was?“ (Akkusativ).', O_DAT,
     ['Frage: Wem schenkt Mama etwas?', 'Nach dem Geschenk fragst du mit „Was?“.'], [KASUS, OBJEKTE])
u.sa('dat-maedchen', 'dativ', 'fragen', 'easy', 'Wem gehört der Ball? „Der Ball gehört dem Mädchen.“', 'dem Mädchen', [],
     'Wem gehört der Ball? – dem Mädchen. „dem Mädchen“ steht im Dativ.', O_DAT,
     ['Die Antwort steht am Satzende.', 'Schreibe den Artikel mit.'], [KASUS, OBJEKTE])

# ── Akkusativ ──────────────────────────────────────────────────────────────────────────────────────────
O_AKK = 'Den Akkusativ mit der Frage „Wen oder was?“ erkennen und bilden.'
u.sc('akk-ball', 'akkusativ', 'fall-bestimmen', 'easy', 'In welchem Fall steht „den Ball“? „Ole wirft den Ball.“', F, 'Akkusativ',
     'Wen oder was wirft Ole? – den Ball. Die Frage „Wen oder was?“ zeigt den Akkusativ.', O_AKK,
     ['Frage: Wen oder was wirft Ole?', 'Der Artikel „den“ passt zum Akkusativ.'], [KASUS, OBJEKTE])
u.sa('akk-schluessel', 'akkusativ', 'fragen', 'easy', 'Wen oder was sucht Mia? „Mia sucht ihren Schlüssel.“', 'ihren Schlüssel', [],
     'Wen oder was sucht Mia? – ihren Schlüssel. „ihren Schlüssel“ steht im Akkusativ.', O_AKK,
     ['Die Antwort steht am Satzende.', 'Schreibe beide Wörter.'], [KASUS, OBJEKTE])
u.sa('akk-hund', 'akkusativ', 'fall-bilden', 'easy', 'Setze den Artikel im Akkusativ ein: Ich sehe ___ Hund.', 'den', [],
     'Wen oder was sehe ich? – den Hund. Bei männlichen Nomen heißt der Artikel im Akkusativ „den“.', O_AKK,
     ['„Hund“ ist männlich.', 'Frage: Wen sehe ich?'], [KASUS, OBJEKTE])
u.sa('akk-fahrrad', 'akkusativ', 'fall-bilden', 'medium', 'Setze den Artikel im Akkusativ ein: Papa repariert ___ Fahrrad.', 'das', [],
     'Wen oder was repariert Papa? – das Fahrrad. Bei sächlichen Nomen heißt der Artikel im Akkusativ „das“, genau wie im Nominativ.', O_AKK,
     ['„Fahrrad“ ist sächlich.', 'Bei sächlichen Nomen ändert sich der Artikel im Akkusativ nicht.'], [KASUS, OBJEKTE])
u.sc('akk-maus', 'akkusativ', 'fall-bestimmen', 'hard', 'In welchem Fall steht „die Maus“? „Die Katze fängt die Maus.“', F, 'Akkusativ',
     'Wen oder was fängt die Katze? – die Maus: Akkusativ. „Die Katze“ antwortet auf „Wer fängt?“ und steht im Nominativ. Beide haben den Artikel „die“.', O_AKK,
     ['Wer fängt hier wen?', 'Frage: Wen oder was fängt die Katze?'], [KASUS, OBJEKTE])
u.sc('akk-kuchen', 'akkusativ', 'fall-bilden', 'medium', 'Welcher Satz ist richtig gebildet: Wen oder was kauft Tim?',
     ['Tim kauft einen Kuchen.', 'Tim kauft einem Kuchen.', 'Tim kauft ein Kuchen.', 'Tim kauft eines Kuchen.'], 'Tim kauft einen Kuchen.',
     'Wen oder was kauft Tim? – einen Kuchen. Im Akkusativ heißt es bei männlichen Nomen „einen“, nicht „ein“.', O_AKK,
     ['„Kuchen“ ist männlich: der Kuchen.', 'Frage: Wen oder was kauft Tim?'], [KASUS, OBJEKTE])
u.matching('akk-oma-opa', 'akkusativ', 'fragen', 'medium',
           'Lies: „Oma backt einen Kuchen und Opa liest die Zeitung.“ Ordne jeder Frage die passende Antwort zu.',
           [('Wer backt?', 'Oma'), ('Wen oder was backt Oma?', 'einen Kuchen'), ('Wer liest?', 'Opa'), ('Wen oder was liest Opa?', 'die Zeitung')],
           'Wer backt? – Oma (Nominativ). Was backt Oma? – einen Kuchen (Akkusativ). Wer liest? – Opa (Nominativ). Was liest Opa? – die Zeitung (Akkusativ).', O_AKK,
           ['„Wer?“ fragt nach dem Nominativ.', '„Wen oder was?“ fragt nach dem Akkusativ.'], [KASUS, OBJEKTE])
u.sc('akk-frage-fenster', 'akkusativ', 'fragen', 'medium', 'Welche Frage passt zu „das Fenster“? „Lisa öffnet das Fenster.“',
     ['Wen oder was öffnet Lisa?', 'Wer öffnet das Fenster?', 'Wem öffnet Lisa?', 'Wessen Fenster ist das?'], 'Wen oder was öffnet Lisa?',
     'Wen oder was öffnet Lisa? – das Fenster: Akkusativ. „Wer öffnet das Fenster?“ fragt nach Lisa.', O_AKK,
     ['Die Antwort soll „das Fenster“ sein.', 'Nach Lisa fragst du mit „Wer?“.'], [KASUS, OBJEKTE])
u.sa('akk-einen', 'akkusativ', 'fall-bilden', 'medium', 'Setze „ein“ in der richtigen Form ein: Ich wünsche mir ___ Hund.', 'einen', [],
     'Wen oder was wünsche ich mir? – einen Hund. Im Akkusativ wird bei männlichen Nomen aus „ein“ „einen“.', O_AKK,
     ['„Hund“ ist männlich.', 'Frage: Wen oder was wünsche ich mir?'], [KASUS, OBJEKTE])
u.sc('akk-huehner', 'akkusativ', 'fall-bestimmen', 'medium', 'Welche Wortgruppe steht im Akkusativ? „Am Morgen füttert Opa die Hühner.“',
     ['Am Morgen', 'Opa', 'die Hühner', 'füttert'], 'die Hühner',
     'Wen oder was füttert Opa? – die Hühner: Akkusativ. „Opa“ antwortet auf „Wer füttert?“ und steht im Nominativ.', O_AKK,
     ['Frage: Wen oder was füttert Opa?', '„füttert“ ist das Verb.'], [KASUS, OBJEKTE])
u.sc('akk-buch', 'akkusativ', 'fall-bestimmen', 'medium', 'In welchem Fall steht „das Buch“? „Ich lese das Buch.“', F, 'Akkusativ',
     'Wen oder was lese ich? – das Buch: Akkusativ. Bei sächlichen Nomen sieht der Akkusativ aus wie der Nominativ.', O_AKK,
     ['„Ich“ ist hier der, der liest.', 'Frage: Wen oder was lese ich?'], [KASUS, OBJEKTE])
u.sc('akk-flasche', 'akkusativ', 'fall-bestimmen', 'hard', 'In welchem Fall steht „die Flasche“? „Mama gibt dem Baby die Flasche.“', F, 'Akkusativ',
     'Wen oder was gibt Mama dem Baby? – die Flasche: Akkusativ. Wem gibt Mama die Flasche? – dem Baby: Dativ.', O_AKK,
     ['Im Satz stehen ein Dativ und ein Akkusativ.', 'Frage: Wen oder was gibt Mama?'], [KASUS, OBJEKTE])
u.sa('akk-schneemann', 'akkusativ', 'fall-bilden', 'easy', 'Setze den bestimmten Artikel im Akkusativ ein: Wir bauen ___ Schneemann.', 'den', [],
     'Wen oder was bauen wir? – den Schneemann. Bei männlichen Nomen heißt der Artikel im Akkusativ „den“.', O_AKK,
     ['„Schneemann“ ist männlich.', 'Frage: Wen oder was bauen wir?'], [KASUS, OBJEKTE])

LESSONS = [
    {'id': 'faelle', 'title': 'Was sind Fälle?',
     'text': ['Nomen können im Satz in vier Fällen stehen. Je nach Fall verändert sich der Artikel, manchmal auch das Nomen selbst.',
              'Nach jedem Fall kann man fragen. Die Frage bildest du mit dem Verb des Satzes.'],
     'examples': ['1. Fall (Nominativ) → Wer oder was? → Der Hund bellt.', '2. Fall (Genitiv) → Wessen? → Das ist der Napf des Hundes.',
                  '3. Fall (Dativ) → Wem? → Ich gebe dem Hund einen Knochen.', '4. Fall (Akkusativ) → Wen oder was? → Ich sehe den Hund.'],
     'tip': 'Nach Menschen und Tieren fragst du mit „Wer?“ oder „Wen?“, nach Dingen mit „Was?“.'},
    {'id': 'nominativ', 'title': 'Nominativ (1. Fall)',
     'text': ['Nach dem Nominativ fragst du mit „Wer oder was?“.', 'In diesem Fall steht ein Nomen im Wörterbuch. Wer oder was etwas tut, steht im Nominativ.'],
     'examples': ['Der Hund bellt. → Wer oder was bellt? – der Hund', 'der Hund, die Katze, das Pferd, die Kinder'],
     'tip': 'Der Nominativ steht nicht immer am Satzanfang: „Den Ball holt Lisa.“ – Wer holt den Ball? Lisa.'},
    {'id': 'genitiv', 'title': 'Genitiv (2. Fall)',
     'text': ['Nach dem Genitiv fragst du mit „Wessen?“.', 'Der Genitiv zeigt oft, zu wem etwas gehört.'],
     'examples': ['Das ist die Tasche des Lehrers. → Wessen Tasche? – des Lehrers', 'des Hundes, der Katze, des Pferdes, der Kinder'],
     'tip': 'Bei männlichen und sächlichen Nomen bekommt das Nomen im Genitiv meist ein -s oder -es: des Hundes, des Kindes.'},
    {'id': 'dativ', 'title': 'Dativ (3. Fall)',
     'text': ['Nach dem Dativ fragst du mit „Wem?“.', 'Nach Verben wie helfen, danken, gehören oder gefallen steht der Dativ.'],
     'examples': ['Ich helfe der Oma. → Wem helfe ich? – der Oma', 'dem Hund, der Katze, dem Pferd, den Kindern'],
     'tip': 'In der Mehrzahl bekommt das Nomen im Dativ oft ein -n: die Kinder → den Kindern.'},
    {'id': 'akkusativ', 'title': 'Akkusativ (4. Fall)',
     'text': ['Nach dem Akkusativ fragst du mit „Wen oder was?“.', 'Nach Verben wie sehen, suchen, finden oder kaufen steht der Akkusativ.'],
     'examples': ['Ich sehe den Hund. → Wen oder was sehe ich? – den Hund', 'den Hund, die Katze, das Pferd, die Kinder'],
     'tip': 'Nur bei männlichen Nomen ändert sich der Artikel im Akkusativ: der Hund → den Hund. Aus „ein“ wird „einen“.'},
    {'id': 'bestimmen', 'title': 'So findest du den Fall',
     'text': ['1. Suche das Verb im Satz. 2. Bilde mit dem Verb eine Frage nach dem Nomen. 3. Das Fragewort zeigt dir den Fall.',
              'Der Artikel allein verrät den Fall nicht immer. „die Katze“ kann Nominativ oder Akkusativ sein, „der Katze“ Genitiv oder Dativ.'],
     'examples': ['Die Katze fängt die Maus.', 'Wer fängt? – die Katze → Nominativ', 'Wen oder was fängt die Katze? – die Maus → Akkusativ'],
     'tip': 'Sprich die Frage laut mit dem ganzen Satz. So hörst du, ob „Wem?“ oder „Wen?“ passt.'},
    {'id': 'ueberblick', 'title': 'Auf einen Blick',
     'text': ['So verändern sich die Artikel in den vier Fällen:'],
     'examples': ['Nominativ: der Hund · die Katze · das Pferd', 'Genitiv: des Hundes · der Katze · des Pferdes',
                  'Dativ: dem Hund · der Katze · dem Pferd', 'Akkusativ: den Hund · die Katze · das Pferd'],
     'tip': None},
]

if __name__ == '__main__':
    u.write(sys.argv[1], 'Die vier Fälle',
            'Nominativ, Genitiv, Dativ und Akkusativ mit den passenden Fragen erkennen und bilden.',
            'Rahmenlehrplan Berlin-Brandenburg, Teil C Deutsch, Niveaustufe C (Jahrgangsstufen 3/4): Fachbegriffe der Stufe: Fall – Nominativ, Genitiv, Dativ, Akkusativ; bestimmter/unbestimmter Artikel; Einzahl/Mehrzahl; Geschlecht.',
            LESSONS, [KASUS, SUBJEKT, OBJEKTE])
