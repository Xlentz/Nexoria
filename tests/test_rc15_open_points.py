"""Regression tests for the RC15 work on the remaining audit points (5, 7, 8, 9, 11 and low)."""
import filecmp
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public/content'


def published(kind=None):
    for path in sorted(PUBLIC.glob('*/*/tasks.json')):
        for task in json.loads(path.read_text(encoding='utf-8')):
            if task.get('status') == 'published' and (kind is None or task['contentType'] == kind):
                yield task


class ContentTests(unittest.TestCase):
    def test_editorial_mirror_is_identical_to_runtime_content(self):  # Punkt 5
        mirror = ROOT / 'content'
        files = [p for p in mirror.rglob('*') if p.is_file()]
        self.assertGreater(len(files), 0)
        for path in files:
            counterpart = PUBLIC / path.relative_to(mirror)
            self.assertTrue(counterpart.exists(), path)
            self.assertTrue(filecmp.cmp(path, counterpart, shallow=False), f'{path} weicht von public/content ab')

    def test_correct_answer_is_never_clearly_the_longest(self):  # Punkt 7
        offenders = []
        for task in published('single-choice'):
            options = task['payload']['options']
            correct = task['payload']['correctOptionIds'][0]
            lengths = {o['id']: len(o['text']) for o in options}
            longest_wrong = max(v for k, v in lengths.items() if k != correct)
            if lengths[correct] >= longest_wrong * 1.4 and lengths[correct] - longest_wrong >= 15:
                offenders.append(task['id'])
        self.assertEqual(offenders, [])

    def test_noticeable_length_bias_stays_low(self):  # Punkt 7
        tasks = list(published('single-choice'))
        noticeable = 0
        for task in tasks:
            correct = task['payload']['correctOptionIds'][0]
            lengths = {o['id']: len(o['text']) for o in task['payload']['options']}
            longest_wrong = max(v for k, v in lengths.items() if k != correct)
            if lengths[correct] >= longest_wrong * 1.2 and lengths[correct] - longest_wrong >= 8:
                noticeable += 1
        self.assertLessEqual(noticeable / len(tasks), 0.20)

    def test_matching_tasks_have_at_least_three_pairs(self):  # Punkt 9
        for task in published('matching'):
            self.assertGreaterEqual(len(task['payload']['correctPairs']), 3, task['id'])

    def test_ordering_tasks_have_at_least_three_items(self):  # Punkt 9
        for task in published('ordering'):
            self.assertGreaterEqual(len(task['payload']['items']), 3, task['id'])

    def test_selected_short_answers_accept_variants(self):  # Punkt 8
        by_suffix = {t['id'][-12:]: t for t in published('short-answer')}
        self.assertIn('Erdmond', by_suffix['36d7fe66ee41']['payload']['acceptedAnswers'])
        self.assertIn('nicht eindeutig', by_suffix['40e33edbbf28']['payload']['acceptedAnswers'])
        self.assertIn('3. newtonsches Gesetz', by_suffix['ebb30f655f28']['payload']['acceptedAnswers'])


class RuntimeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        read = lambda rel: (ROOT / rel).read_text(encoding='utf-8')
        cls.knowledge = read('src/features/knowledge/KnowledgePage.tsx')
        cls.knowledge_content = read('src/features/knowledge/knowledgeContent.ts')
        cls.thinking = read('src/features/logic/ThinkingPage.tsx')
        cls.thinking_content = read('src/features/logic/thinkingContent.ts')
        cls.learning = read('src/features/academy/LearningPage.tsx')
        cls.app = read('src/app/App.tsx')
        cls.boundary = read('src/components/ErrorBoundary.tsx')
        cls.index = read('index.html')
        cls.start = read('src/features/start/StartPage.tsx')
        cls.profile = read('src/features/profile/ProfilePage.tsx')
        cls.package = json.loads(read('package.json'))
        cls.workflow = read('.github/workflows/deploy-pages.yml')

    def test_both_task_pages_use_shared_tolerant_matching(self):  # Punkt 8
        for source in (self.knowledge, self.thinking):
            self.assertIn('isAcceptedAnswer(', source)
            self.assertNotIn('function normalizeAnswer', source)

    def test_ordering_never_starts_solved(self):  # Punkt 9
        self.assertIn('shuffleAwayFromSolution(', self.knowledge)

    def test_content_is_revalidated_not_redownloaded(self):  # Punkt 11
        for source in (self.knowledge, self.knowledge_content, self.thinking, self.thinking_content):
            self.assertNotIn("cache: 'no-store'", source)
        self.assertIn("content/knowledge/catalog.json", self.knowledge_content)
        self.assertIn('generate-content-catalog.mjs', self.package['scripts']['build'])

    def test_thinking_round_has_exit_hints_and_wrong_marking(self):  # niedrig
        self.assertIn('Runde beenden', self.thinking)
        self.assertIn('task.hints.slice(0, hintIndex)', self.thinking)
        self.assertIn("' wrong-answer'", self.thinking)

    def test_learning_tab_stays_independent(self):
        # Lernen ist für eigenständige schulische Lernthemen reserviert (Entscheidung des Projektverantwortlichen).
        # Seit RC22 enthält der Tab Lerneinheiten, bleibt aber unabhängig von Wissenswelten und Lernhistorie.
        self.assertIn('loadLearningUnits', self.learning)
        self.assertNotIn('loadWorldSummaries', self.learning)
        self.assertNotIn('storage/learning', self.learning)
        self.assertIn('<LearningPage />', self.app)

    def test_page_errors_keep_navigation(self):  # niedrig
        self.assertIn('<ErrorBoundary scope="page">', self.app)
        self.assertIn('über die Navigation', self.boundary)

    def test_history_shows_task_labels(self):  # niedrig
        for source in (self.profile,):  # Startseite ab RC26 ohne Verlauf; Verlauf im Profil
            self.assertIn('useTaskLabels(historyOpen)', source)
            self.assertIn('history-task-label', source)

    def test_theme_is_applied_before_first_paint(self):  # niedrig
        head = self.index.split('</head>', 1)[0]
        self.assertIn("localStorage.getItem('nexoria.profile.v1')", head)
        self.assertIn('root.dataset.theme', head)

    def test_workflow_checks_content_mirror(self):
        self.assertLess(self.workflow.index('check:content-mirror'), self.workflow.index('npm run build'))


if __name__ == '__main__':
    unittest.main()
