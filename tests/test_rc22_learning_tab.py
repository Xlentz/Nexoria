"""RC22: Tab „Lernen“ mit der ersten Lerneinheit „Deutsch · Klasse 4 · Zeitformen“."""
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LEARNING = ROOT / 'public' / 'content' / 'learning'
sys.path.insert(0, str(ROOT / 'scripts'))
import release_gate  # noqa: E402

RLP_URL = 'https://bildungsserver.berlin-brandenburg.de/fileadmin/bbb/unterricht/rahmenlehrplaene/Rahmenlehrplanprojekt/amtliche_Fassung/Teil_C_Deutsch_2024_02_28.pdf'


def load(path):
    return json.loads(path.read_text(encoding='utf-8'))


class LearningContentTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.index = load(LEARNING / 'units.json')
        cls.units = [(entry, load(ROOT / 'public' / entry['unitPath']), load(ROOT / 'public' / entry['tasksPath'])) for entry in cls.index['units']]

    def test_index_matches_unit_files(self):
        self.assertEqual(self.index['format'], 1)
        self.assertGreaterEqual(len(self.units), 1)
        for entry, unit, tasks in self.units:
            self.assertEqual(entry['id'], unit['id'])
            self.assertEqual(entry['title'], unit['title'])
            self.assertEqual(entry['lessonCount'], len(unit['lessons']))
            self.assertEqual(entry['taskCount'], sum(t['status'] == 'published' for t in tasks))
            self.assertEqual(entry['tasksPath'], f"content/learning/{entry['id']}/tasks.json")

    def test_tasks_belong_to_the_learning_domain_and_unit(self):
        registry = {c['id']: c for c in load(ROOT / 'public/content/registry/category-registry.json')['categories']}
        for _, unit, tasks in self.units:
            self.assertEqual(registry[unit['categoryId']]['domain'], 'learning')
            for task in tasks:
                self.assertEqual(task['schemaVersion'], '1.5')
                self.assertEqual(task['domain'], 'learning')
                self.assertEqual(task['categoryId'], unit['categoryId'])
                self.assertTrue(task['id'].startswith('nexoria:learning:'))

    def test_every_task_is_reviewed_and_backed_by_the_curriculum(self):
        for _, unit, tasks in self.units:
            self.assertIsNone(release_gate.review_problem(unit['review']))
            for task in tasks:
                self.assertIsNone(release_gate.review_problem(task['review']), task['id'])
                urls = [s['url'] for s in task['sources']]
                self.assertIn(RLP_URL, urls, task['id'])
                self.assertGreaterEqual(len(task['hints']), 1, task['id'])

    def test_german_tenses_unit_follows_brandenburg_level_c(self):
        entry, unit, tasks = next(u for u in self.units if u[0]['id'] == 'deutsch-4-zeitformen')
        self.assertEqual((unit['subject'], unit['grade']), ('Deutsch', 4))
        self.assertIn('Niveaustufe C', unit['curriculum'])
        self.assertIn('Brandenburg', unit['curriculum'])
        text = json.dumps([unit, tasks], ensure_ascii=False)
        for term in ('Präsens', 'Präteritum', 'Perfekt', 'Futur', 'Grundform', 'Personalform'):
            self.assertIn(term, text)
        # Plusquamperfekt und Futur II gehören laut Rahmenlehrplan erst zu höheren Niveaustufen.
        self.assertNotIn('Plusquamperfekt', text)
        self.assertNotIn('Futur II', text)
        published = [t for t in tasks if t['status'] == 'published']
        self.assertEqual(len({t['prompt'] for t in published}), len(published))

    def test_tenses_are_balanced_and_unit_stays_on_topic(self):
        # RC23 (Rückmeldung Projektinhaber): jede Zeitform ausreichend vertreten; Aufgaben zur reinen
        # Reihenfolge („zuerst“, „zum Schluss“) ohne Verbbezug sind ausgemustert.
        _, unit, tasks = next(u for u in self.units if u[0]['id'] == 'deutsch-4-zeitformen')
        published = [t for t in tasks if t['status'] == 'published']
        topics = {}
        for task in published:
            topics.setdefault(task['topicId'].split('.')[-1], []).append(task)
        self.assertEqual(set(topics), {'grundlagen', 'praesens', 'praeteritum', 'perfekt', 'futur'})
        for name in ('praesens', 'praeteritum', 'perfekt', 'futur'):
            self.assertGreaterEqual(len(topics[name]), 12, name)
            self.assertGreaterEqual(len({t['contentType'] for t in topics[name]}), 3, name)
        self.assertGreaterEqual(len(published), 70)
        for task in published:
            self.assertNotIn('zum Schluss', task['prompt'] + json.dumps(task['payload'], ensure_ascii=False))
        self.assertNotIn('Zeitliche Abfolgen', [lesson['title'] for lesson in unit['lessons']])
        retired = [t for t in tasks if t['status'] == 'retired']
        self.assertEqual(len(retired), 5)
        self.assertTrue(all(t['topicId'].endswith('.abfolge') for t in retired))

    def test_practice_rounds_mix_topics(self):
        source = (ROOT / 'src/features/academy/learningContent.ts').read_text(encoding='utf-8')
        self.assertIn('groups.set(task.topicId', source)


class LearningRuntimeTests(unittest.TestCase):
    def test_learning_files_are_deployed_and_available_offline(self):
        sanitize = (ROOT / 'scripts/sanitize-deployment.mjs').read_text(encoding='utf-8')
        self.assertIn("relativePath.startsWith('learning/')", sanitize)
        self.assertIn("'learning/units.json'", sanitize)
        sw = (ROOT / 'scripts/generate-sw.mjs').read_text(encoding='utf-8')
        self.assertIn('content/learning/units.json', sw)
        self.assertIn('learningAssets', sw)

    def test_learning_page_shows_objective_only_after_answering(self):
        source = (ROOT / 'src/features/academy/LearningPage.tsx').read_text(encoding='utf-8')
        lines = [line for line in source.splitlines() if 'task.learningObjective' in line]
        self.assertTrue(lines)
        self.assertTrue(all('feedback-objective' in line for line in lines))
        self.assertNotIn('.sources', source)

    def test_learning_progress_is_cleared_with_full_reset(self):
        app = (ROOT / 'src/app/App.tsx').read_text(encoding='utf-8')
        self.assertIn('window.localStorage.removeItem(LEARNING_PROGRESS_KEY)', app)


if __name__ == '__main__':
    unittest.main()
