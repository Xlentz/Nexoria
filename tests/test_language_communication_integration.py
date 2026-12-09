import hashlib
from collections import Counter
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'content/knowledge/sprache-kommunikation'
CATEGORY_ID = 'knowledge.language-communication'


class LanguageCommunicationIntegrationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tasks = json.loads((CONTENT / 'tasks.json').read_text(encoding='utf-8'))
        cls.registry = json.loads((ROOT / 'public/content/registry/category-registry.json').read_text(encoding='utf-8'))
        cls.competences = json.loads((CONTENT / 'competence-registry-v1.0.json').read_text(encoding='utf-8'))
        cls.sources = json.loads((CONTENT / 'SOURCE-REGISTER-V0.5.10.json').read_text(encoding='utf-8'))
        cls.claims = json.loads((CONTENT / 'SOURCE-CLAIM-MAPPING-V0.5.10.json').read_text(encoding='utf-8'))

    def test_exactly_100_tasks_and_unique_ids(self):
        self.assertEqual(len(self.tasks), 100)
        ids = [task['id'] for task in self.tasks]
        self.assertEqual(len(ids), len(set(ids)))

    def test_all_tasks_remain_draft_and_schema_1_4(self):
        self.assertEqual({task['status'] for task in self.tasks}, {'published', 'retired'})  # RC15: content/ mirrors public/content/ (published = editorially released)
        self.assertEqual(Counter(task['status'] for task in self.tasks), {'published': 97, 'retired': 3})
        self.assertEqual({task['schemaVersion'] for task in self.tasks}, {'1.4'})
        schema = json.loads((ROOT / 'schemas/content.schema.json').read_text(encoding='utf-8'))
        self.assertIn('1.4', schema['properties']['schemaVersion']['enum'])
        self.assertTrue(any(
            rule.get('if', {}).get('properties', {}).get('schemaVersion', {}).get('const') == '1.4'
            for rule in schema['allOf']
        ))

    def test_all_tasks_pass_exact_canonical_schema_1_4(self):
        from jsonschema import Draft202012Validator, FormatChecker
        schema = json.loads((ROOT / 'schemas/content-1.4.schema.json').read_text(encoding='utf-8'))
        validator = Draft202012Validator(schema, format_checker=FormatChecker())
        errors = [(task['id'], list(validator.iter_errors(task))) for task in self.tasks]
        self.assertTrue(all(not task_errors for _, task_errors in errors), [task_id for task_id, task_errors in errors if task_errors])

    def test_category_registry_entry_is_active_and_unique(self):
        matches = [item for item in self.registry['categories'] if item['id'] == CATEGORY_ID]
        self.assertEqual(len(matches), 1)
        self.assertTrue(matches[0]['active'])
        self.assertEqual(matches[0]['domain'], 'knowledge')

    def test_all_tasks_belong_to_the_language_category(self):
        self.assertTrue(all(task['domain'] == 'knowledge' and task['categoryId'] == CATEGORY_ID for task in self.tasks))

    def test_react_knowledge_world_is_registered_exactly_once(self):
        source = (ROOT / 'src/features/knowledge/knowledgeContent.ts').read_text(encoding='utf-8')
        self.assertEqual(source.count("key: 'language-communication'"), 1)
        self.assertEqual(source.count("categoryId: 'knowledge.language-communication'"), 1)
        self.assertEqual(source.count("content/knowledge/sprache-kommunikation/tasks.json"), 1)

    def test_knowledge_catalog_has_seven_unique_worlds(self):
        source = (ROOT / 'src/features/knowledge/knowledgeContent.ts').read_text(encoding='utf-8')
        block = source.split('export const KNOWLEDGE_WORLDS: KnowledgeWorld[] = [', 1)[1].split('];', 1)[0]
        keys = re.findall(r"key: '([^']+)'", block)
        categories = re.findall(r"categoryId: '([^']+)'", block)
        paths = re.findall(r"path: '([^']+)'", block)
        self.assertEqual(len(keys), 7)
        self.assertEqual(len(keys), len(set(keys)))
        self.assertEqual(len(categories), 7)
        self.assertEqual(len(categories), len(set(categories)))
        self.assertEqual(len(paths), 7)
        self.assertEqual(len(paths), len(set(paths)))

    def test_global_wrong_answer_review_uses_all_seven_worlds(self):
        source = (ROOT / 'src/features/knowledge/KnowledgePage.tsx').read_text(encoding='utf-8')
        self.assertIn("? KNOWLEDGE_WORLDS", source)
        self.assertIn(": [selectedWorld]", source)

    def test_profile_progress_area_is_registered_exactly_once(self):
        source = (ROOT / 'src/features/profile/ProfilePage.tsx').read_text(encoding='utf-8')
        self.assertEqual(source.count("id: 'knowledge.language-communication'"), 1)

    def test_service_worker_precaches_language_tasks_exactly_once(self):
        source = (ROOT / 'scripts/generate-sw.mjs').read_text(encoding='utf-8')
        self.assertEqual(source.count("'./content/knowledge/sprache-kommunikation/tasks.json'"), 1)

    def test_competence_references_resolve(self):
        valid = {item['competenceId'] for item in self.competences['competencies']}
        self.assertTrue(all(task['competenceId'] in valid for task in self.tasks))
        self.assertEqual(self.competences['status'], 'approved')
        pattern = r'competence\.[a-z0-9]+(?:-[a-z0-9]+)*\.[a-z0-9]+(?:-[a-z0-9]+)*'
        self.assertTrue(all(re.fullmatch(pattern, task['competenceId']) for task in self.tasks))

    def test_claim_mapping_covers_all_tasks_and_source_refs_resolve(self):
        task_ids = {task['id'] for task in self.tasks}
        mapped = {item['taskId'] for item in self.claims}
        source_ids = {item['sourceId'] for item in self.sources}
        self.assertTrue(task_ids.issubset(mapped))
        self.assertTrue(all(item['sourceId'] in source_ids for item in self.claims))

    def test_difficulty_distribution_and_expert_challenge(self):
        counts = {level: sum(task['difficulty'] == level for task in self.tasks) for level in ['easy', 'medium', 'hard']}
        self.assertEqual(counts, {'easy': 59, 'medium': 40, 'hard': 1})
        self.assertEqual(counts['medium'] + counts['hard'], 41)

    def test_no_age_or_difficulty_relabeling(self):
        self.assertTrue(all('ageRange' not in task and 'recommendedMinAge' not in task for task in self.tasks))
        self.assertEqual({task['difficulty'] for task in self.tasks}, {'easy', 'medium', 'hard'})

    def test_source_task_file_matches_v0510_sha256(self):
        provenance = json.loads((CONTENT / 'CONTENT-PACKAGE-MANIFEST-V0.5.10.json').read_text(encoding='utf-8'))
        digest = hashlib.sha256((ROOT / 'docs/archive/source-baselines/sprache-kommunikation-tasks-v0.5.10.json').read_bytes()).hexdigest()
        self.assertEqual(digest, provenance['sourceTaskFileSha256'])
        self.assertEqual(provenance['taskCount'], 100)

    def test_no_duplicate_ids_across_existing_knowledge_worlds(self):
        ids = {task['id'] for task in self.tasks}
        directories = ['natur-umwelt', 'zahlen-mathematik', 'geschichte-welt', 'wissenschaft-welt', 'technik-digitales', 'sport-bewegung']
        for directory in directories:
            existing = json.loads((ROOT / 'public/content/knowledge' / directory / 'tasks.json').read_text(encoding='utf-8'))
            self.assertTrue(ids.isdisjoint({task['id'] for task in existing}), directory)


if __name__ == '__main__':
    unittest.main()
