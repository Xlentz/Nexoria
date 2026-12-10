import json, re, unittest
from collections import Counter
from pathlib import Path
BASE=Path(__file__).resolve().parents[1]
class BrainTeasersIntegrationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records=json.loads((BASE/'content/logic/brain-teasers/tasks.json').read_text(encoding='utf-8'))
        cls.existing=[]
        for path in ['logic-reasoning','patterns-sequences','spatial-thinking','strategy-planning']:
            cls.existing += json.loads((BASE/f'content/logic/{path}/tasks.json').read_text(encoding='utf-8'))
        cls.registry=json.loads((BASE/'public/content/registry/category-registry.json').read_text(encoding='utf-8'))
        cls.page='\n'.join((BASE/'src/features/logic/{}'.format(name)).read_text(encoding='utf-8') for name in ('ThinkingPage.tsx', 'thinkingContent.ts'))  # RC15: catalogue moved to thinkingContent.ts
        cls.sw=(BASE/'scripts/generate-sw.mjs').read_text(encoding='utf-8')
        cls.package=json.loads((BASE/'package.json').read_text(encoding='utf-8'))
    def test_category_registered_and_active(self):
        c=next(x for x in self.registry['categories'] if x['id']=='thinking.brain-teasers')
        self.assertEqual(c['domain'],'thinking'); self.assertTrue(c['active'])
    def test_28_tasks_across_seven_subtopics(self):
        self.assertEqual(len(self.records),28)
        counts=Counter(x['topicId'] for x in self.records)
        self.assertEqual(len(counts),7); self.assertEqual(set(counts.values()),{4})
    def test_ids_unique_and_non_overlapping(self):
        ids=[x['id'] for x in self.records]; old={x['id'] for x in self.existing}
        self.assertEqual(len(ids),len(set(ids))); self.assertFalse(set(ids)&old)
        self.assertTrue(all(re.fullmatch(r'nexoria:thinking:[0-9a-f-]{36}',x) for x in ids))
    def test_supported_types_and_answer_references(self):
        self.assertEqual(Counter(x['contentType'] for x in self.records),{'single-choice':15,'short-answer':13})
        for task in self.records:
            p=task['payload']
            if task['contentType']=='single-choice':
                ids=[o['id'] for o in p['options']]; texts=[o['text'] for o in p['options']]
                self.assertEqual(len(ids),len(set(ids)),task['title']); self.assertEqual(len(texts),len(set(texts)),task['title'])
                self.assertEqual(len(p['correctOptionIds']),1,task['title']); self.assertIn(p['correctOptionIds'][0],ids,task['title'])
            else:
                self.assertIn(p['expectedAnswer'],p['acceptedAnswers'],task['title'])
                self.assertEqual(p['normalization'],['trim','case-insensitive','collapse-whitespace'])
    def test_audit_status_and_review_flags(self):
        for x in self.records:
            self.assertIn(x['status'], {'published', 'retired'}); self.assertTrue(x['review']['checks']['factual'])  # RC15: content/ mirrors public/content/ (published = editorially released)
            self.assertTrue(x['review']['checks']['didactic']); self.assertTrue(x['review']['checks']['answerLogic'])
            self.assertEqual(x['review']['checks']['duplicates'], x['status'] == 'published'); self.assertTrue(x['review']['checks']['technical'])
    def test_difficulty_distribution(self):
        self.assertEqual(Counter(x['difficulty'] for x in self.records),{'easy':8,'medium':14,'hard':6})
    def test_selectable_precached_and_validated(self):
        self.assertIn('thinking.brain-teasers',self.page)
        self.assertIn('content/logic/brain-teasers/tasks.json',self.page)
        self.assertIn('./content/logic/brain-teasers/tasks.json',self.sw)
        self.assertIn('public/content/logic/brain-teasers/tasks.json',self.package['scripts']['validate:content'])
    def test_selected_answer_keys(self):
        by={x['title']:x for x in self.records}
        self.assertEqual(by['K01 – Die drei ungeraden Zahlen']['payload']['correctOptionIds'],['k01-opt-b'])
        self.assertEqual(by['K05 – Neun Kugeln']['payload']['correctOptionIds'],['k05-opt-c'])
        self.assertEqual(by['K09 – Drei Streichholzhaufen']['payload']['correctOptionIds'],['k09-opt-c'])
        self.assertEqual(by['K13 – Die drei Lichtschalter']['payload']['correctOptionIds'],['k13-opt-a'])
        self.assertEqual(by['K15 – Die Überfahrt']['payload']['correctOptionIds'],['k15-opt-c'])
        self.assertEqual(by['K23 – Der dreistellige Zahlencode']['payload']['correctOptionIds'],['k23-opt-b'])
        self.assertEqual(by['K24 – Die Aufkleber']['payload']['expectedAnswer'],'16')
        self.assertEqual(by['K26 – Die Uhr um Viertel nach drei']['payload']['expectedAnswer'],'7,5 Grad')
if __name__=='__main__': unittest.main()
