"""Lerneinheit „Deutsch · Klasse 4 · Satzglieder“ (RC25).

Aufruf: python3 build_unit_satzglieder.py <repo-root>
Grundlage: Rahmenlehrplan Berlin-Brandenburg, Teil C Deutsch, Niveaustufe C: „Sätze umstellen“ und „Subjekt,
Prädikat (einteilig, mehrteilig) und Ergänzungen als Satzglieder identifizieren“; Fachbegriffe Satzglied, Prädikat
(ein-/mehrteilig), Subjekt, Objekt, Adverbialbestimmung (Ort, Zeit), Satzkern. Begriffe wie im Schulbuch des
Projektinhabers: Satzkern = Subjekt + Prädikat; alle anderen Satzglieder = Satzergänzungen
(Wem? Wen oder was? Wo? Wohin? Wann?). Bei Umstellaufgaben ist immer genau eine Lösung grammatisch richtig.
"""
import sys

from learning_lib import Unit, grammis

SATZGLIEDER = grammis('Satzglieder: Mitspieler im Satz', 6874)
SUBJEKT = grammis('Subjekt', 6875)
OBJEKTE = grammis('Objekte', 6876)
ADVERBIAL = grammis('Adverbialbestimmung', 6882)
WORTSTELLUNG = grammis('Wortstellung', 6860)
GLIEDER = ['Subjekt', 'Prädikat', 'Satzergänzung', 'Satzkern']
ERG_FRAGEN = ['Wo?', 'Wohin?', 'Wann?', 'Wem?']

u = Unit('deutsch-4-satzglieder', 'deutsch.satzglieder', 'deutsch.satz')

# ── Satzglieder erkennen und umstellen ─────────────────────────────────────────────────────────────────
O_UM = 'Satzglieder durch Umstellen erkennen.'
u.sc('anzahl-sandburg', 'umstellen', 'satzglieder-zaehlen', 'easy', 'Wie viele Satzglieder hat der Satz? „Die Kinder bauen eine Sandburg.“',
     ['2', '3', '4', '5'], '3',
     'Die Kinder | bauen | eine Sandburg. Umgestellt: Eine Sandburg | bauen | die Kinder. Es sind drei Satzglieder.', O_UM,
     ['Stelle den Satz um: Was bleibt zusammen?', '„Die Kinder“ und „eine Sandburg“ sind je ein Satzglied.'], [SATZGLIEDER, WORTSTELLUNG])
u.sc('anzahl-paul', 'umstellen', 'satzglieder-zaehlen', 'medium', 'Wie viele Satzglieder hat der Satz? „Am Nachmittag spielt Paul im Garten.“',
     ['3', '4', '5', '6'], '4',
     'Am Nachmittag | spielt | Paul | im Garten. Umgestellt: Paul | spielt | am Nachmittag | im Garten. Es sind vier Satzglieder.', O_UM,
     ['„Am Nachmittag“ bleibt beim Umstellen zusammen.', 'Auch „im Garten“ ist ein Satzglied.'], [SATZGLIEDER, WORTSTELLUNG])
u.sc('anzahl-lea', 'umstellen', 'satzglieder-zaehlen', 'hard',
     'Wie viele Satzglieder hat der Satz? „Morgen schenkt Lea ihrer Mutter einen Blumenstrauß.“', ['3', '4', '5', '6'], '5',
     'Morgen | schenkt | Lea | ihrer Mutter | einen Blumenstrauß. Es sind fünf Satzglieder.', O_UM,
     ['Wann? Wer? Wem? Was? – und das Verb.', '„ihrer Mutter“ und „einen Blumenstrauß“ sind je ein Satzglied.'], [SATZGLIEDER, OBJEKTE])
u.sa('anzahl-sonne', 'umstellen', 'satzglieder-zaehlen', 'easy', 'Wie viele Satzglieder hat der Satz „Die Sonne scheint.“? Schreibe die Zahl.', '2', ['zwei'],
     'Die Sonne | scheint. Der Satz hat zwei Satzglieder: das Subjekt „Die Sonne“ und das Prädikat „scheint“.', O_UM,
     ['„Die Sonne“ gehört zusammen.', 'Dazu kommt das Verb.'], [SATZGLIEDER])
u.sc('woran-erkennen', 'umstellen', 'satzglieder-erkennen', 'easy', 'Woran erkennst du, welche Wörter zusammen ein Satzglied bilden?',
     ['Sie bleiben beim Umstellen zusammen.', 'Sie haben gleich viele Buchstaben.', 'Sie stehen immer am Satzanfang.', 'Sie beginnen alle groß.'],
     'Sie bleiben beim Umstellen zusammen.',
     'Stellst du einen Satz um, bleiben die Wörter eines Satzglieds zusammen: Die Vögel fliegen in den Süden. → In den Süden fliegen die Vögel.', O_UM,
     ['Probiere es: „Die Vögel fliegen in den Süden.“', 'Welche Wörter wandern beim Umstellen gemeinsam?'], [SATZGLIEDER, WORTSTELLUNG])
u.sc('umgestellt-hund', 'umstellen', 'umstellen', 'medium', 'Welcher Satz ist richtig umgestellt? „Der Hund schläft unter dem Tisch.“',
     ['Unter dem Tisch schläft der Hund.', 'Unter dem schläft Tisch der Hund.', 'Unter dem Tisch der Hund schläft.', 'Dem Tisch schläft der Hund unter.'],
     'Unter dem Tisch schläft der Hund.',
     '„Unter dem Tisch“ bleibt zusammen und rückt nach vorne. Das Verb „schläft“ bleibt an zweiter Stelle.', O_UM,
     ['„Unter dem Tisch“ ist ein Satzglied.', 'Das Verb steht im Aussagesatz an zweiter Stelle.'], [SATZGLIEDER, WORTSTELLUNG])
u.sc('umgestellt-oma', 'umstellen', 'umstellen', 'medium', 'Welcher Satz ist richtig umgestellt? „Oma liest am Abend ein Märchen vor.“',
     ['Am Abend liest Oma ein Märchen vor.', 'Am Abend Oma liest ein Märchen vor.', 'Am liest Abend Oma ein Märchen vor.', 'Am Abend liest Oma ein vor Märchen.'],
     'Am Abend liest Oma ein Märchen vor.',
     '„Am Abend“ bleibt zusammen und steht vorne. „liest“ bleibt an zweiter Stelle, „vor“ bleibt am Satzende.', O_UM,
     ['„Am Abend“ und „ein Märchen“ bleiben zusammen.', 'Das Prädikat „liest … vor“ umschließt den Satz wie eine Klammer.'], [SATZGLIEDER, WORTSTELLUNG])
u.ordering('ordnen-sommer', 'umstellen', 'umstellen', 'medium',
           'Stelle den Satz „Wir fahren im Sommer an die Ostsee.“ so um, dass er mit „Im Sommer“ beginnt.',
           ['Im Sommer', 'fahren', 'wir', 'an die Ostsee'],
           'Im Sommer | fahren | wir | an die Ostsee. Das Verb „fahren“ bleibt an zweiter Stelle, danach folgt „wir“.', O_UM,
           ['Nach „Im Sommer“ kommt sofort das Verb.', 'Das Satzglied „an die Ostsee“ steht am Schluss.'], [SATZGLIEDER, WORTSTELLUNG])
u.ordering('ordnen-katze', 'umstellen', 'umstellen', 'easy', 'Bilde einen Aussagesatz, der mit dem Subjekt beginnt.',
           ['Die Katze', 'schläft', 'auf dem Sofa'],
           'Die Katze | schläft | auf dem Sofa. Subjekt, dann Prädikat, dann die Satzergänzung.', O_UM,
           ['Wer oder was schläft? Damit beginnt der Satz.', 'Das Verb steht an zweiter Stelle.'], [SATZGLIEDER, WORTSTELLUNG])
u.sa('umstellen-heute', 'umstellen', 'umstellen', 'medium',
     'Stelle „Lea malt heute ein Bild.“ um. Welches Wort fehlt? „Heute ___ Lea ein Bild.“', 'malt', [],
     'Heute | malt | Lea | ein Bild. Das Verb „malt“ steht auch nach dem Umstellen an zweiter Stelle.', O_UM,
     ['Welches Wort aus dem ersten Satz fehlt?', 'Das Verb bleibt an zweiter Stelle.'], [SATZGLIEDER, WORTSTELLUNG])
u.matching('anzahl-tim', 'umstellen', 'satzglieder-zaehlen', 'medium', 'Ordne jedem Satz die Zahl seiner Satzglieder zu.',
           [('Tim lacht.', '2 Satzglieder'), ('Tim isst einen Apfel.', '3 Satzglieder'),
            ('Heute isst Tim einen Apfel.', '4 Satzglieder'), ('Heute gibt Tim seiner Schwester einen Apfel.', '5 Satzglieder')],
           'Tim | lacht (2). Tim | isst | einen Apfel (3). Heute | isst | Tim | einen Apfel (4). Heute | gibt | Tim | seiner Schwester | einen Apfel (5).', O_UM,
           ['Mit jedem Satz kommt ein Satzglied dazu.', '„einen Apfel“ und „seiner Schwester“ sind je ein Satzglied.'], [SATZGLIEDER])
u.sc('satzglied-bruder', 'umstellen', 'satzglieder-erkennen', 'hard',
     'Welche Wortgruppe ist ein ganzes Satzglied? „Mein kleiner Bruder spielt mit seinem Bagger.“',
     ['Mein kleiner Bruder', 'kleiner Bruder spielt', 'spielt mit', 'seinem Bagger'], 'Mein kleiner Bruder',
     'Mit seinem Bagger | spielt | mein kleiner Bruder. „Mein kleiner Bruder“ bleibt beim Umstellen zusammen. „seinem Bagger“ ist nur ein Teil von „mit seinem Bagger“.', O_UM,
     ['Stelle den Satz um und schau, was zusammenbleibt.', 'Ein Satzglied muss vollständig sein.'], [SATZGLIEDER, WORTSTELLUNG])
u.sc('vorne-lukas', 'umstellen', 'umstellen', 'medium',
     'Welche Wortgruppe kannst du beim Umstellen an den Satzanfang stellen? „Lukas fährt am Sonntag mit dem Rad.“',
     ['am Sonntag', 'Sonntag mit', 'fährt am', 'mit dem'], 'am Sonntag',
     '„Am Sonntag fährt Lukas mit dem Rad.“ Nur ein ganzes Satzglied kann vorne stehen. „Sonntag mit“ oder „mit dem“ sind keine Satzglieder.', O_UM,
     ['Nur ganze Satzglieder lassen sich verschieben.', 'Frage: Wann fährt Lukas?'], [SATZGLIEDER, WORTSTELLUNG])

# ── Subjekt ────────────────────────────────────────────────────────────────────────────────────────────
O_SUB = 'Das Subjekt mit der Frage „Wer oder was?“ finden.'
u.sc('sub-hahn', 'subjekt', 'subjekt', 'medium', 'Was ist das Subjekt? „Am Morgen kräht der Hahn.“',
     ['Am Morgen', 'kräht', 'der Hahn', 'Morgen'], 'der Hahn',
     'Wer oder was kräht? – der Hahn. Das Subjekt steht hier nicht am Satzanfang.', O_SUB,
     ['Frage: Wer oder was kräht?', '„Am Morgen“ antwortet auf „Wann?“.'], [SUBJEKT, SATZGLIEDER])
u.sa('sub-bus', 'subjekt', 'subjekt', 'easy', '„Der Bus hält an der Schule.“ Wer oder was hält an der Schule? Schreibe das Subjekt.', 'der Bus', [],
     'Wer oder was hält an der Schule? – der Bus. „Der Bus“ ist das Subjekt.', O_SUB,
     ['Die Antwort steht am Satzanfang.', 'Schreibe den Artikel mit.'], [SUBJEKT])
u.sa('sub-freundin', 'subjekt', 'subjekt', 'easy', 'Wie heißt das Subjekt? „Meine Freundin wohnt in Potsdam.“', 'Meine Freundin', [],
     'Wer wohnt in Potsdam? – meine Freundin. Das Subjekt besteht hier aus zwei Wörtern.', O_SUB,
     ['Frage: Wer wohnt in Potsdam?', 'Das Subjekt hat zwei Wörter.'], [SUBJEKT])
u.sc('sub-frage', 'subjekt', 'subjekt', 'easy', 'Mit welcher Frage findest du das Subjekt?',
     ['Wer oder was?', 'Wem?', 'Wo?', 'Was tut?'], 'Wer oder was?',
     'Das Subjekt findest du mit „Wer oder was?“. Mit „Was tut?“ findest du das Prädikat.', O_SUB,
     ['Das Subjekt steht im Nominativ.', '„Was tut?“ fragt nach dem Verb.'], [SUBJEKT])
u.sc('sub-oma', 'subjekt', 'subjekt', 'hard', 'Was ist das Subjekt? „Den Kuchen hat meine Oma gebacken.“',
     ['Den Kuchen', 'hat', 'meine Oma', 'gebacken'], 'meine Oma',
     'Wer hat den Kuchen gebacken? – meine Oma. „Den Kuchen“ steht zwar vorne, ist aber eine Satzergänzung (Wen oder was?).', O_SUB,
     ['Das Subjekt steht nicht immer vorne.', 'Frage: Wer hat gebacken?'], [SUBJEKT, OBJEKTE])
u.sc('sub-fische', 'subjekt', 'subjekt', 'medium', 'Was ist das Subjekt? „Im Teich schwimmen viele Fische.“',
     ['Im Teich', 'schwimmen', 'viele Fische', 'viele'], 'viele Fische',
     'Wer oder was schwimmt im Teich? – viele Fische. „viele“ allein ist nur ein Teil des Satzglieds.', O_SUB,
     ['Frage: Wer schwimmt im Teich?', 'Das Subjekt besteht aus zwei Wörtern.'], [SUBJEKT])
u.sc('sub-nominativ', 'subjekt', 'subjekt', 'medium', 'In welchem Fall steht das Subjekt?',
     ['Nominativ', 'Genitiv', 'Dativ', 'Akkusativ'], 'Nominativ',
     'Das Subjekt steht immer im Nominativ. Darum fragst du nach beiden mit „Wer oder was?“.', O_SUB,
     ['Mit welcher Frage findest du das Subjekt?', '„Wer oder was?“ ist auch die Frage zu einem Fall.'], [SUBJEKT])
u.matching('sub-zuordnen', 'subjekt', 'subjekt', 'medium', 'Ordne jedem Satz sein Subjekt zu.',
           [('Morgen kommt Opa.', 'Opa'), ('Den Ball holt Lisa.', 'Lisa'), ('Im Stall schläft das Pony.', 'das Pony'),
            ('Laut bellen die Hunde.', 'die Hunde')],
           'Wer kommt? – Opa. Wer holt den Ball? – Lisa. Wer schläft? – das Pony. Wer bellt? – die Hunde. In keinem Satz steht das Subjekt vorne.', O_SUB,
           ['Frage in jedem Satz: Wer oder was?', 'Das Subjekt steht hier immer nach dem Verb.'], [SUBJEKT, WORTSTELLUNG])
u.sa('sub-kinder', 'subjekt', 'subjekt', 'medium', 'Wie heißt das Subjekt? „Gestern haben die Kinder einen Drachen gebaut.“', 'die Kinder', [],
     'Wer hat einen Drachen gebaut? – die Kinder. Das Subjekt steht hier hinter dem Verb „haben“.', O_SUB,
     ['Frage: Wer hat gebaut?', '„einen Drachen“ antwortet auf „Wen oder was?“.'], [SUBJEKT])
u.sc('sub-fehlt', 'subjekt', 'subjekt', 'medium', 'Welches Satzglied fehlt hier? „Spielt im Garten.“',
     ['Subjekt', 'Prädikat', 'Satzergänzung', 'Satzzeichen'], 'Subjekt',
     'Es fehlt, wer im Garten spielt. Mit einem Subjekt wird es ein Satz: „Ben spielt im Garten.“', O_SUB,
     ['Frage: Wer oder was spielt?', 'Das Verb „spielt“ ist schon da.'], [SUBJEKT, SATZGLIEDER])
u.sc('sub-kongruenz', 'subjekt', 'subjekt-praedikat', 'medium', 'Welche Form passt zum Subjekt? „Die Kinder ___ im Hof.“',
     ['spielen', 'spielt', 'spielst', 'spiele'], 'spielen',
     '„Die Kinder“ sind mehrere (sie). Dazu passt „spielen“. Subjekt und Prädikat passen in der Form zusammen.', 'Das Prädikat in der passenden Form zum Subjekt bilden.',
     ['Ersetze „Die Kinder“ durch „sie“.', 'Sie spielen, er spielt.'], [SUBJEKT])
u.sa('sub-er', 'subjekt', 'subjekt', 'easy', 'Ersetze das Subjekt durch er, sie oder es: „Der Opa liest Zeitung.“ – „___ liest Zeitung.“', 'Er', [],
     '„Der Opa“ ist das Subjekt. Für einen Mann oder ein männliches Nomen setzt du „er“ ein: Er liest Zeitung.', O_SUB,
     ['Wer liest Zeitung?', '„der Opa“ ist männlich.'], [SUBJEKT])
u.sc('sub-lied', 'subjekt', 'subjekt', 'hard', 'Was ist das Subjekt? „Mir gefällt das Lied.“',
     ['Mir', 'gefällt', 'das Lied', 'gefällt das'], 'das Lied',
     'Wer oder was gefällt mir? – das Lied. „Mir“ antwortet auf „Wem?“ und ist eine Satzergänzung.', O_SUB,
     ['Frage: Wer oder was gefällt?', '„Mir“ antwortet auf die Frage „Wem?“.'], [SUBJEKT, OBJEKTE])

# ── Prädikat ───────────────────────────────────────────────────────────────────────────────────────────
O_PR = 'Das Prädikat mit der Frage „Was tut?“ oder „Was geschieht?“ finden.'
O_PRM = 'Mehrteilige Prädikate erkennen.'
u.sa('pr-malt', 'praedikat', 'praedikat', 'easy', 'Wie heißt das Prädikat? „Lisa malt ein Bild.“', 'malt', [],
     'Was tut Lisa? – Sie malt. Das Prädikat ist „malt“.', O_PR,
     ['Frage: Was tut Lisa?', 'Das Prädikat ist ein Verb.'], [SATZGLIEDER])
u.sc('pr-frage', 'praedikat', 'praedikat', 'easy', 'Mit welcher Frage findest du das Prädikat?',
     ['Was tut?', 'Wer oder was?', 'Wann?', 'Wem?'], 'Was tut?',
     'Das Prädikat findest du mit „Was tut?“ oder „Was geschieht?“. „Wer oder was?“ fragt nach dem Subjekt.', O_PR,
     ['Das Prädikat ist das Verb im Satz.', 'Nach einem Verb fragst du nach dem Tun.'], [SATZGLIEDER])
u.sc('pr-ruft-an', 'praedikat', 'praedikat-mehrteilig', 'medium', 'Welche Wörter bilden zusammen das Prädikat? „Tom ruft seine Oma an.“',
     ['ruft … an', 'ruft', 'Tom ruft', 'seine Oma an'], 'ruft … an',
     'Das Verb heißt „anrufen“. Im Satz wird es geteilt: „ruft“ steht vorne, „an“ am Ende. Beide Teile bilden das Prädikat.', O_PRM,
     ['Wie heißt die Grundform des Verbs?', 'Ein Teil des Verbs steht am Satzende.'], [WORTSTELLUNG])
u.sc('pr-gespielt', 'praedikat', 'praedikat-mehrteilig', 'medium', 'Welche Wörter bilden zusammen das Prädikat? „Wir haben gestern Fußball gespielt.“',
     ['haben', 'haben … gespielt', 'Fußball gespielt', 'gestern gespielt'], 'haben … gespielt',
     'Der Satz steht im Perfekt. „haben“ und „gespielt“ bilden zusammen das Prädikat.', O_PRM,
     ['In welcher Zeitform steht der Satz?', 'Im Perfekt hat das Prädikat zwei Teile.'], [WORTSTELLUNG])
u.sc('pr-zug', 'praedikat', 'praedikat-mehrteilig', 'medium', 'Ist das Prädikat einteilig oder mehrteilig? „Der Zug fährt pünktlich ab.“',
     ['einteilig: fährt', 'mehrteilig: fährt … ab', 'einteilig: ab', 'mehrteilig: Zug fährt'], 'mehrteilig: fährt … ab',
     'Das Verb heißt „abfahren“. „fährt“ und „ab“ bilden zusammen ein mehrteiliges Prädikat.', O_PRM,
     ['Wie heißt die Grundform des Verbs?', 'Achte auf das letzte Wort im Satz.'], [WORTSTELLUNG])
u.sa('pr-fallen', 'praedikat', 'praedikat', 'medium', 'Wie heißt das Prädikat? „Im Herbst fallen die Blätter.“', 'fallen', [],
     'Was geschieht mit den Blättern? – Sie fallen. Das Prädikat ist „fallen“.', O_PR,
     ['Frage: Was geschieht?', 'Das Prädikat steht an zweiter Stelle.'], [SATZGLIEDER])
u.sc('pr-schneit', 'praedikat', 'praedikat', 'medium', 'Welche Frage passt zum Prädikat „schneit“? „Es schneit.“',
     ['Was geschieht?', 'Wer oder was?', 'Wann?', 'Wen oder was?'], 'Was geschieht?',
     'Es schneit: Hier tut niemand etwas, aber etwas geschieht. Darum passt „Was geschieht?“.', O_PR,
     ['Das Prädikat ist ein Verb.', 'Nicht jedes Verb beschreibt eine Tätigkeit.'], [SATZGLIEDER])
u.matching('pr-zuordnen', 'praedikat', 'praedikat-mehrteilig', 'medium', 'Ordne jedem Satz sein Prädikat zu.',
           [('Der Bäcker backt Brot.', 'backt'), ('Wir kaufen morgen ein.', 'kaufen … ein'),
            ('Ich habe lange geschlafen.', 'habe … geschlafen'), ('Sie wird bald kommen.', 'wird … kommen')],
           'Einteilig: backt. Mehrteilig: kaufen … ein (einkaufen), habe … geschlafen (Perfekt), wird … kommen (Futur).', O_PRM,
           ['Achte auf Verbteile am Satzende.', 'Perfekt und Futur haben ein mehrteiliges Prädikat.'], [WORTSTELLUNG])
u.sa('pr-besucht', 'praedikat', 'praedikat', 'medium', 'Wie heißt das Prädikat? „Morgen besucht uns Tante Ute.“', 'besucht', [],
     'Was tut Tante Ute? – Sie besucht uns. Das Prädikat „besucht“ steht an zweiter Stelle.', O_PR,
     ['Frage: Was tut Tante Ute?', 'Das Prädikat steht an zweiter Stelle.'], [SATZGLIEDER])
u.sc('pr-stelle', 'praedikat', 'praedikat', 'medium', 'Wo steht im Aussagesatz das Prädikat oder sein gebeugter Teil?',
     ['an erster Stelle', 'an zweiter Stelle', 'an dritter Stelle', 'immer am Ende'], 'an zweiter Stelle',
     'Im Aussagesatz steht das gebeugte Verb an zweiter Stelle, auch wenn du den Satz umstellst: Heute | malt | Lea. Weitere Teile des Prädikats stehen am Ende.', O_PR,
     ['Stelle „Lea malt heute.“ um: „Heute malt Lea.“', 'Gezählt werden Satzglieder, nicht Wörter.'], [WORTSTELLUNG])
u.sc('pr-welcher-satz', 'praedikat', 'praedikat-mehrteilig', 'medium', 'In welchem Satz ist das Prädikat mehrteilig?',
     ['Ich räume mein Zimmer auf.', 'Ich putze mein Zimmer.', 'Ich mag mein Zimmer.', 'Ich male mein Zimmer.'], 'Ich räume mein Zimmer auf.',
     '„aufräumen“: „räume“ und „auf“ bilden zusammen das Prädikat. In den anderen Sätzen ist das Prädikat einteilig.', O_PRM,
     ['Suche ein Verb, das in zwei Teile zerfällt.', 'Achte auf das letzte Wort.'], [WORTSTELLUNG])
u.sa('pr-regnen', 'praedikat', 'praedikat-mehrteilig', 'medium', '„Morgen wird es regnen.“ Wie heißt der zweite Teil des Prädikats?', 'regnen', [],
     'Der Satz steht im Futur. Das Prädikat ist „wird … regnen“. Der zweite Teil ist „regnen“.', O_PRM,
     ['Der erste Teil ist „wird“.', 'Der zweite Teil steht am Satzende.'], [WORTSTELLUNG])
u.sc('pr-igel', 'praedikat', 'praedikat', 'easy', 'Was ist das Prädikat? „Der Igel sucht im Laub nach Futter.“',
     ['Der Igel', 'sucht', 'im Laub', 'nach Futter'], 'sucht',
     'Was tut der Igel? – Er sucht. Das Prädikat ist „sucht“.', O_PR,
     ['Frage: Was tut der Igel?', 'Das Prädikat ist ein Verb.'], [SATZGLIEDER])

# ── Satzergänzungen ────────────────────────────────────────────────────────────────────────────────────
O_ERG = 'Satzergänzungen mit den Fragen Wem? Wen oder was? Wo? Wohin? Wann? finden.'
u.sc('erg-garten-wohin', 'ergaenzungen', 'ergaenzung-fragen', 'medium', 'Mit welcher Frage findest du „in den Garten“? „Die Kinder laufen in den Garten.“',
     ERG_FRAGEN, 'Wohin?',
     'Wohin laufen die Kinder? – in den Garten. Bei einer Bewegung zu einem Ziel fragst du „Wohin?“.', O_ERG,
     ['Die Kinder bewegen sich zu einem Ziel.', 'Vergleiche: im Garten (Wo?) – in den Garten (Wohin?).'], [ADVERBIAL])
u.sc('erg-garten-wo', 'ergaenzungen', 'ergaenzung-fragen', 'easy', 'Mit welcher Frage findest du „im Garten“? „Die Kinder spielen im Garten.“',
     ERG_FRAGEN, 'Wo?',
     'Wo spielen die Kinder? – im Garten. „im Garten“ sagt, an welchem Ort etwas passiert.', O_ERG,
     ['„im Garten“ ist ein Ort.', 'Die Kinder bleiben dort.'], [ADVERBIAL])
u.sc('erg-montag', 'ergaenzungen', 'ergaenzung-fragen', 'easy', 'Mit welcher Frage findest du „Am Montag“? „Am Montag beginnt die Schule.“',
     ERG_FRAGEN, 'Wann?',
     'Wann beginnt die Schule? – am Montag. „Am Montag“ ist eine Zeitangabe.', O_ERG,
     ['„Montag“ ist ein Wochentag.', 'Die Antwort sagt etwas über die Zeit.'], [ADVERBIAL])
u.sc('erg-opa', 'ergaenzungen', 'ergaenzung-fragen', 'easy', 'Mit welcher Frage findest du „dem Opa“? „Lisa hilft dem Opa.“',
     ERG_FRAGEN, 'Wem?',
     'Wem hilft Lisa? – dem Opa. Die Satzergänzung „dem Opa“ antwortet auf „Wem?“.', O_ERG,
     ['Man hilft „jemandem“.', 'Der Artikel „dem“ passt zu „Wem?“.'], [OBJEKTE])
u.sc('erg-brief', 'ergaenzungen', 'ergaenzung-fragen', 'easy', 'Mit welcher Frage findest du „einen Brief“? „Max schreibt einen Brief.“',
     ['Wem?', 'Wen oder was?', 'Wo?', 'Wann?'], 'Wen oder was?',
     'Wen oder was schreibt Max? – einen Brief. Die Satzergänzung antwortet auf „Wen oder was?“.', O_ERG,
     ['Ein Brief ist ein Ding.', 'Frage mit dem Verb: … schreibt Max?'], [OBJEKTE])
u.matching('erg-mia', 'ergaenzungen', 'ergaenzung-fragen', 'medium',
           'Lies: „Am Samstag gibt Mia im Park ihrem Bruder einen Ball.“ Ordne jeder Satzergänzung ihre Frage zu.',
           [('Am Samstag', 'Wann?'), ('im Park', 'Wo?'), ('ihrem Bruder', 'Wem?'), ('einen Ball', 'Wen oder was?')],
           'Wann? – am Samstag. Wo? – im Park. Wem gibt Mia den Ball? – ihrem Bruder. Wen oder was gibt Mia? – einen Ball.', O_ERG,
           ['Stelle jede Frage mit dem Verb „gibt“.', '„ihrem“ passt zur Frage „Wem?“.'], [OBJEKTE, ADVERBIAL])
u.sa('erg-morgens', 'ergaenzungen', 'ergaenzung-finden', 'easy', 'Wann trinkt Opa Tee? „Morgens trinkt Opa Tee.“', 'Morgens', [],
     'Wann trinkt Opa Tee? – morgens. Die Satzergänzung „Morgens“ ist eine Zeitangabe.', O_ERG,
     ['Die Antwort steht am Satzanfang.', 'Sie besteht aus einem Wort.'], [ADVERBIAL])
u.sa('erg-afrika', 'ergaenzungen', 'ergaenzung-finden', 'easy', 'Wohin fliegen die Störche? „Im Herbst fliegen die Störche nach Afrika.“', 'nach Afrika', [],
     'Wohin fliegen die Störche? – nach Afrika. „Im Herbst“ antwortet dagegen auf „Wann?“.', O_ERG,
     ['Gesucht ist das Ziel des Flugs.', 'Die Antwort steht am Satzende.'], [ADVERBIAL])
u.sa('erg-fuchs', 'ergaenzungen', 'ergaenzung-finden', 'easy', 'Wo wohnt der Fuchs? „Der Fuchs wohnt im Bau.“', 'im Bau', [],
     'Wo wohnt der Fuchs? – im Bau. „im Bau“ ist eine Ortsangabe.', O_ERG,
     ['Gesucht ist ein Ort.', 'Die Antwort hat zwei Wörter.'], [ADVERBIAL])
u.sc('erg-baecker', 'ergaenzungen', 'ergaenzung-finden', 'medium',
     'Welche Wortgruppe ist eine Satzergänzung? „Der Bäcker backt am Morgen frische Brötchen.“',
     ['Der Bäcker', 'backt', 'frische Brötchen', 'Bäcker backt'], 'frische Brötchen',
     '„Der Bäcker“ ist das Subjekt, „backt“ das Prädikat. „frische Brötchen“ antwortet auf „Wen oder was backt der Bäcker?“ und ist eine Satzergänzung.', O_ERG,
     ['Subjekt und Prädikat sind keine Satzergänzungen.', 'Frage: Wen oder was backt der Bäcker?'], [OBJEKTE, SATZGLIEDER])
u.sc('erg-bett', 'ergaenzungen', 'ergaenzung-finden', 'medium',
     'Welche Satzergänzung antwortet auf „Wohin?“? „Am Abend bringt Papa die Kinder ins Bett.“',
     ['Am Abend', 'die Kinder', 'ins Bett', 'Papa'], 'ins Bett',
     'Wohin bringt Papa die Kinder? – ins Bett. „Am Abend“ antwortet auf „Wann?“, „die Kinder“ auf „Wen?“.', O_ERG,
     ['„Wohin?“ fragt nach einem Ziel.', '„Am Abend“ ist eine Zeitangabe.'], [ADVERBIAL])
u.sa('erg-enten', 'ergaenzungen', 'ergaenzung-finden', 'easy', 'Wen oder was füttert Lea? „Lea füttert die Enten am Teich.“', 'die Enten', [],
     'Wen oder was füttert Lea? – die Enten. „am Teich“ antwortet auf „Wo?“.', O_ERG,
     ['Gesucht sind Tiere.', 'Die Antwort hat zwei Wörter.'], [OBJEKTE])
u.sc('erg-name', 'ergaenzungen', 'ergaenzung-fragen', 'easy', 'Wie heißen alle Satzglieder außer Subjekt und Prädikat?',
     ['Satzergänzungen', 'Satzkerne', 'Satzzeichen', 'Satzanfänge'], 'Satzergänzungen',
     'Subjekt und Prädikat bilden den Satzkern. Alle anderen Satzglieder sind Satzergänzungen.', O_ERG,
     ['Sie ergänzen den Satzkern.', 'Das Wort steckt in „ergänzen“.'], [SATZGLIEDER])

# ── Satzkern und alle Satzglieder ──────────────────────────────────────────────────────────────────────
O_KERN = 'Den Satzkern und die Satzglieder eines Satzes bestimmen.'
u.sc('kern-was', 'satzkern', 'satzkern', 'easy', 'Welche zwei Satzglieder bilden den Satzkern?',
     ['Subjekt und Prädikat', 'Subjekt und Satzergänzung', 'Prädikat und Satzergänzung', 'Artikel und Nomen'], 'Subjekt und Prädikat',
     'Subjekt und Prädikat bilden den Satzkern. Alle anderen Satzglieder sind Satzergänzungen.', O_KERN,
     ['Ohne diese beiden gibt es keinen vollständigen Satz.', 'Eins fragt „Wer oder was?“, das andere „Was tut?“.'], [SATZGLIEDER])
u.sc('kern-voegel', 'satzkern', 'satzkern', 'easy', 'Was ist der Satzkern? „Die Vögel singen im Wald.“',
     ['Die Vögel singen', 'singen im Wald', 'Die Vögel im Wald', 'im Wald'], 'Die Vögel singen',
     'Subjekt „Die Vögel“ und Prädikat „singen“ bilden den Satzkern. „im Wald“ ist eine Satzergänzung (Wo?).', O_KERN,
     ['Der Satzkern besteht aus Subjekt und Prädikat.', '„im Wald“ antwortet auf „Wo?“.'], [SATZGLIEDER])
u.sc('kern-nur', 'satzkern', 'satzkern', 'medium', 'Welcher Satz besteht nur aus dem Satzkern?',
     ['Das Baby schläft.', 'Das Baby schläft im Bett.', 'Das Baby trinkt Milch.', 'Heute schläft das Baby.'], 'Das Baby schläft.',
     '„Das Baby schläft.“ hat nur Subjekt und Prädikat. In den anderen Sätzen steht noch eine Satzergänzung: im Bett, Milch, heute.', O_KERN,
     ['Suche den Satz mit nur zwei Satzgliedern.', 'Jede Ortsangabe oder Zeitangabe ist eine Satzergänzung.'], [SATZGLIEDER])
u.sc('kern-papa', 'satzkern', 'satzkern', 'medium', 'Was ist der Satzkern? „Heute backt Papa einen Kuchen.“',
     ['Papa + backt', 'Heute + backt', 'backt + einen Kuchen', 'Papa + einen Kuchen'], 'Papa + backt',
     'Wer backt? – Papa (Subjekt). Was tut Papa? – Er backt (Prädikat). „Heute“ und „einen Kuchen“ sind Satzergänzungen.', O_KERN,
     ['Suche zuerst das Subjekt: Wer backt?', 'Dann das Prädikat: Was tut Papa?'], [SATZGLIEDER, SUBJEKT])
u.sa('kern-anzahl', 'satzkern', 'satzkern', 'easy', 'Aus wie vielen Satzgliedern besteht der Satzkern? Schreibe die Zahl.', '2', ['zwei'],
     'Der Satzkern besteht aus zwei Satzgliedern: dem Subjekt und dem Prädikat.', O_KERN,
     ['Welche Satzglieder gehören zum Satzkern?', 'Wer oder was? Und: Was tut?'], [SATZGLIEDER])
u.matching('kern-fragen', 'satzkern', 'satzglieder-bestimmen', 'easy', 'Ordne jedem Satzglied die passenden Fragen zu.',
           [('Subjekt', 'Wer oder was?'), ('Prädikat', 'Was tut? Was geschieht?'), ('Satzergänzung', 'Wem? Wen oder was? Wo? Wann?')],
           'Subjekt: Wer oder was? Prädikat: Was tut? Was geschieht? Satzergänzungen: Wem? Wen oder was? Wo? Wohin? Wann?', O_KERN,
           ['Das Prädikat ist das Verb.', 'Für Satzergänzungen gibt es viele Fragen.'], [SATZGLIEDER])
u.matching('kern-schueler', 'satzkern', 'satzglieder-bestimmen', 'easy', 'Lies: „Die Schüler lesen ein Buch.“ Ordne jedem Satzglied seinen Namen zu.',
           [('Die Schüler', 'Subjekt'), ('lesen', 'Prädikat'), ('ein Buch', 'Satzergänzung')],
           'Wer liest? – Die Schüler (Subjekt). Was tun sie? – lesen (Prädikat). Was lesen sie? – ein Buch (Satzergänzung).', O_KERN,
           ['Frage: Wer oder was liest?', '„ein Buch“ antwortet auf „Wen oder was?“.'], [SATZGLIEDER])
u.matching('kern-anna', 'satzkern', 'satzglieder-bestimmen', 'medium', 'Lies: „Morgen besucht Anna ihre Tante.“ Ordne jedem Satzglied seinen Namen zu.',
           [('Morgen', 'Satzergänzung (Wann?)'), ('besucht', 'Prädikat'), ('Anna', 'Subjekt'), ('ihre Tante', 'Satzergänzung (Wen?)')],
           'Wann? – Morgen. Was tut Anna? – besucht. Wer besucht? – Anna. Wen besucht Anna? – ihre Tante.', O_KERN,
           ['Das Subjekt steht hier nicht vorne.', 'Es gibt zwei Satzergänzungen.'], [SATZGLIEDER, ADVERBIAL])
u.sc('kern-zelt', 'satzkern', 'satzglieder-bestimmen', 'easy', 'Welches Satzglied ist „im Zelt“? „Wir schlafen im Zelt.“',
     GLIEDER[:3] + ['Artikel'], 'Satzergänzung',
     'Wo schlafen wir? – im Zelt. „im Zelt“ ist eine Satzergänzung, genauer eine Ortsangabe.', O_KERN,
     ['Frage: Wo schlafen wir?', 'Das Subjekt ist „Wir“.'], [SATZGLIEDER, ADVERBIAL])
u.sc('kern-hund', 'satzkern', 'satzglieder-bestimmen', 'easy', 'Welches Satzglied ist „der Hund“? „Im Garten bellt der Hund.“',
     GLIEDER[:3] + ['Artikel'], 'Subjekt',
     'Wer oder was bellt? – der Hund. „der Hund“ ist das Subjekt, auch wenn es nicht vorne steht.', O_KERN,
     ['Frage: Wer oder was bellt?', '„Im Garten“ antwortet auf „Wo?“.'], [SATZGLIEDER, SUBJEKT])
u.sc('kern-ruft-an', 'satzkern', 'satzglieder-bestimmen', 'medium', 'Welches Satzglied bilden „ruft“ und „an“? „Lena ruft ihre Freundin an.“',
     GLIEDER[:3] + ['Artikel'], 'Prädikat',
     '„ruft … an“ kommt von „anrufen“. Beide Teile bilden zusammen das Prädikat.', O_KERN,
     ['Was tut Lena?', 'Die Grundform lautet „anrufen“.'], [SATZGLIEDER, WORTSTELLUNG])
u.sc('kern-satz', 'satzkern', 'satzkern', 'medium', 'Welche Wortgruppe ist ein vollständiger Satz?',
     ['Der Ball rollt.', 'Der rote Ball.', 'Über die Wiese.', 'Rollt schnell.'], 'Der Ball rollt.',
     '„Der Ball rollt.“ hat Subjekt und Prädikat, also einen Satzkern. Den anderen Wortgruppen fehlt das Subjekt, das Prädikat oder beides.', O_KERN,
     ['Ein vollständiger Satz braucht einen Satzkern.', 'Suche Subjekt und Prädikat.'], [SATZGLIEDER])
u.sc('kern-kuchen', 'satzkern', 'satzglieder-bestimmen', 'easy', 'Welches Satzglied ist „einen Kuchen“? „Oma backt einen Kuchen.“',
     GLIEDER[:3] + ['Artikel'], 'Satzergänzung',
     'Wen oder was backt Oma? – einen Kuchen. Das ist eine Satzergänzung.', O_KERN,
     ['Frage: Wen oder was backt Oma?', 'Oma ist das Subjekt.'], [SATZGLIEDER, OBJEKTE])
u.sc('kern-lisa', 'satzkern', 'satzglieder-bestimmen', 'hard', 'In welchem Satz ist „Lisa“ das Subjekt?',
     ['Lisa liest ein Buch.', 'Tom hilft Lisa.', 'Tom sieht Lisa.', 'Das ist Lisas Buch.'], 'Lisa liest ein Buch.',
     'Wer liest ein Buch? – Lisa. In den anderen Sätzen ist Tom oder „Das“ das Subjekt; Lisa ist dort eine Satzergänzung oder gehört zu „Lisas Buch“.', O_KERN,
     ['Frage in jedem Satz: Wer oder was tut etwas?', 'Wer hilft? Wer sieht? Dort ist Tom das Subjekt.'], [SATZGLIEDER, SUBJEKT])

LESSONS = [
    {'id': 'satzglieder', 'title': 'Was sind Satzglieder?',
     'text': ['Ein Satz besteht aus Satzgliedern. Ein Satzglied kann ein einzelnes Wort oder eine Wortgruppe sein.',
              'Stellst du einen Satz um, bleiben die Wörter eines Satzglieds zusammen. So findest du heraus, wie viele Satzglieder ein Satz hat.'],
     'examples': ['Die Vögel | fliegen | in den Süden.', 'In den Süden | fliegen | die Vögel.', '→ drei Satzglieder'],
     'tip': 'Im Aussagesatz bleibt das Verb beim Umstellen immer an zweiter Stelle.'},
    {'id': 'subjekt', 'title': 'Subjekt',
     'text': ['Das Subjekt findest du mit der Frage „Wer oder was?“.', 'Es steht im Nominativ. Das Subjekt steht oft vorne, aber nicht immer.'],
     'examples': ['Die Vögel fliegen in den Süden. → Wer oder was fliegt? – Die Vögel', 'Im Garten bellt der Hund. → Wer oder was bellt? – der Hund'],
     'tip': 'Subjekt und Prädikat passen zusammen: der Hund bellt, die Hunde bellen.'},
    {'id': 'praedikat', 'title': 'Prädikat',
     'text': ['Das Prädikat findest du mit der Frage „Was tut?“ oder „Was geschieht?“. Es ist das Verb im Satz.',
              'Ein Prädikat kann einteilig oder mehrteilig sein. Bei einem mehrteiligen Prädikat steht ein Teil an zweiter Stelle, der andere am Satzende.'],
     'examples': ['einteilig: Lisa malt ein Bild.', 'mehrteilig: Tom ruft seine Oma an.', 'mehrteilig: Wir haben Fußball gespielt.', 'mehrteilig: Es wird bald regnen.'],
     'tip': 'Ein mehrteiliges Prädikat umschließt die anderen Satzglieder wie eine Klammer.'},
    {'id': 'satzkern', 'title': 'Der Satzkern',
     'text': ['Subjekt und Prädikat bilden zusammen den Satzkern.', 'Schon der Satzkern allein ist ein vollständiger Satz.'],
     'examples': ['Die Vögel fliegen.', 'Der Ball rollt.', 'Das Baby schläft.'],
     'tip': 'Fehlt das Subjekt oder das Prädikat, ist es kein vollständiger Satz: „Rollt schnell.“'},
    {'id': 'ergaenzungen', 'title': 'Satzergänzungen',
     'text': ['Alle anderen Satzglieder sind Satzergänzungen. Sie sagen mehr darüber, wem, was, wo, wohin oder wann etwas passiert.'],
     'examples': ['Wem? → Lisa hilft dem Opa.', 'Wen oder was? → Max schreibt einen Brief.', 'Wo? → Die Kinder spielen im Garten.',
                  'Wohin? → Die Vögel fliegen in den Süden.', 'Wann? → Am Montag beginnt die Schule.'],
     'tip': 'Manche Bücher nennen die Satzergänzungen mit „Wem?“ und „Wen oder was?“ auch Objekt, die mit „Wo?“, „Wohin?“ und „Wann?“ Orts- und Zeitangabe.'},
    {'id': 'ueberblick', 'title': 'Auf einen Blick',
     'text': ['So zerlegst du einen Satz in seine Satzglieder:'],
     'examples': ['Am Samstag | gibt | Mia | ihrem Bruder | einen Ball.', 'Subjekt (Wer oder was?): Mia', 'Prädikat (Was tut?): gibt',
                  'Satzergänzungen: am Samstag (Wann?), ihrem Bruder (Wem?), einen Ball (Wen oder was?)'],
     'tip': None},
]

if __name__ == '__main__':
    u.write(sys.argv[1], 'Satzglieder',
            'Subjekt, Prädikat und Satzergänzungen erkennen, den Satzkern finden und Sätze umstellen.',
            'Rahmenlehrplan Berlin-Brandenburg, Teil C Deutsch, Niveaustufe C (Jahrgangsstufen 3/4): Sätze umstellen; Subjekt, Prädikat (einteilig, mehrteilig) und Ergänzungen als Satzglieder identifizieren; Fachbegriffe Satzglied, Satzkern, Subjekt, Prädikat, Objekt, Adverbialbestimmung (Ort, Zeit).',
            LESSONS, [SATZGLIEDER, SUBJEKT, OBJEKTE, ADVERBIAL, WORTSTELLUNG])
