"""RC25: Lerneinheiten „Die vier Fälle“ und „Satzglieder“ (Deutsch · Klasse 4, Rahmenlehrplan Niveaustufe C)."""
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LEARNING = ROOT / 'public' / 'content' / 'learning'


def load(path):
    return json.loads(path.read_text(encoding='utf-8'))


def visible(tasks):
    """Nur der Text, den Kinder sehen (ohne Quellen und interne Kennungen)."""
    return json.dumps([[t['prompt'], t['explanation'], t['hints'], t['learningObjective'], t['payload']] for t in tasks], ensure_ascii=False)


def unit(unit_id):
    return load(LEARNING / unit_id / 'unit.json'), [t for t in load(LEARNING / unit_id / 'tasks.json') if t['status'] == 'published']


class NewGermanUnitsTests(unittest.TestCase):
    def test_both_units_are_listed_under_german_grade_4(self):
        entries = {u['id']: u for u in load(LEARNING / 'units.json')['units']}
        for unit_id in ('deutsch-4-zeitformen', 'deutsch-4-faelle', 'deutsch-4-satzglieder'):
            self.assertEqual((entries[unit_id]['subject'], entries[unit_id]['grade']), ('Deutsch', 4))
        registry = {c['id'] for c in load(ROOT / 'public/content/registry/category-registry.json')['categories']}
        self.assertTrue({'learning.deutsch-4-faelle', 'learning.deutsch-4-satzglieder'} <= registry)
        scripts = load(ROOT / 'package.json')['scripts']['validate:content']
        self.assertIn('learning/deutsch-4-faelle/tasks.json', scripts)
        self.assertIn('learning/deutsch-4-satzglieder/tasks.json', scripts)

    def test_every_topic_is_large_and_varied(self):
        expected = {'deutsch-4-faelle': {'fragen', 'nominativ', 'genitiv', 'dativ', 'akkusativ'},
                    'deutsch-4-satzglieder': {'umstellen', 'subjekt', 'praedikat', 'ergaenzungen', 'satzkern'}}
        for unit_id, topic_names in expected.items():
            _, tasks = unit(unit_id)
            topics = {}
            for task in tasks:
                topics.setdefault(task['topicId'].split('.')[-1], []).append(task)
            self.assertEqual(set(topics), topic_names, unit_id)
            for name, items in topics.items():
                self.assertGreaterEqual(len(items), 12, (unit_id, name))
                self.assertGreaterEqual(len({t['contentType'] for t in items}), 3, (unit_id, name))
            self.assertEqual(len({t['prompt'] for t in tasks}), len(tasks), unit_id)

    def test_cases_unit_uses_level_c_terms_and_questions(self):
        info, tasks = unit('deutsch-4-faelle')
        self.assertIn('Niveaustufe C', info['curriculum'])
        text = json.dumps([info, tasks], ensure_ascii=False)
        for term in ('Nominativ', 'Genitiv', 'Dativ', 'Akkusativ', 'Wer oder was?', 'Wessen?', 'Wem?', 'Wen oder was?'):
            self.assertIn(term, text)
        # Begriffe höherer Niveaustufen bleiben draußen.
        for term in ('Kasus', 'Präposition', 'Objekt'):
            self.assertNotIn(term, visible(tasks))

    def test_sentence_parts_unit_uses_level_c_terms(self):
        info, tasks = unit('deutsch-4-satzglieder')
        self.assertIn('Niveaustufe C', info['curriculum'])
        text = json.dumps([info, tasks], ensure_ascii=False)
        for term in ('Satzglied', 'Subjekt', 'Prädikat', 'Satzkern', 'Satzergänzung', 'mehrteilig'):
            self.assertIn(term, text)
        # Umstell-, Weglass- und Ersatzprobe als Fachbegriffe sowie Attribut gehören erst zu Niveaustufe D.
        for term in ('Umstellprobe', 'Weglassprobe', 'Attribut', 'Adverbialbestimmung'):
            self.assertNotIn(term, visible(tasks))

    def test_ordering_tasks_have_one_grammatical_solution(self):
        # Umstellaufgaben legen Anfang und Reihenfolge fest, damit genau eine Lösung richtig ist.
        _, tasks = unit('deutsch-4-satzglieder')
        for task in (t for t in tasks if t['contentType'] == 'ordering'):
            self.assertTrue('beginnt' in task['prompt'], task['prompt'])
            self.assertLessEqual(len(task['payload']['items']), 4)


if __name__ == '__main__':
    unittest.main()
