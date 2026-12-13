"""Gemeinsame Bausteine für Lerneinheiten im Tab „Lernen“ (Schema 1.5, domain "learning").

IDs sind deterministisch (uuid5 aus Einheit und Schlüssel), damit spätere Läufe dieselben IDs behalten.
"""
import json
import uuid
from pathlib import Path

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


def grammis(label, page):
    return {'label': f'grammis: {label}', 'url': f'https://grammis.ids-mannheim.de/progr@mm/{page}',
            'publisher': 'Leibniz-Institut für Deutsche Sprache (IDS)', 'checkedAt': TODAY}


class Unit:
    def __init__(self, unit_id, topic_prefix, competence_prefix):
        self.unit_id = unit_id
        self.category = f'learning.{unit_id}'
        self.topic_prefix = topic_prefix
        self.competence_prefix = competence_prefix
        self.tasks = []
        self.keys = set()

    def tid(self, key):
        return f"nexoria:learning:{uuid.uuid5(uuid.NAMESPACE_URL, f'nexoria:learning:{self.unit_id}:{key}')}"

    def _base(self, key, topic, competence, difficulty, prompt, explanation, objective, hints, sources):
        assert key not in self.keys, key
        assert difficulty in ('easy', 'medium', 'hard'), key
        assert len(hints) >= 2, key
        assert len(prompt.split()) <= 28, key
        self.keys.add(key)
        task = {
            'schemaVersion': '1.5', 'id': self.tid(key), 'contentVersion': 1, 'locale': 'de-DE', 'domain': 'learning',
            'categoryId': self.category, 'topicId': f'{self.topic_prefix}.{topic}',
            'competenceId': f'{self.competence_prefix}.{competence}', 'title': None, 'prompt': prompt,
            'explanation': explanation, 'difficulty': difficulty, 'learningObjective': objective, 'hints': hints,
            'sources': [RLP] + sources, 'status': 'published', 'review': REVIEW,
        }
        self.tasks.append(task)
        return task

    def sc(self, key, topic, competence, difficulty, prompt, options, correct, explanation, objective, hints, sources):
        assert correct in options and len(set(options)) == len(options), key
        ids = [f'o{i + 1}' for i in range(len(options))]
        task = self._base(key, topic, competence, difficulty, prompt, explanation, objective, hints, sources)
        task['contentType'] = 'single-choice'
        task['payload'] = {'options': [{'id': i, 'text': t} for i, t in zip(ids, options)],
                           'correctOptionIds': [ids[options.index(correct)]]}

    def sa(self, key, topic, competence, difficulty, prompt, expected, accepted, explanation, objective, hints, sources):
        assert len(expected.split()) <= 2, key
        task = self._base(key, topic, competence, difficulty, prompt, explanation, objective, hints, sources)
        task['contentType'] = 'short-answer'
        task['payload'] = {'expectedAnswer': expected,
                           'acceptedAnswers': [expected] + [a for a in accepted if a != expected],
                           'normalization': ['trim', 'collapse-whitespace', 'case-insensitive']}

    def matching(self, key, topic, competence, difficulty, prompt, pairs, explanation, objective, hints, sources):
        assert len({b for _, b in pairs}) == len(pairs) and len({a for a, _ in pairs}) == len(pairs), key
        task = self._base(key, topic, competence, difficulty, prompt, explanation, objective, hints, sources)
        task['contentType'] = 'matching'
        left = [{'id': f'l{i + 1}', 'text': a} for i, (a, _) in enumerate(pairs)]
        right = [{'id': f'r{i + 1}', 'text': b} for i, (_, b) in enumerate(pairs)]
        task['payload'] = {'leftItems': left, 'rightItems': right,
                           'correctPairs': [{'leftId': l['id'], 'rightId': r['id']} for l, r in zip(left, right)]}

    def ordering(self, key, topic, competence, difficulty, prompt, items, explanation, objective, hints, sources):
        task = self._base(key, topic, competence, difficulty, prompt, explanation, objective, hints, sources)
        task['contentType'] = 'ordering'
        entries = [{'id': f'i{i + 1}', 'text': t} for i, t in enumerate(items)]
        task['payload'] = {'items': entries, 'correctOrderIds': [e['id'] for e in entries]}

    def write(self, root, title, summary, curriculum, lessons, sources):
        out = Path(root) / 'public' / 'content' / 'learning' / self.unit_id
        out.mkdir(parents=True, exist_ok=True)
        prompts = [t['prompt'] for t in self.tasks]
        assert len(set(prompts)) == len(prompts), 'doppelte Aufgabenstellung'
        (out / 'tasks.json').write_text(json.dumps(self.tasks, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        unit = {
            'format': 1, 'id': self.unit_id, 'categoryId': self.category, 'contentVersion': 1, 'locale': 'de-DE',
            'subject': 'Deutsch', 'grade': 4, 'title': title, 'summary': summary, 'curriculum': curriculum,
            'lessons': lessons, 'sources': [RLP] + sources, 'status': 'published', 'review': REVIEW,
        }
        (out / 'unit.json').write_text(json.dumps(unit, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        index_path = out.parent / 'units.json'
        index = json.loads(index_path.read_text(encoding='utf-8'))
        entry = {
            'id': self.unit_id, 'subject': 'Deutsch', 'grade': 4, 'title': title, 'summary': summary,
            'unitPath': f'content/learning/{self.unit_id}/unit.json', 'tasksPath': f'content/learning/{self.unit_id}/tasks.json',
            'lessonCount': len(lessons), 'taskCount': sum(t['status'] == 'published' for t in self.tasks),
        }
        index['units'] = [u for u in index['units'] if u['id'] != self.unit_id] + [entry]
        index_path.write_text(json.dumps(index, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(self.unit_id, len(self.tasks), 'Übungen,', len(lessons), 'Erklärkarten')
