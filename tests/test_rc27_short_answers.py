"""RC27: Eintippaufgaben haben eine Lösung aus höchstens zwei Wörtern; Antwortfeld einheitlich beschriftet."""
import glob
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def published_tasks():
    for f in sorted(glob.glob(str(ROOT / 'public/content/*/*/tasks.json'))):
        data = json.loads(Path(f).read_text(encoding='utf-8'))
        for t in data['tasks'] if isinstance(data, dict) else data:
            if t.get('status') == 'published':
                yield f, t


class ShortAnswerLengthTests(unittest.TestCase):
    def test_expected_answer_has_at_most_two_words(self):
        long = [(Path(f).parent.name, t['id'], t['payload']['expectedAnswer'])
                for f, t in published_tasks()
                if t.get('contentType') == 'short-answer' and len(t['payload']['expectedAnswer'].split()) > 2]
        self.assertEqual(long, [])

    def test_expected_answer_is_accepted(self):
        for f, t in published_tasks():
            if t.get('contentType') == 'short-answer':
                p = t['payload']
                self.assertIn(p['expectedAnswer'].casefold(), [a.casefold() for a in p['acceptedAnswers']], t['id'])

    def test_reworked_tasks(self):
        by_id = {t['id'][-8:]: t for _, t in published_tasks()}
        self.assertEqual(by_id['b0c22673']['contentType'], 'single-choice')  # L10 Der rote Ball
        self.assertEqual(by_id['3edbbf28']['contentType'], 'single-choice')  # L22 Der verschwundene Keks
        self.assertEqual(by_id['39c40968']['contentType'], 'single-choice')  # K10 Vier Streichholzhaufen
        self.assertEqual(by_id['d49c8d68']['payload']['expectedAnswer'], '2')  # S16 Vorrat


class AnswerFieldTests(unittest.TestCase):
    def test_all_pages_use_the_same_answer_field(self):
        for rel in ('src/features/logic/ThinkingPage.tsx', 'src/features/knowledge/KnowledgePage.tsx', 'src/features/academy/LearningPage.tsx'):
            src = (ROOT / rel).read_text(encoding='utf-8')
            self.assertIn('field-label task-input-label', src, rel)
            self.assertIn('text-input task-answer-input', src, rel)
            self.assertIn('placeholder="Antwort eingeben …"', src, rel)
            self.assertNotIn('placeholder="Deine Antwort', src, rel)


if __name__ == '__main__':
    unittest.main()
