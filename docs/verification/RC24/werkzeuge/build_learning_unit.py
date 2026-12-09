"""Erzeugt die Lerneinheit „Deutsch · Klasse 4 · Zeitformen“ (Tab „Lernen“).

Aufruf: python3 build_learning_unit.py <repo-root>
Die IDs sind deterministisch (uuid5 aus einem festen Schlüssel), damit spätere
Läufe dieselben Aufgaben-IDs behalten.
"""
import json
import sys
import uuid
from pathlib import Path

ROOT = Path(sys.argv[1])
UNIT = 'deutsch-4-zeitformen'
CATEGORY = 'learning.deutsch-4-zeitformen'
TODAY = '2026-12-09'
REVIEW = {
    'reviewedAt': TODAY,
    'reviewer': 'Nexoria-Redaktion – Claude (KI-Redaktionsprüfung)',
    'checks': {k: True for k in ('factual', 'didactic', 'answerLogic', 'duplicates', 'technical')},
}
RLP = {
    'label': 'Rahmenlehrplan Jahrgangsstufen 1–10, Teil C Deutsch (Berlin/Brandenburg), Niveaustufe C',
    'url': 'https://bildungsserver.berlin-brandenburg.de/fileadmin/bbb/unterricht/rahmenlehrplaene/Rahmenlehrplanprojekt/amtliche_Fassung/Teil_C_Deutsch_2024_02_28.pdf',
    'publisher': 'Landesinstitut für Schule und Medien Berlin-Brandenburg (LISUM)',
    'checkedAt': TODAY,
}
G_TEMPUS = {'label': 'grammis: Tempus', 'url': 'https://grammis.ids-mannheim.de/progr@mm/6905',
            'publisher': 'Leibniz-Institut für Deutsche Sprache (IDS)', 'checkedAt': TODAY}
G_FORMEN = {'label': 'grammis: Formenbestand des Tempussystems', 'url': 'https://grammis.ids-mannheim.de/progr@mm/5254',
            'publisher': 'Leibniz-Institut für Deutsche Sprache (IDS)', 'checkedAt': TODAY}
G_HILFS = {'label': 'grammis: Hilfsverb', 'url': 'https://grammis.ids-mannheim.de/progr@mm/5216',
           'publisher': 'Leibniz-Institut für Deutsche Sprache (IDS)', 'checkedAt': TODAY}

TENSES = [('pr', 'Präsens'), ('pt', 'Präteritum'), ('pf', 'Perfekt'), ('fu', 'Futur')]


def tid(key):
    return f"nexoria:learning:{uuid.uuid5(uuid.NAMESPACE_URL, f'nexoria:learning:{UNIT}:{key}')}"


KEYS = {}


def base(key, topic, competence, difficulty, prompt, explanation, objective, hints, sources, title=None):
    assert tid(key) not in KEYS, key
    KEYS[tid(key)] = key
    return {
        'schemaVersion': '1.5', 'id': tid(key), 'contentVersion': 1, 'locale': 'de-DE', 'domain': 'learning',
        'categoryId': CATEGORY, 'topicId': f'deutsch.zeitformen.{topic}', 'competenceId': f'deutsch.verb.{competence}',
        'title': title, 'prompt': prompt, 'explanation': explanation, 'difficulty': difficulty,
        'learningObjective': objective, 'hints': hints, 'sources': sources, 'status': 'published', 'review': REVIEW,
    }


def sc(key, topic, competence, difficulty, prompt, options, correct, explanation, objective, hints, sources):
    ids = [f'o{i + 1}' for i in range(len(options))]
    task = base(key, topic, competence, difficulty, prompt, explanation, objective, hints, sources)
    task['contentType'] = 'single-choice'
    task['payload'] = {'options': [{'id': i, 'text': t} for i, t in zip(ids, options)],
                       'correctOptionIds': [ids[options.index(correct)]]}
    return task


def tense(key, difficulty, sentence, correct, explanation, hints):
    return sc(key, 'erkennen', 'zeitform-erkennen', difficulty,
              f'In welcher Zeitform steht der Satz? „{sentence}“', [t for _, t in TENSES], correct,
              explanation, 'Die Zeitform eines Satzes an der Verbform erkennen.', hints, [RLP, G_TEMPUS])


def sa(key, topic, competence, difficulty, prompt, expected, accepted, explanation, objective, hints, sources):
    task = base(key, topic, competence, difficulty, prompt, explanation, objective, hints, sources)
    task['contentType'] = 'short-answer'
    task['payload'] = {'expectedAnswer': expected, 'acceptedAnswers': [expected] + [a for a in accepted if a != expected],
                       'normalization': ['trim', 'collapse-whitespace', 'case-insensitive']}
    return task


def matching(key, topic, competence, difficulty, prompt, pairs, explanation, objective, hints, sources):
    task = base(key, topic, competence, difficulty, prompt, explanation, objective, hints, sources)
    task['contentType'] = 'matching'
    left = [{'id': f'l{i + 1}', 'text': a} for i, (a, _) in enumerate(pairs)]
    right = [{'id': f'r{i + 1}', 'text': b} for i, (_, b) in enumerate(pairs)]
    task['payload'] = {'leftItems': left, 'rightItems': right,
                       'correctPairs': [{'leftId': l['id'], 'rightId': r['id']} for l, r in zip(left, right)]}
    return task


def ordering(key, topic, competence, difficulty, prompt, items, explanation, objective, hints, sources):
    task = base(key, topic, competence, difficulty, prompt, explanation, objective, hints, sources)
    task['contentType'] = 'ordering'
    entries = [{'id': f'i{i + 1}', 'text': t} for i, t in enumerate(items)]
    task['payload'] = {'items': entries, 'correctOrderIds': [e['id'] for e in entries]}
    return task


T = []

# ── A: Grundform und Personalform (RLP Standard C/A: Verben in der passenden Personalform bilden)
T.append(sc('grundform-laufen', 'grundform-personalform', 'grundform', 'easy',
            'Welche dieser Verbformen ist die Grundform?', ['läuft', 'laufen', 'lief', 'gelaufen'], 'laufen',
            'Die Grundform (der Infinitiv) ist die Form, die im Wörterbuch steht. Sie endet meist auf -en oder -n: laufen. „läuft“, „lief“ und „gelaufen“ sind gebeugte Formen.',
            'Die Grundform eines Verbs von gebeugten Formen unterscheiden.',
            ['Die Grundform findest du so im Wörterbuch.', 'Frage dich: Wie heißt das Verb mit „wir“ im Präsens?'], [RLP, G_FORMEN]))
T.append(sa('personalform-schwimmen', 'grundform-personalform', 'personalform', 'easy',
            'Setze „schwimmen“ in der passenden Personalform im Präsens ein: Mein Bruder ___ im See.',
            'schwimmt', [],
            'Zu „mein Bruder“ (er) passt die Endung -t: Mein Bruder schwimmt im See.',
            'Verben in der passenden Personalform bilden.',
            ['Ersetze „mein Bruder“ durch „er“.', 'Bei „er“ endet das Verb im Präsens meist auf -t.'], [RLP, G_FORMEN]))
T.append(sa('personalform-lesen', 'grundform-personalform', 'personalform', 'medium',
            'Setze „lesen“ in der passenden Personalform im Präsens ein: Du ___ ein spannendes Buch.',
            'liest', [],
            'Bei „lesen“ ändert sich der Selbstlaut: ich lese, du liest, er liest. Weil der Wortstamm schon auf -s endet, hängt man bei „du“ nur -t an: du liest.',
            'Verben in der passenden Personalform bilden, auch wenn sich der Wortstamm ändert.',
            ['Bei „du“ und „er“ wird aus dem e in „lesen“ ein ie.', 'Bei „du“ hängt man hier nur ein -t an, weil der Wortstamm schon auf -s endet.'], [RLP, G_FORMEN]))
T.append(matching('personalform-gehen', 'grundform-personalform', 'personalform', 'easy',
                  'Ordne jeder Person die passende Form von „gehen“ im Präsens zu.',
                  [('ich', 'gehe'), ('du', 'gehst'), ('wir', 'gehen'), ('ihr', 'geht')],
                  'ich gehe, du gehst, wir gehen, ihr geht. Die Endung des Verbs richtet sich nach der Person.',
                  'Die Personalformen eines Verbs im Präsens bilden.',
                  ['Sprich die Sätze laut: „Ich gehe …“, „Du gehst …“.', 'Bei „wir“ sieht die Personalform aus wie die Grundform.'], [RLP, G_FORMEN]))

# ── B: Zeitformen erkennen (RLP Standard C/B: verschiedene Tempora von Verben unterscheiden)
T.append(tense('erkennen-malt', 'easy', 'Lina malt ein Bild für ihre Oma.', 'Präsens',
               '„malt“ ist eine einteilige Form in der Gegenwart. Lina tut es jetzt: Präsens.',
               ['Passiert das jetzt, früher oder später?', 'Es gibt nur ein Verb und kein Hilfsverb wie „hat“ oder „wird“.']))
T.append(tense('erkennen-spielten', 'easy', 'Die Kinder spielten den ganzen Nachmittag Fußball.', 'Präteritum',
               '„spielten“ hat die Endung -te(n). Das ist das Kennzeichen des Präteritums bei vielen Verben.',
               ['Achte auf die Endung von „spielten“.', 'Die Endung -te zeigt eine Vergangenheit an, die nur aus einem Wort besteht.']))
T.append(tense('erkennen-gefahren', 'easy', 'Wir sind mit dem Fahrrad zum See gefahren.', 'Perfekt',
               'Das Perfekt besteht aus zwei Teilen: „sind“ (Form von „sein“) und „gefahren“.',
               ['Wie viele Teile hat das Verb in diesem Satz?', 'Eine Form von „haben“ oder „sein“ plus „ge…“ ergibt diese Zeitform.']))
T.append(tense('erkennen-aufraeumen', 'easy', 'Morgen werde ich mein Zimmer aufräumen.', 'Futur',
               '„werde … aufräumen“: eine Form von „werden“ und die Grundform. So bildet man das Futur.',
               ['Welches Hilfsverb steht im Satz?', '„werden“ + Grundform zeigt etwas an, das noch kommt.']))
T.append(tense('erkennen-bellte', 'easy', 'Der Hund bellte laut am Gartenzaun.', 'Präteritum',
               '„bellte“ besteht aus einem Wort und hat die Endung -te: Präteritum.',
               ['Ist das Verb ein Wort oder zwei?', 'Achte auf die Endung -te.']))
T.append(tense('erkennen-vergessen', 'medium', 'Ich habe mein Pausenbrot vergessen.', 'Perfekt',
               '„habe … vergessen“ ist zweiteilig: eine Form von „haben“ und eine zweite Verbform am Satzende. Das ist das Perfekt. Bei „vergessen“ fehlt das „ge-“, weil das Verb schon mit „ver-“ beginnt.',
               ['Suche alle Teile des Verbs im Satz.', '„habe“ ist hier ein Hilfsverb.']))
T.append(tense('erkennen-zoo', 'easy', 'Nächste Woche wird unsere Klasse den Zoo besuchen.', 'Futur',
               '„wird … besuchen“: Form von „werden“ + Grundform. Das ist das Futur.',
               ['Welche zwei Teile gehören zum Verb?', 'Die Grundform „besuchen“ steht am Satzende.']))
T.append(tense('erkennen-fruehstueckt', 'medium', 'Jeden Morgen frühstückt Paul mit seiner Schwester.', 'Präsens',
               'Das Präsens steht auch für Dinge, die immer wieder passieren. „frühstückt“ ist Präsens.',
               ['„Jeden Morgen“ beschreibt eine Gewohnheit.', 'Das Verb hat nur einen Teil und keine Endung -te.']))
T.append(tense('erkennen-gegangen-gestern', 'hard', 'Gestern sind wir ins Kino gegangen.', 'Perfekt',
               '„Gestern“ zeigt nur, dass es vorbei ist. Ob Präteritum oder Perfekt, erkennst du an der Verbform: „sind … gegangen“ ist zweiteilig, also Perfekt.',
               ['Das Signalwort allein reicht hier nicht. Schau dir die Verbform an.', 'Hat das Verb einen oder zwei Teile?']))
T.append(tense('erkennen-lief', 'medium', 'Tim lief schnell zur Haltestelle.', 'Präteritum',
               '„lief“ ist das Präteritum von „laufen“. Bei manchen Verben ändert sich im Präteritum der Selbstlaut: laufen – lief.',
               ['Wie heißt die Grundform von „lief“?', 'Es gibt kein Hilfsverb, und „lief“ ist nicht die Form von jetzt.']))
T.append(tense('erkennen-wird-kommen', 'medium', 'Oma wird am Wochenende einen Kuchen mitbringen.', 'Futur',
               '„wird … mitbringen“ ist Futur: Form von „werden“ + Grundform.',
               ['Welche Form von „werden“ steht im Satz?', 'Die Grundform steht ganz am Ende des Satzes.']))
T.append(tense('erkennen-schreibt', 'medium', 'Gerade schreibt Mia einen Brief an ihre Freundin.', 'Präsens',
               '„Gerade“ und „schreibt“ zeigen: Es passiert jetzt. Präsens.',
               ['Was bedeutet „gerade“?', 'Das Verb besteht aus einem Teil.']))

T.append(sc('futur-satz', 'erkennen', 'zeitform-erkennen', 'medium', 'Welcher Satz steht im Futur?',
            ['Ich werde dir helfen.', 'Ich half dir gern.', 'Ich habe dir geholfen.', 'Ich helfe dir jetzt.'],
            'Ich werde dir helfen.',
            'Nur „werde … helfen“ ist aus „werden“ und der Grundform gebildet. Das ist das Futur.',
            'Das Futur an „werden“ + Grundform erkennen.',
            ['Suche den Satz mit einer Form von „werden“.', 'Im Futur steht die Grundform am Satzende.'], [RLP, G_FORMEN]))
T.append(sc('praeteritum-satz', 'erkennen', 'zeitform-erkennen', 'medium', 'Welcher Satz steht im Präteritum?',
            ['Sie hat laut gelacht.', 'Sie lachte sehr laut.', 'Sie wird laut lachen.', 'Sie lacht ganz laut.'],
            'Sie lachte sehr laut.',
            '„lachte“ hat die Endung -te und besteht aus einem Wort. Das ist das Präteritum.',
            'Das Präteritum von anderen Zeitformen unterscheiden.',
            ['Das Präteritum hat keinen Hilfsverb-Teil.', 'Achte auf die Endung -te.'], [RLP, G_TEMPUS]))
T.append(sc('maerchen', 'erkennen', 'zeitform-verwenden', 'medium',
            'In welcher Zeitform steht dieser Märchenanfang? „Es war einmal ein König, der hatte drei Töchter.“',
            [t for _, t in TENSES], 'Präteritum',
            '„war“ und „hatte“ sind einteilige Vergangenheitsformen: Präteritum. Märchen und andere aufgeschriebene Geschichten stehen meistens im Präteritum.',
            'Das Präteritum in einer erzählten Geschichte erkennen.',
            ['Schau dir „war“ und „hatte“ an.', 'Wie heißen die Formen von „sein“ und „haben“ in der Gegenwart?'], [RLP, G_TEMPUS]))
T.append(sc('muendlich-perfekt', 'erkennen', 'zeitform-verwenden', 'medium',
            'In der Pause erzählst du: „Am Wochenende habe ich Fußball gespielt.“ In welcher Zeitform steht dein Satz?',
            [t for _, t in TENSES], 'Perfekt',
            '„habe … gespielt“ ist zweiteilig: eine Form von „haben“ und eine ge-Form. Das ist das Perfekt. Wenn wir mündlich von etwas Vergangenem erzählen, benutzen wir meistens das Perfekt.',
            'Das Perfekt erkennen und wissen, dass man es beim mündlichen Erzählen oft benutzt.',
            ['Wie viele Teile hat das Verb in diesem Satz?', '„habe“ ist hier ein Hilfsverb.'], [RLP, G_TEMPUS]))

# ── C: Formen bilden
T.append(sa('praeteritum-lachen', 'bilden', 'praeteritum-bilden', 'easy',
            'Setze „lachen“ im Präteritum ein: Gestern ___ wir viel.', 'lachten', [],
            'Regelmäßige Verben bekommen im Präteritum -te: wir lachten.',
            'Das Präteritum regelmäßiger Verben bilden.',
            ['Hänge an den Wortstamm „lach“ die Endung für „wir“ an.', 'Die Endung ist -ten: wir spielten, wir lachten.'], [RLP, G_TEMPUS]))
T.append(sa('praeteritum-laufen', 'bilden', 'praeteritum-bilden', 'medium',
            'Setze „laufen“ im Präteritum ein: Tom ___ schnell nach Hause.', 'lief', [],
            '„laufen“ ist ein unregelmäßiges Verb: laufen – lief – gelaufen.',
            'Das Präteritum unregelmäßiger Verben bilden.',
            ['„laufen“ bekommt im Präteritum keine Endung -te.', 'Der Selbstlaut ändert sich zu „ie“.'], [RLP, G_TEMPUS]))
T.append(sa('praeteritum-singen', 'bilden', 'praeteritum-bilden', 'medium',
            'Setze „singen“ im Präteritum ein: Die Klasse ___ ein Lied.', 'sang', [],
            '„singen“ ist unregelmäßig: singen – sang – gesungen.',
            'Das Präteritum unregelmäßiger Verben bilden.',
            ['Aus dem i in „singen“ wird im Präteritum ein anderer Selbstlaut.', 'Der Selbstlaut wird zu „a“.'], [RLP, G_TEMPUS]))
T.append(sa('praeteritum-gehen', 'bilden', 'praeteritum-bilden', 'medium',
            'Setze „gehen“ im Präteritum ein: Ich ___ früh ins Bett.', 'ging', [],
            '„gehen“ ist unregelmäßig: gehen – ging – gegangen.',
            'Das Präteritum unregelmäßiger Verben bilden.',
            ['„gehen“ bekommt im Präteritum keine Endung -te.', 'Die Form hat vier Buchstaben und beginnt mit „g“.'], [RLP, G_TEMPUS]))
T.append(sa('partizip-bauen', 'bilden', 'perfekt-bilden', 'easy',
            'Ergänze das Perfekt von „bauen“: Wir haben eine Sandburg ___.', 'gebaut', [],
            'Bei regelmäßigen Verben bildet man die Perfekt-Form mit ge- und -t: bauen – gebaut.',
            'Die zweite Verbform für das Perfekt bilden.',
            ['Die Form beginnt mit „ge“.', 'Wie bei „spielen – gespielt“.'], [RLP, G_FORMEN]))
T.append(sa('partizip-springen', 'bilden', 'perfekt-bilden', 'medium',
            'Ergänze das Perfekt von „springen“: Ich bin über den Bach ___.', 'gesprungen', [],
            '„springen“ ist unregelmäßig: springen – sprang – gesprungen.',
            'Die Perfekt-Form unregelmäßiger Verben bilden.',
            ['Die Form beginnt mit „ge“ und endet auf „en“.', 'Der Selbstlaut ändert sich zu „u“.'], [RLP, G_FORMEN]))
T.append(sa('hilfsverb-sein', 'bilden', 'perfekt-hilfsverb', 'medium',
            'Ergänze „haben“ oder „sein“ in der passenden Form: Lisa ___ nach Berlin gefahren.', 'ist', [],
            'Bei Verben der Bewegung von einem Ort zum anderen bildet man das Perfekt meist mit „sein“: Lisa ist nach Berlin gefahren.',
            'Entscheiden, ob das Perfekt mit „haben“ oder „sein“ gebildet wird.',
            ['Lisa bewegt sich von einem Ort zu einem anderen.', 'Bei Ortswechsel nimmt man meist „sein“. Welche Form passt zu „Lisa“?'], [RLP, G_HILFS]))
T.append(sa('hilfsverb-haben', 'bilden', 'perfekt-hilfsverb', 'medium',
            'Ergänze „haben“ oder „sein“ in der passenden Form: Wir ___ einen Kuchen gebacken.', 'haben', [],
            'Die meisten Verben bilden das Perfekt mit „haben“: Wir haben einen Kuchen gebacken.',
            'Entscheiden, ob das Perfekt mit „haben“ oder „sein“ gebildet wird.',
            ['Beim Backen bewegt man sich nicht von einem Ort zum anderen.', 'Welche Form von „haben“ passt zu „wir“?'], [RLP, G_HILFS]))
T.append(sc('hilfsverb-einschlafen', 'bilden', 'perfekt-hilfsverb', 'hard',
            'Welcher Satz ist richtig gebildet?',
            ['Das Baby ist eingeschlafen.', 'Das Baby hat eingeschlafen.', 'Das Baby wird eingeschlafen.', 'Das Baby war einschlafen.'],
            'Das Baby ist eingeschlafen.',
            'Beim Einschlafen verändert sich der Zustand: Das Baby war wach und schläft dann. Bei solchen Verben bildet man das Perfekt mit „sein“.',
            'Das Perfekt bei Verben der Veränderung mit „sein“ bilden.',
            ['Im Perfekt steht eine Form von „haben“ oder „sein“.', 'Wach → schlafend: Der Zustand ändert sich.'], [RLP, G_HILFS]))
T.append(sa('futur-werdet', 'bilden', 'futur-bilden', 'easy',
            'Setze die passende Form von „werden“ ein: Ihr ___ das Spiel bestimmt gewinnen.', 'werdet', [],
            'Das Futur bildet man mit „werden“ und der Grundform. Zu „ihr“ gehört „werdet“.',
            'Das Futur mit der passenden Form von „werden“ bilden.',
            ['ich werde, du wirst, er wird, wir werden, ihr …', 'Bei „ihr“ endet das Verb auf -t.'], [RLP, G_FORMEN]))

# Umformen
T.append(sc('umformen-perfekt', 'umformen', 'zeitform-umformen', 'medium',
            'Wie heißt der Satz „Ich esse einen Apfel.“ im Perfekt?',
            ['Ich habe einen Apfel gegessen.', 'Ich bin einen Apfel gegessen.', 'Ich habe einen Apfel geesst.', 'Ich werde einen Apfel essen.'],
            'Ich habe einen Apfel gegessen.',
            'Perfekt: Form von „haben“ + ge-Form am Satzende. „essen“ ist unregelmäßig: gegessen. „geesst“ gibt es nicht, und beim Essen bewegt man sich nicht von einem Ort zum anderen, also „haben“, nicht „sein“.',
            'Einen Satz vom Präsens ins Perfekt setzen.',
            ['Du brauchst eine Form von „haben“ oder „sein“ und eine Form mit „ge-“.', '„essen“ ist unregelmäßig. Die ge-Form endet auf -en.'], [RLP, G_FORMEN]))
T.append(sc('umformen-futur', 'umformen', 'zeitform-umformen', 'medium',
            'Wie heißt der Satz „Wir spielen im Garten.“ im Futur?',
            ['Wir werden im Garten spielen.', 'Wir spielten im Garten.', 'Wir werden im Garten gespielt.', 'Wir haben im Garten gespielt.'],
            'Wir werden im Garten spielen.',
            'Futur: Form von „werden“ + Grundform am Satzende: Wir werden im Garten spielen. „gespielt“ ist keine Grundform.',
            'Einen Satz vom Präsens ins Futur setzen.',
            ['Zu „wir“ gehört „werden“.', 'Am Satzende steht die Grundform, so wie im Wörterbuch.'], [RLP, G_FORMEN]))
T.append(sc('umformen-praeteritum', 'umformen', 'zeitform-umformen', 'hard',
            'Wie heißt der Satz „Der Vogel fliegt über das Haus.“ im Präteritum?',
            ['Der Vogel flog über das Haus.', 'Der Vogel fliegte über das Haus.', 'Der Vogel ist über das Haus geflogen.', 'Der Vogel wird über das Haus fliegen.'],
            'Der Vogel flog über das Haus.',
            '„fliegen“ ist unregelmäßig: fliegen – flog – geflogen. „fliegte“ gibt es nicht. „ist … geflogen“ ist Perfekt, „wird … fliegen“ ist Futur.',
            'Einen Satz vom Präsens ins Präteritum setzen.',
            ['Das Präteritum braucht kein Hilfsverb.', '„fliegen“ ist unregelmäßig: Aus „ie“ wird „o“.'], [RLP, G_TEMPUS]))

# ── D: Signalwörter und Begriffe
T.append(matching('signalwoerter-zeitstufe', 'signalwoerter', 'zeitstufe', 'easy',
                  'Ordne jedem Signalwort die passende Zeit zu.',
                  [('gestern', 'Vergangenheit'), ('jetzt', 'Gegenwart'), ('nächstes Jahr', 'Zukunft')],
                  'Signalwörter zeigen, wann etwas geschieht: gestern (vorbei), jetzt (gerade), nächstes Jahr (kommt noch).',
                  'Signalwörter einer Zeit zuordnen.',
                  ['Was ist schon vorbei, was passiert gerade, was kommt noch?', '„nächstes Jahr“ liegt noch vor uns.'], [RLP, G_TEMPUS]))
T.append(matching('begriffe', 'begriffe', 'fachbegriffe', 'easy',
                  'Ordne jedem deutschen Namen den Fachbegriff zu.',
                  [('Gegenwart', 'Präsens'), ('Vergangenheit', 'Präteritum'), ('Zukunft', 'Futur')],
                  'Gegenwart = Präsens, Vergangenheit = Präteritum, Zukunft = Futur. Das Perfekt ist eine weitere Form, mit der man über Vergangenes spricht.',
                  'Die deutschen Namen und Fachbegriffe der Zeitformen verbinden.',
                  ['„Futur“ klingt wie das englische Wort „future“.', 'Das Präsens ist die Zeitform für jetzt.'], [RLP]))
T.append(sc('signalwort-gestern', 'signalwoerter', 'zeitstufe', 'easy',
            'Welches Wort passt in die Lücke? „___ regnete es den ganzen Tag.“',
            ['Gestern', 'Morgen', 'Übermorgen', 'Nächste Woche'], 'Gestern',
            '„regnete“ steht im Präteritum, also ist es schon vorbei. Nur „Gestern“ passt zur Vergangenheit.',
            'Signalwörter passend zur Zeitform verwenden.',
            ['In welcher Zeitform steht „regnete“?', 'Gesucht ist ein Wort für die Vergangenheit.'], [RLP, G_TEMPUS]))

# ── E: Zeitliche Abfolgen (RLP Standard C/C: zeitliche Abfolgen mit passenden Konjunktionen bzw. Adverbien darstellen)
T.append(ordering('abfolge-kuchen', 'abfolge', 'zeitliche-abfolge', 'easy',
                  'Bringe die Sätze in die richtige Reihenfolge.',
                  ['Zuerst haben wir den Teig gerührt.', 'Dann haben wir den Teig in die Form gefüllt.',
                   'Danach hat der Kuchen eine Stunde im Ofen gebacken.', 'Zum Schluss haben wir den Kuchen gegessen.'],
                  '„Zuerst“ steht am Anfang, „zum Schluss“ am Ende. Dazwischen hilft der Inhalt: Der Teig muss in die Form, bevor er backen kann.',
                  'Zeitliche Abfolgen mit Wörtern wie „zuerst“, „dann“ und „zum Schluss“ darstellen.',
                  ['Welcher Satz beginnt mit „Zuerst“?', 'Was muss passieren, bevor der Kuchen in den Ofen kann?'], [RLP]))
T.append(ordering('abfolge-morgen', 'abfolge', 'zeitliche-abfolge', 'medium',
                  'Bringe Emmas Morgen in die richtige Reihenfolge.',
                  ['Als der Wecker klingelte, wachte Emma auf.', 'Dann stand sie auf.',
                   'Danach zog sie ihre Jacke und ihre Schuhe an.', 'Am Ende lief sie zum Schulbus.'],
                  'Erst wacht Emma auf, dann steht sie auf. Jacke und Schuhe zieht sie an, bevor sie losgeht. „Am Ende“ zeigt den letzten Schritt.',
                  'Zeitliche Abfolgen mit passenden Wörtern erkennen.',
                  ['Womit beginnt ein Morgen?', '„Am Ende“ zeigt den letzten Schritt.'], [RLP]))
T.append(sc('abfolge-bevor', 'abfolge', 'zeitliche-abfolge', 'medium',
            'Welches Wort passt in die Lücke? „Wir putzen uns die Zähne, ___ wir ins Bett gehen.“',
            ['bevor', 'weil', 'obwohl', 'ob'], 'bevor',
            '„bevor“ zeigt, dass etwas früher passiert als etwas anderes: erst Zähne putzen, dann ins Bett.',
            'Zeitliche Abfolgen mit Konjunktionen wie „bevor“ darstellen.',
            ['Was passiert zuerst, was danach?', 'Gesucht ist ein Wort, das eine Reihenfolge in der Zeit angibt.'], [RLP]))
T.append(sc('abfolge-waehrend', 'abfolge', 'zeitliche-abfolge', 'medium',
            'Welches Wort zeigt, dass zwei Dinge zur gleichen Zeit passieren?',
            ['während', 'danach', 'zuerst', 'zum Schluss'], 'während',
            '„während“ verbindet zwei Handlungen, die gleichzeitig ablaufen: Während Mama kocht, deckt Ben den Tisch.',
            'Gleichzeitigkeit mit „während“ ausdrücken.',
            ['Drei der Wörter beschreiben eine Reihenfolge.', 'Bilde Sätze: „___ ich lese, hört Opa Radio.“'], [RLP]))
T.append(sc('abfolge-letztes', 'abfolge', 'zeitliche-abfolge', 'easy',
            'Mit welchem Ausdruck zeigst du, dass etwas als Letztes passiert?',
            ['zuerst', 'anschließend', 'zum Schluss', 'vorher'], 'zum Schluss',
            '„zum Schluss“ (oder „am Ende“, „schließlich“) kündigt den letzten Schritt an.',
            'Ausdrücke für den Abschluss einer Abfolge kennen.',
            ['„zuerst“ steht am Anfang.', 'Denk an das Ende einer Geschichte.'], [RLP]))

# ── F: Bildung der Zeitformen (Wissen)
T.append(sc('bildung-perfekt', 'bilden', 'perfekt-bilden', 'hard', 'Woraus wird das Perfekt gebildet?',
            ['aus „haben“ oder „sein“ und einer Form wie „gespielt“',
             'aus „werden“ und der Grundform, zum Beispiel „spielen“',
             'aus nur einer Verbform mit der Endung -te am Ende',
             'aus der Grundform ohne ein weiteres Wort im Satz'],
            'aus „haben“ oder „sein“ und einer Form wie „gespielt“',
            'Das Perfekt ist zweiteilig: Hilfsverb „haben“ oder „sein“ + eine Form mit ge- (gespielt, gelaufen).',
            'Wissen, wie das Perfekt gebildet wird.',
            ['Denk an „Ich habe gespielt.“', '„werden“ + Grundform ist das Futur.'], [RLP, G_FORMEN]))


# ══ RC23: Ausbau nach Rückmeldung des Projektinhabers (mehr Perfekt/Futur, abwechslungsreicher,
#    Aufgaben zur reinen Reihenfolge ohne Verbbezug aus der Einheit genommen) ══
KEYS_V1 = [t['id'] for t in T]

# Präsens
T.append(sa('praesens-fahren', 'x', 'personalform', 'medium',
            'Setze „fahren“ im Präsens ein: Paula ___ mit dem Bus zur Schule.', 'fährt', ['faehrt'],
            'Bei „fahren“ wird im Präsens bei „du“ und „er/sie“ aus a ein ä: du fährst, sie fährt.',
            'Verben im Präsens bilden, auch wenn sich der Selbstlaut ändert.',
            ['Ersetze „Paula“ durch „sie“.', 'Aus dem a wird ein ä, die Endung ist -t.'], [RLP, G_FORMEN]))
T.append(sa('praesens-sprechen', 'x', 'personalform', 'medium',
            'Setze „sprechen“ im Präsens ein: Du ___ sehr deutlich.', 'sprichst', [],
            'Bei „sprechen“ wird im Präsens bei „du“ und „er/sie“ aus e ein i: du sprichst, er spricht.',
            'Verben im Präsens bilden, auch wenn sich der Selbstlaut ändert.',
            ['Bei „du“ endet das Verb auf -st.', 'Aus dem e in „sprechen“ wird ein i.'], [RLP, G_FORMEN]))
T.append(sa('praesens-erzaehlen', 'x', 'personalform', 'easy',
            'Setze „erzählen“ im Präsens ein: Jeden Abend ___ Oma uns eine Geschichte.', 'erzählt', ['erzaehlt'],
            'Zu „Oma“ (sie) passt die Endung -t: Oma erzählt. „Jeden Abend“ zeigt, dass es immer wieder passiert – dafür nimmt man das Präsens.',
            'Verben in der passenden Personalform im Präsens bilden.',
            ['Ersetze „Oma“ durch „sie“.', 'Bei „sie“ endet das Verb im Präsens auf -t.'], [RLP, G_FORMEN]))
T.append(sc('praesens-satz', 'x', 'zeitform-erkennen', 'easy', 'Welcher Satz steht im Präsens?',
            ['Wir backen einen Kuchen.', 'Wir backten einen Kuchen.', 'Wir haben einen Kuchen gebacken.', 'Wir werden einen Kuchen backen.'],
            'Wir backen einen Kuchen.',
            '„backen“ ist hier eine einteilige Form der Gegenwart: Präsens. „backten“ ist Präteritum, „haben … gebacken“ Perfekt, „werden … backen“ Futur.',
            'Das Präsens von anderen Zeitformen unterscheiden.',
            ['Im Präsens hat das Verb nur einen Teil.', 'Das Präsens hat keine Endung -te.'], [RLP, G_TEMPUS]))
T.append(sc('praesens-seid', 'x', 'personalform', 'medium', 'Welches Wort passt? „Ihr ___ heute sehr fleißig.“',
            ['seid', 'seit', 'sind', 'sein'], 'seid',
            'Zu „ihr“ gehört die Form „seid“ von „sein“. „seit“ mit t ist ein Zeitwort wie in „seit gestern“.',
            'Die Personalformen von „sein“ im Präsens bilden.',
            ['ich bin, du bist, er ist, wir sind, ihr …', 'Die Verbform von „sein“ schreibt man mit d am Ende.'], [RLP, G_FORMEN]))
T.append(sc('praesens-hat', 'x', 'personalform', 'easy', 'Welche Form von „haben“ passt im Präsens? „Mein Opa ___ einen großen Garten.“',
            ['hat', 'hast', 'habt', 'haben'], 'hat',
            'Zu „mein Opa“ (er) gehört „hat“: ich habe, du hast, er hat.',
            'Die Personalformen von „haben“ im Präsens bilden.',
            ['Ersetze „mein Opa“ durch „er“.', '„hast“ gehört zu „du“, „habt“ zu „ihr“.'], [RLP, G_FORMEN]))
T.append(matching('praesens-laufen', 'x', 'personalform', 'medium', 'Ordne jeder Person die passende Form von „laufen“ im Präsens zu.',
                  [('ich', 'laufe'), ('du', 'läufst'), ('er', 'läuft'), ('wir', 'laufen')],
                  'ich laufe, du läufst, er läuft, wir laufen. Bei „du“ und „er“ wird aus au ein äu.',
                  'Die Personalformen eines Verbs im Präsens bilden.',
                  ['Bei „wir“ sieht die Form aus wie die Grundform.', 'Bei „du“ endet das Verb auf -st.'], [RLP, G_FORMEN]))
T.append(tense('erkennen-schneit', 'easy', 'Im Winter schneit es oft.', 'Präsens',
               '„schneit“ ist einteilig und steht in der Gegenwart. Das Präsens beschreibt auch, was immer wieder passiert.',
               ['„oft“ beschreibt etwas, das immer wieder passiert.', 'Gibt es ein Hilfsverb oder die Endung -te?']))

# Präteritum
T.append(matching('praeteritum-formen', 'x', 'praeteritum-bilden', 'medium', 'Ordne jeder Grundform die passende Präteritumform zu.',
                  [('gehen', 'ging'), ('sehen', 'sah'), ('kommen', 'kam'), ('finden', 'fand')],
                  'Alle vier Verben sind unregelmäßig: gehen – ging, sehen – sah, kommen – kam, finden – fand.',
                  'Präteritumformen unregelmäßiger Verben kennen.',
                  ['Sprich: „Gestern ging ich …“, „Gestern sah ich …“.', 'Beginnt die Form mit demselben Buchstaben wie die Grundform?'], [RLP, G_TEMPUS]))
T.append(sa('praeteritum-sein', 'x', 'praeteritum-bilden', 'easy', 'Setze „sein“ im Präteritum ein: Gestern ___ es sehr kalt.', 'war', [],
            'Das Präteritum von „sein“ heißt „war“: ich war, es war, wir waren.',
            'Das Präteritum von „sein“ bilden.',
            ['So beginnen viele Märchen: „Es ___ einmal …“', 'Die Form hat drei Buchstaben.'], [RLP, G_TEMPUS]))
T.append(sa('praeteritum-rufen', 'x', 'praeteritum-bilden', 'medium', 'Setze „rufen“ im Präteritum ein: Mama ___ uns zum Essen.', 'rief', [],
            '„rufen“ ist unregelmäßig: rufen – rief – gerufen.',
            'Das Präteritum unregelmäßiger Verben bilden.',
            ['„rufen“ bekommt im Präteritum keine Endung -te.', 'Der Selbstlaut wird zu „ie“, wie bei „laufen – lief“.'], [RLP, G_TEMPUS]))
T.append(sc('praeteritum-bringen', 'x', 'praeteritum-bilden', 'hard', 'Welche Präteritumform von „bringen“ ist richtig? „Der Hund ___ den Ball zurück.“',
            ['brachte', 'bringte', 'brang', 'bringt'], 'brachte',
            '„bringen“ ist unregelmäßig: bringen – brachte – gebracht. „bringte“ und „brang“ gibt es nicht. „bringt“ ist Präsens.',
            'Das Präteritum unregelmäßiger Verben bilden.',
            ['Denk an das Perfekt: „Er hat den Ball gebracht.“', 'Die Präteritumform ähnelt „gebracht“.'], [RLP, G_TEMPUS]))
T.append(sc('praeteritum-geschichte', 'x', 'zeitform-verwenden', 'medium',
            'Die Geschichte soll im Präteritum bleiben. Welche Form passt? „Es war einmal ein Fuchs. Er ___ sehr hungrig.“',
            ['war', 'ist', 'wird sein', 'ist gewesen'], 'war',
            'In einer Geschichte bleibt man bei einer Zeitform. „Es war einmal“ steht im Präteritum, also: Er war sehr hungrig.',
            'In einer Geschichte bei einer Zeitform bleiben.',
            ['In welcher Zeitform steht „Es war einmal“?', 'Gesucht ist eine einteilige Vergangenheitsform.'], [RLP, G_TEMPUS]))

# Perfekt
T.append(sa('perfekt-schreiben', 'x', 'perfekt-bilden', 'medium', 'Ergänze das Perfekt von „schreiben“: Ich habe einen Brief ___.', 'geschrieben', [],
            '„schreiben“ ist unregelmäßig: schreiben – schrieb – geschrieben.',
            'Die Perfekt-Form unregelmäßiger Verben bilden.',
            ['Die Form beginnt mit „ge“ und endet auf „en“.', 'Aus „ei“ wird „ie“.'], [RLP, G_FORMEN]))
T.append(sa('perfekt-kaufen', 'x', 'perfekt-bilden', 'easy', 'Ergänze das Perfekt von „kaufen“: Papa hat Brot ___.', 'gekauft', [],
            'Regelmäßige Verben bilden die Perfekt-Form mit ge- und -t: kaufen – gekauft.',
            'Die Perfekt-Form regelmäßiger Verben bilden.',
            ['Die Form beginnt mit „ge“.', 'Wie bei „spielen – gespielt“.'], [RLP, G_FORMEN]))
T.append(sa('hilfsverb-gerannt', 'x', 'perfekt-hilfsverb', 'medium', 'Ergänze „haben“ oder „sein“ in der passenden Form: Die Kinder ___ in den Park gerannt.', 'sind', [],
            'Die Kinder bewegen sich von einem Ort zum anderen. Dann bildet man das Perfekt mit „sein“: Die Kinder sind gerannt.',
            'Entscheiden, ob das Perfekt mit „haben“ oder „sein“ gebildet wird.',
            ['Bewegen sich die Kinder von einem Ort zu einem anderen?', 'Welche Form von „sein“ passt zu „die Kinder“ (sie)?'], [RLP, G_HILFS]))
T.append(sa('hilfsverb-hast', 'x', 'perfekt-hilfsverb', 'medium', 'Ergänze „haben“ oder „sein“ in der passenden Form: Du ___ dein Zimmer aufgeräumt.', 'hast', [],
            'Beim Aufräumen geht man nicht von einem Ort zum anderen. Das Perfekt wird mit „haben“ gebildet: Du hast aufgeräumt.',
            'Entscheiden, ob das Perfekt mit „haben“ oder „sein“ gebildet wird.',
            ['Die meisten Verben nehmen „haben“.', 'Welche Form von „haben“ passt zu „du“?'], [RLP, G_HILFS]))
T.append(matching('perfekt-formen', 'x', 'perfekt-bilden', 'medium', 'Ordne jeder Grundform die passende Perfekt-Form zu.',
                  [('lesen', 'gelesen'), ('trinken', 'getrunken'), ('malen', 'gemalt'), ('schwimmen', 'geschwommen')],
                  'Ich habe gelesen, getrunken, gemalt; ich bin geschwommen. Regelmäßige Verben enden auf -t (gemalt), viele unregelmäßige auf -en.',
                  'Perfekt-Formen regelmäßiger und unregelmäßiger Verben kennen.',
                  ['Sprich: „Ich habe … gelesen.“', 'Achte auf den Selbstlaut: trinken – getrunken.'], [RLP, G_FORMEN]))
T.append(sc('perfekt-richtig', 'x', 'perfekt-bilden', 'medium', 'In welchem Satz ist das Perfekt richtig gebildet?',
            ['Ich habe Musik gehört.', 'Ich bin Musik gehört.', 'Ich habe Musik gehören.', 'Ich habe Musik gehörte.'],
            'Ich habe Musik gehört.',
            'Perfekt: „habe“ + ge-Form „gehört“. Beim Musikhören bewegt man sich nicht fort, also „haben“. „gehören“ ist die Grundform, „gehörte“ ist Präteritum.',
            'Das Perfekt richtig bilden.',
            ['Am Satzende steht eine Form mit „ge-“, die auf -t endet.', 'Braucht „hören“ „haben“ oder „sein“?'], [RLP, G_FORMEN]))
T.append(sc('perfekt-satz', 'x', 'zeitform-erkennen', 'easy', 'Welcher Satz steht im Perfekt?',
            ['Tom ist nach Hause gekommen.', 'Tom kam heute spät nach Hause.', 'Tom wird nach Hause kommen.', 'Tom kommt bald nach Hause.'],
            'Tom ist nach Hause gekommen.',
            '„ist … gekommen“: Form von „sein“ + ge-Form. Das ist das Perfekt.',
            'Das Perfekt von anderen Zeitformen unterscheiden.',
            ['Das Perfekt hat zwei Teile.', 'Eine Form von „haben“ oder „sein“ plus eine ge-Form.'], [RLP, G_TEMPUS]))
T.append(tense('erkennen-geholfen', 'medium', 'Lea hat ihrer Mutter beim Kochen geholfen.', 'Perfekt',
               '„hat … geholfen“ ist zweiteilig: Form von „haben“ + ge-Form. Das ist das Perfekt.',
               ['Suche alle Teile des Verbs.', '„hat“ ist hier ein Hilfsverb.']))

# Futur
T.append(sa('futur-wirst', 'x', 'futur-bilden', 'easy', 'Setze die passende Form von „werden“ ein: Du ___ morgen bestimmt gewinnen.', 'wirst', [],
            'Futur: „werden“ + Grundform. Zu „du“ gehört „wirst“.',
            'Das Futur mit der passenden Form von „werden“ bilden.',
            ['ich werde, du …', 'Bei „du“ endet die Form auf -st.'], [RLP, G_FORMEN]))
T.append(sa('futur-werde', 'x', 'futur-bilden', 'easy', 'Setze die passende Form von „werden“ ein: Ich ___ nächstes Jahr Gitarre lernen.', 'werde', [],
            'Futur: „werden“ + Grundform. Zu „ich“ gehört „werde“.',
            'Das Futur mit der passenden Form von „werden“ bilden.',
            ['Bei „ich“ endet die Form auf -e.', 'ich ___, du wirst, er wird'], [RLP, G_FORMEN]))
T.append(sa('futur-grundform', 'x', 'futur-bilden', 'easy', 'Setze „fahren“ passend ein: Wir werden im Sommer ans Meer ___.', 'fahren', [],
            'Im Futur steht am Satzende die Grundform: Wir werden fahren.',
            'Wissen, dass im Futur die Grundform am Satzende steht.',
            ['Nach „werden“ steht das Verb so wie im Wörterbuch.', 'Die Form wird nicht verändert.'], [RLP, G_FORMEN]))
T.append(matching('futur-werden', 'x', 'futur-bilden', 'medium', 'Ordne jeder Person die passende Form von „werden“ zu.',
                  [('ich', 'werde'), ('du', 'wirst'), ('er', 'wird'), ('ihr', 'werdet')],
                  'ich werde, du wirst, er wird, ihr werdet. Diese Formen brauchst du für das Futur.',
                  'Die Formen von „werden“ für das Futur kennen.',
                  ['Bei „du“ endet die Form auf -st.', 'Bei „ihr“ endet die Form auf -t.'], [RLP, G_FORMEN]))
T.append(sc('futur-richtig', 'x', 'futur-bilden', 'medium', 'In welchem Satz ist das Futur richtig gebildet?',
            ['Sie wird morgen kommen.', 'Sie wird morgen kommt.', 'Sie werdet morgen kommen.', 'Sie wird morgen gekommen.'],
            'Sie wird morgen kommen.',
            'Futur: passende Form von „werden“ („sie wird“) + Grundform am Satzende („kommen“).',
            'Das Futur richtig bilden.',
            ['Am Satzende muss die Grundform stehen.', 'Zu „sie“ (eine Person) gehört „wird“.'], [RLP, G_FORMEN]))
T.append(sc('futur-bedeutung', 'x', 'zeitform-verwenden', 'easy', 'Was sagt der Satz „Wir werden morgen Schlitten fahren.“?',
            ['Es passiert später.', 'Es passiert gerade.', 'Es ist schon passiert.', 'Es passiert jeden Tag.'],
            'Es passiert später.',
            'Der Satz steht im Futur („werden … fahren“). Das Futur zeigt, dass etwas noch kommt.',
            'Wissen, wofür man das Futur benutzt.',
            ['In welcher Zeitform steht der Satz?', 'Das Futur heißt auf Deutsch „Zukunft“.'], [RLP, G_TEMPUS]))
T.append(tense('erkennen-blaetter', 'medium', 'Bald werden die Blätter von den Bäumen fallen.', 'Futur',
               '„werden … fallen“: Form von „werden“ + Grundform. Das ist das Futur.',
               ['Welche Form von „werden“ steht im Satz?', 'Die Grundform steht am Satzende.']))
T.append(tense('erkennen-wird-alt', 'hard', 'Mein Bruder wird morgen zehn Jahre alt.', 'Präsens',
               'Hier ist „wird“ kein Hilfsverb: Es steht keine Grundform am Satzende. „wird … alt“ bedeutet „älter werden“ und steht im Präsens. Das Futur hieße: „Mein Bruder wird zehn Jahre alt werden.“',
               ['Steht am Satzende eine Grundform wie „spielen“ oder „kommen“?', 'Nur „werden“ + Grundform ergibt das Futur.']))

# Grundlagen und Vergleich
T.append(matching('vergleich-lesen', 'x', 'zeitform-erkennen', 'easy', 'Ordne jedem Satz die passende Zeitform zu.',
                  [('Ich lese.', 'Präsens'), ('Ich las.', 'Präteritum'), ('Ich habe gelesen.', 'Perfekt'), ('Ich werde lesen.', 'Futur')],
                  'lese (Präsens), las (Präteritum), habe gelesen (Perfekt), werde lesen (Futur).',
                  'Die vier Zeitformen eines Verbs unterscheiden.',
                  ['Welche Sätze haben ein Hilfsverb?', '„werden“ + Grundform ist Futur, „haben“ + ge-Form ist Perfekt.'], [RLP, G_TEMPUS]))
T.append(matching('vergleich-schwimmen', 'x', 'zeitform-erkennen', 'medium', 'Ordne jede Form von „schwimmen“ der passenden Zeitform zu.',
                  [('er schwimmt', 'Präsens'), ('er schwamm', 'Präteritum'), ('er ist geschwommen', 'Perfekt'), ('er wird schwimmen', 'Futur')],
                  'schwimmt (Präsens), schwamm (Präteritum), ist geschwommen (Perfekt), wird schwimmen (Futur).',
                  'Die vier Zeitformen eines unregelmäßigen Verbs unterscheiden.',
                  ['Zwei Formen haben zwei Teile.', '„schwamm“ ist die einteilige Vergangenheitsform.'], [RLP, G_TEMPUS]))
T.append(sa('grundform-sang', 'x', 'grundform', 'medium', 'Wie heißt die Grundform von „sang“?', 'singen', [],
            '„sang“ ist das Präteritum von „singen“: singen – sang – gesungen.',
            'Zu einer gebeugten Verbform die Grundform finden.',
            ['Die Grundform steht im Wörterbuch.', 'Was macht ein Chor?'], [RLP, G_FORMEN]))
T.append(sa('grundform-gefahren', 'x', 'grundform', 'medium', 'Wie heißt die Grundform von „ist gefahren“?', 'fahren', [],
            '„ist gefahren“ ist das Perfekt von „fahren“. Lässt du das Hilfsverb „ist“ weg und nimmst „ge-“ vom Anfang, bleibt die Grundform: fahren.',
            'Zu einer gebeugten Verbform die Grundform finden.',
            ['Lass „ist“ und „ge-“ weg.', 'Die Grundform endet auf -en.'], [RLP, G_FORMEN]))
T.append(sc('vergleich-nicht-vergangen', 'x', 'zeitform-erkennen', 'medium', 'Welche Verbform steht nicht in der Vergangenheit?',
            ['rannte', 'hat gespielt', 'spielt', 'ist gerannt'], 'spielt',
            '„spielt“ ist Präsens. „rannte“ ist Präteritum, „hat gespielt“ und „ist gerannt“ sind Perfekt.',
            'Vergangenheitsformen von Gegenwartsformen unterscheiden.',
            ['Präteritum und Perfekt stehen für Vergangenes.', 'Welche Form ist einteilig und hat keine Endung -te?'], [RLP, G_TEMPUS]))
T.append(sc('vergleich-hilfsverb', 'x', 'zeitform-erkennen', 'hard', 'Welche beiden Zeitformen bildet man mit einem Hilfsverb (haben, sein oder werden)?',
            ['Perfekt und Futur', 'Präsens und Präteritum', 'Präsens und Futur', 'Präteritum und Perfekt'], 'Perfekt und Futur',
            'Perfekt: „haben“ oder „sein“ + ge-Form. Futur: „werden“ + Grundform. Präsens und Präteritum kommen ohne Hilfsverb aus.',
            'Wissen, welche Zeitformen ein Hilfsverb brauchen.',
            ['Denk an „Ich habe gespielt.“ und „Ich werde spielen.“', '„Ich spiele.“ und „Ich spielte.“ brauchen kein Hilfsverb.'], [RLP, G_FORMEN]))
T.append(sc('signalwort-zukunft', 'x', 'zeitstufe', 'easy', 'Welcher Ausdruck passt in die Lücke? „___ werden wir in den Urlaub fahren.“',
            ['Nächste Woche', 'Letzte Woche', 'Gestern', 'Vor einer Woche'], 'Nächste Woche',
            '„werden … fahren“ ist Futur, es geht also um später. Nur „Nächste Woche“ liegt in der Zukunft.',
            'Signalwörter passend zur Zeitform verwenden.',
            ['In welcher Zeitform steht der Satz?', 'Gesucht ist ein Ausdruck für die Zukunft.'], [RLP, G_TEMPUS]))

# ── Themen je Zeitform (für gemischte Übungsrunden) und Ausmusterung
TOPIC = {}
for key in ['grundform-laufen', 'begriffe', 'signalwoerter-zeitstufe', 'vergleich-lesen', 'vergleich-schwimmen', 'grundform-sang',
            'grundform-gefahren', 'vergleich-nicht-vergangen', 'vergleich-hilfsverb', 'signalwort-zukunft']:
    TOPIC[key] = 'grundlagen'
for key in ['personalform-schwimmen', 'personalform-lesen', 'personalform-gehen', 'erkennen-malt', 'erkennen-fruehstueckt',
            'erkennen-schreibt', 'praesens-fahren', 'praesens-sprechen', 'praesens-erzaehlen', 'praesens-satz', 'praesens-seid',
            'praesens-hat', 'praesens-laufen', 'erkennen-schneit', 'erkennen-wird-alt']:
    TOPIC[key] = 'praesens'
for key in ['erkennen-spielten', 'erkennen-bellte', 'erkennen-lief', 'praeteritum-satz', 'maerchen', 'praeteritum-lachen',
            'praeteritum-laufen', 'praeteritum-singen', 'praeteritum-gehen', 'umformen-praeteritum', 'signalwort-gestern',
            'praeteritum-formen', 'praeteritum-sein', 'praeteritum-rufen', 'praeteritum-bringen', 'praeteritum-geschichte']:
    TOPIC[key] = 'praeteritum'
for key in ['erkennen-gefahren', 'erkennen-vergessen', 'erkennen-gegangen-gestern', 'muendlich-perfekt', 'partizip-bauen',
            'partizip-springen', 'hilfsverb-sein', 'hilfsverb-haben', 'hilfsverb-einschlafen', 'umformen-perfekt', 'bildung-perfekt',
            'perfekt-schreiben', 'perfekt-kaufen', 'hilfsverb-gerannt', 'hilfsverb-hast', 'perfekt-formen', 'perfekt-richtig',
            'perfekt-satz', 'erkennen-geholfen']:
    TOPIC[key] = 'perfekt'
for key in ['erkennen-aufraeumen', 'erkennen-zoo', 'erkennen-wird-kommen', 'futur-satz', 'futur-werdet', 'umformen-futur',
            'futur-wirst', 'futur-werde', 'futur-grundform', 'futur-werden', 'futur-richtig', 'futur-bedeutung', 'erkennen-blaetter']:
    TOPIC[key] = 'futur'
# Reine Reihenfolge-Aufgaben ohne Bezug zur Verbform: passen nicht in „Zeitformen des Verbs“ (Rückmeldung 09.12.2026).
RETIRED = {'abfolge-kuchen', 'abfolge-morgen', 'abfolge-bevor', 'abfolge-waehrend', 'abfolge-letztes'}


for task in T:
    key = KEYS[task['id']]
    if key in RETIRED:
        task['status'] = 'retired'
        task['contentVersion'] = 2
        continue
    assert key in TOPIC, key
    task['topicId'] = f"deutsch.zeitformen.{TOPIC[key]}"
    if task['id'] in KEYS_V1:
        task['contentVersion'] = 2
    # RC24 (Rückmeldung Projektinhaber): abstrakte Fragestellung durch konkreten Satz ersetzt.
    if key in ('maerchen', 'muendlich-perfekt'):
        task['contentVersion'] = 3
assert set(TOPIC) | RETIRED == set(KEYS.values()), set(KEYS.values()) ^ (set(TOPIC) | RETIRED)

OUT = ROOT / 'public' / 'content' / 'learning' / UNIT
OUT.mkdir(parents=True, exist_ok=True)
(OUT / 'tasks.json').write_text(json.dumps(T, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(len(T), 'Aufgaben geschrieben')

LESSONS = [
    {'id': 'zeitform', 'title': 'Was ist eine Zeitform?',
     'text': ['Verben verraten, wann etwas passiert: jetzt, früher oder später. Dafür gibt es verschiedene Zeitformen.',
              'Die Grundform eines Verbs steht so im Wörterbuch, zum Beispiel „spielen“ oder „laufen“. Im Satz passt sich das Verb an die Person an. Diese gebeugte Form heißt Personalform.'],
     'examples': ['Grundform: spielen', 'Personalformen: ich spiele, du spielst, er spielt, wir spielen, ihr spielt, sie spielen'],
     'tip': 'In der 4. Klasse lernst du vier Zeitformen kennen: Präsens, Präteritum, Perfekt und Futur.'},
    {'id': 'praesens', 'title': 'Präsens (Gegenwart)',
     'text': ['Das Präsens benutzt du für Dinge, die jetzt passieren oder immer wieder passieren.',
              'Das Verb besteht aus einem Wort.'],
     'examples': ['Ich lese gerade ein Buch.', 'Jeden Montag hat Lea Schwimmunterricht.', 'Signalwörter: jetzt, gerade, heute, immer, jeden Tag'],
     'tip': 'Manchmal spricht man im Präsens auch über die Zukunft: „Morgen fahre ich zu Oma.“ Das Wort „morgen“ zeigt dann, dass es später passiert.'},
    {'id': 'praeteritum', 'title': 'Präteritum (Vergangenheit)',
     'text': ['Das Präteritum benutzt du für Dinge, die schon vorbei sind. Es steht vor allem in geschriebenen Texten, zum Beispiel in Geschichten und Märchen.',
              'Das Verb besteht aus einem Wort. Viele Verben bekommen die Endung -te. Bei anderen Verben ändert sich der Selbstlaut.'],
     'examples': ['spielen → ich spielte, wir spielten', 'laufen → lief, singen → sang, gehen → ging, fliegen → flog',
                  'Signalwörter: gestern, früher, damals, letzte Woche'],
     'tip': 'Unregelmäßige Formen wie „lief“ oder „sang“ musst du dir merken. Lies sie dir laut vor.'},
    {'id': 'perfekt', 'title': 'Perfekt',
     'text': ['Auch das Perfekt benutzt du für Dinge, die vorbei sind. Beim Erzählen mit Worten, zum Beispiel in der Pause, benutzt man meist das Perfekt.',
              'Das Perfekt hat zwei Teile: eine Form von „haben“ oder „sein“ und eine zweite Verbform am Satzende. Diese beginnt oft mit ge-: gespielt, gelaufen.'],
     'examples': ['Ich habe Fußball gespielt.', 'Wir sind zum See gelaufen.', 'Das Baby ist eingeschlafen.'],
     'tip': 'Mit „sein“ bildet man das Perfekt bei vielen Verben der Bewegung von einem Ort zum anderen (gehen, fahren, kommen) und bei einer Veränderung (aufwachen, einschlafen). Die meisten anderen Verben nehmen „haben“. In manchen Schulbüchern heißt das Perfekt auch „2. Vergangenheit“.'},
    {'id': 'futur', 'title': 'Futur (Zukunft)',
     'text': ['Das Futur benutzt du für Dinge, die noch nicht passiert sind.',
              'Das Futur hat zwei Teile: eine Form von „werden“ und die Grundform am Satzende.'],
     'examples': ['Ich werde morgen mein Zimmer aufräumen.', 'ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden',
                  'Signalwörter: morgen, bald, später, nächste Woche'],
     'tip': 'Steht „werden“ ohne zweites Verb, ist es kein Futur: „Ich werde zehn.“ steht im Präsens.'},
    {'id': 'wann', 'title': 'Welche Zeitform passt wann?',
     'text': ['Für Dinge, die jetzt oder immer wieder passieren, nimmst du das Präsens. Für Dinge, die noch kommen, das Futur.',
              'Für Vergangenes gibt es zwei Zeitformen: Wenn du eine Geschichte aufschreibst, nimmst du meist das Präteritum. Wenn du mündlich erzählst, meist das Perfekt.'],
     'examples': ['Im Aufsatz: Gestern fuhren wir an die Ostsee.', 'In der Pause: Gestern sind wir an die Ostsee gefahren.',
                  'Im Märchen: Es war einmal ein König.'],
     'tip': 'Bleib in einer Geschichte bei einer Zeitform. Wechsle nicht ohne Grund zwischen Präteritum und Präsens.'},
    {'id': 'ueberblick', 'title': 'Auf einen Blick',
     'text': ['So sieht das Verb „spielen“ in allen vier Zeitformen aus:'],
     'examples': ['Präsens: ich spiele', 'Präteritum: ich spielte', 'Perfekt: ich habe gespielt', 'Futur: ich werde spielen'],
     'tip': None},
]

UNIT_DATA = {
    'format': 1, 'id': UNIT, 'categoryId': CATEGORY, 'contentVersion': 2, 'locale': 'de-DE',
    'subject': 'Deutsch', 'grade': 4, 'title': 'Zeitformen des Verbs',
    'summary': 'Präsens, Präteritum, Perfekt und Futur erkennen und bilden, mit Grundform und Personalform.',
    'curriculum': 'Rahmenlehrplan Berlin-Brandenburg, Teil C Deutsch, Niveaustufe C (Jahrgangsstufen 3/4): Verben in der passenden Personalform bilden und verschiedene Tempora unterscheiden.',
    'lessons': LESSONS, 'sources': [RLP, G_TEMPUS, G_FORMEN, G_HILFS], 'status': 'published', 'review': REVIEW,
}
(OUT / 'unit.json').write_text(json.dumps(UNIT_DATA, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
INDEX = {'format': 1, 'units': [{
    'id': UNIT, 'subject': 'Deutsch', 'grade': 4, 'title': UNIT_DATA['title'], 'summary': UNIT_DATA['summary'],
    'unitPath': f'content/learning/{UNIT}/unit.json', 'tasksPath': f'content/learning/{UNIT}/tasks.json',
    'lessonCount': len(LESSONS), 'taskCount': sum(t['status'] == 'published' for t in T),
}]}
(OUT.parent / 'units.json').write_text(json.dumps(INDEX, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print('unit.json und units.json geschrieben')
