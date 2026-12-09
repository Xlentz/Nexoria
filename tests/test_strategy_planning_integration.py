import json, re, unittest
from collections import Counter
from pathlib import Path
BASE = Path(__file__).resolve().parents[1]
class StrategyPlanningIntegrationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = json.loads((BASE/'content/logic/strategy-planning/tasks.json').read_text(encoding='utf-8'))
        cls.existing = []
        for path in ['logic-reasoning','patterns-sequences','spatial-thinking']:
            cls.existing += json.loads((BASE/f'content/logic/{path}/tasks.json').read_text(encoding='utf-8'))
        cls.registry = json.loads((BASE/'public/content/registry/category-registry.json').read_text(encoding='utf-8'))
        cls.page = '\n'.join((BASE/'src/features/logic/{}'.format(name)).read_text(encoding='utf-8') for name in ('ThinkingPage.tsx', 'thinkingContent.ts'))  # RC15: catalogue moved to thinkingContent.ts
        cls.sw = (BASE/'scripts/generate-sw.mjs').read_text(encoding='utf-8')
        cls.package = json.loads((BASE/'package.json').read_text(encoding='utf-8'))
    def test_category_registered_and_active(self):
        c=next(x for x in self.registry['categories'] if x['id']=='thinking.strategy-planning')
        self.assertEqual(c['domain'],'thinking'); self.assertTrue(c['active'])
    def test_28_tasks_across_seven_balanced_subtopics(self):
        self.assertEqual(len(self.records),28)
        counts=Counter(x['topicId'] for x in self.records)
        self.assertEqual(len(counts),7); self.assertEqual(set(counts.values()),{4})
    def test_ids_unique_and_non_overlapping(self):
        ids=[x['id'] for x in self.records]
        old={x['id'] for x in self.existing}
        self.assertEqual(len(ids),len(set(ids))); self.assertFalse(set(ids)&old)
        self.assertTrue(all(re.fullmatch(r'nexoria:thinking:[0-9a-f-]{36}',x) for x in ids))
    def test_supported_types_and_answer_references(self):
        self.assertEqual(Counter(x['contentType'] for x in self.records),{'single-choice':14,'short-answer':14})
        for task in self.records:
            p=task['payload']
            if task['contentType']=='single-choice':
                ids=[o['id'] for o in p['options']]
                texts=[o['text'] for o in p['options']]
                self.assertEqual(len(ids),len(set(ids)),task['title'])
                self.assertEqual(len(texts),len(set(texts)),task['title'])
                self.assertEqual(len(p['correctOptionIds']),1,task['title'])
                self.assertIn(p['correctOptionIds'][0],ids,task['title'])
            else:
                self.assertIn(p['expectedAnswer'],p['acceptedAnswers'],task['title'])
                self.assertEqual(p['normalization'],['trim','case-insensitive','collapse-whitespace'])
                self.assertLessEqual(len(p['expectedAnswer'].split()),5,task['title'])
    def test_reviewed_records_have_valid_review_flags(self):
        for x in self.records:
            self.assertIn(x['status'], {'published', 'retired'})  # RC15: content/ mirrors public/content/
            self.assertTrue(x['review']['checks']['factual'])
            self.assertTrue(x['review']['checks']['answerLogic'])
            self.assertTrue(x['review']['checks']['technical'])
    def test_selectable_and_offline_precached_and_validator_includes_file(self):
        self.assertIn("thinking.strategy-planning",self.page)
        self.assertIn("content/logic/strategy-planning/tasks.json",self.page)
        self.assertIn("./content/logic/strategy-planning/tasks.json",self.sw)
        self.assertIn('public/content/logic/strategy-planning/tasks.json',self.package['scripts']['validate:content'])
    def test_difficulty_distribution(self):
        self.assertEqual(Counter(x['difficulty'] for x in self.records),{'easy':11,'medium':16,'hard':1})
    def test_key_solutions(self):
        by={x['title']:x for x in self.records}
        self.assertEqual(by['S03 – Zwei Schritte voraus']['payload']['correctOptionIds'],['s03-opt-b'])
        self.assertEqual(by['S06 – Hindernis umgehen']['payload']['correctOptionIds'],['s06-opt-b'])
        self.assertEqual(by['S11 – Parallel oder nacheinander?']['payload']['expectedAnswer'],'6')
        self.assertEqual(by['S15 – Knappes Material']['payload']['correctOptionIds'],['s15-opt-c'])
        self.assertEqual(by['S22 – Letzte Marke']['payload']['correctOptionIds'],['s22-opt-b'])
        self.assertEqual(by['S25 – Meiste Punkte in der Zeit']['payload']['correctOptionIds'],['s25-opt-c'])
        self.assertEqual(by['S27 – Maximale Auslastung']['payload']['correctOptionIds'],['s27-opt-a'])
if __name__=='__main__': unittest.main()
