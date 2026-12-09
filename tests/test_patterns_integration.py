import json, re, unittest
from collections import Counter
from pathlib import Path

BASE = Path(__file__).resolve().parents[1]

class PatternsSequencesIntegrationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = json.loads((BASE/'content/logic/patterns-sequences/tasks.json').read_text(encoding='utf-8'))
        cls.logic = json.loads((BASE/'content/logic/logic-reasoning/tasks.json').read_text(encoding='utf-8'))
        cls.registry = json.loads((BASE/'public/content/registry/category-registry.json').read_text(encoding='utf-8'))
        cls.page = '\n'.join((BASE/'src/features/logic/{}'.format(name)).read_text(encoding='utf-8') for name in ('ThinkingPage.tsx', 'thinkingContent.ts'))  # RC15: catalogue moved to thinkingContent.ts
        cls.sw = (BASE/'scripts/generate-sw.mjs').read_text(encoding='utf-8')

    def test_category_is_registered_and_active(self):
        category = next(x for x in self.registry['categories'] if x['id']=='thinking.patterns-sequences')
        self.assertEqual(category['domain'], 'thinking')
        self.assertTrue(category['active'])

    def test_package_has_28_tasks_and_seven_balanced_subtopics(self):
        self.assertEqual(len(self.records), 28)
        counts = Counter(x['topicId'] for x in self.records)
        self.assertEqual(len(counts), 7)
        self.assertEqual(set(counts.values()), {4})

    def test_ids_are_unique_and_do_not_overlap_logic_package(self):
        ids = [x['id'] for x in self.records]
        logic_ids = {x['id'] for x in self.logic}
        self.assertEqual(len(ids), len(set(ids)))
        self.assertFalse(set(ids) & logic_ids)
        self.assertTrue(all(re.fullmatch(r'nexoria:thinking:[0-9a-f-]{36}', x) for x in ids))

    def test_only_supported_task_types_and_difficulty_levels_are_used(self):
        self.assertEqual({x['contentType'] for x in self.records}, {'single-choice','short-answer'})
        self.assertEqual(Counter(x['difficulty'] for x in self.records), {'easy':10,'medium':10,'hard':8})

    def test_single_choice_references_are_valid_and_distractors_are_distinct(self):
        for task in self.records:
            if task['contentType'] != 'single-choice':
                continue
            options = task['payload']['options']
            option_ids = [x['id'] for x in options]
            option_texts = [x['text'] for x in options]
            self.assertEqual(len(option_ids), len(set(option_ids)), task['title'])
            self.assertEqual(len(option_texts), len(set(option_texts)), task['title'])
            self.assertEqual(len(task['payload']['correctOptionIds']), 1, task['title'])
            self.assertIn(task['payload']['correctOptionIds'][0], option_ids, task['title'])

    def test_short_answers_fit_the_ui_input_limit(self):
        for task in self.records:
            if task['contentType'] != 'short-answer':
                continue
            payload = task['payload']
            self.assertLessEqual(len(payload['expectedAnswer']), 120, task['title'])
            self.assertIn(payload['expectedAnswer'], payload['acceptedAnswers'], task['title'])
            self.assertEqual(payload['normalization'], ['trim','case-insensitive','collapse-whitespace'])
            self.assertNotIn('maximal zwei Wörter', self.page)

    def test_reviewed_records_have_valid_review_flags(self):
        for task in self.records:
            self.assertIn(task['status'], {'published', 'retired'})  # RC15: content/ mirrors public/content/ (published = editorially released)
            self.assertEqual(task['review']['checks']['duplicates'], task['status'] == 'published')
            self.assertTrue(task['review']['checks']['technical'])

    def test_patterns_category_is_selectable_and_offline_precached(self):
        self.assertIn("thinking.patterns-sequences", self.page)
        self.assertIn("content/logic/patterns-sequences/tasks.json", self.page)
        self.assertIn("./content/logic/patterns-sequences/tasks.json", self.sw)

    def test_rule_examples_have_expected_solutions(self):
        by_title = {x['title']:x for x in self.records}
        self.assertEqual(by_title['M04 – Größere Sprünge']['payload']['expectedAnswer'], '43')
        self.assertEqual(by_title['M17 – Wechselmuster erkennen']['payload']['correctOptionIds'], ['m17-opt-a'])
        self.assertEqual(by_title['M19 – Zwei Regeln im Wechsel']['payload']['correctOptionIds'], ['m19-opt-a'])
        self.assertEqual(by_title['M25 – Zwei Zahlenfolgen verschachtelt']['payload']['correctOptionIds'], ['m25-opt-a'])
        self.assertEqual(by_title['M26 – Quadratzahlen erkennen']['payload']['expectedAnswer'], '36')
        self.assertEqual(by_title['M27 – Wachsende Multiplikatoren']['payload']['correctOptionIds'], ['m27-opt-b'])
        self.assertEqual(by_title['M28 – Drei Teilfolgen']['payload']['expectedAnswer'], '11')

if __name__ == '__main__':
    unittest.main()
