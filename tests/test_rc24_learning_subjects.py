"""RC24: Tab „Lernen“ nach Fächern gegliedert; konkrete statt abstrakter Fragestellung."""
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGE = (ROOT / 'src/features/academy/LearningPage.tsx').read_text(encoding='utf-8')
TASKS = json.loads((ROOT / 'public/content/learning/deutsch-4-zeitformen/tasks.json').read_text(encoding='utf-8'))


class SubjectNavigationTests(unittest.TestCase):
    def test_overview_lists_subjects_before_units(self):
        self.assertIn('Wähle ein Fach', PAGE)
        self.assertIn("params.get('fach')", PAGE)
        self.assertIn('Zurück zu den Fächern', PAGE)
        self.assertIn('Zurück zu {summary.subject}', PAGE)

    def test_subject_view_groups_units_by_grade(self):
        self.assertIn('Klasse {grade}', PAGE)


class ConcretePromptTests(unittest.TestCase):
    def test_usage_question_is_anchored_in_a_concrete_sentence(self):
        # Rückmeldung Projektinhaber: „Welche Zeitform benutzt Jonas meistens?“ war für Klasse 4 zu abstrakt.
        published = [t for t in TASKS if t['status'] == 'published']
        self.assertFalse(any('Jonas' in t['prompt'] for t in published))
        task = next(t for t in published if t['prompt'].startswith('In der Pause erzählst du'))
        self.assertIn('„Am Wochenende habe ich Fußball gespielt.“', task['prompt'])
        self.assertEqual(task['contentVersion'], 3)


if __name__ == '__main__':
    unittest.main()
