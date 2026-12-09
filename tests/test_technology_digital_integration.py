import json
import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]
CONTENT = ROOT / "content/knowledge/technik-digitales"

class TechnologyDigitalIntegrationTests(unittest.TestCase):
    def test_category_is_active_in_registry(self):
        registry = json.loads((ROOT / "public/content/registry/category-registry.json").read_text(encoding="utf-8"))
        category = next(x for x in registry["categories"] if x["id"] == "knowledge.technology-digital")
        self.assertTrue(category["active"])
        self.assertEqual(category["label"], "Technik & Digitales")

    def test_category_is_registered_in_knowledge_ui_and_precache(self):
        source = (ROOT / "src/features/knowledge/knowledgeContent.ts").read_text(encoding="utf-8")
        self.assertIn("key: 'technology-digital'", source)
        self.assertIn("content/knowledge/technik-digitales/tasks.json", source)
        sw = (ROOT / "scripts/generate-sw.mjs").read_text(encoding="utf-8")
        self.assertIn("./content/knowledge/technik-digitales/tasks.json", sw)

    def test_all_100_tasks_are_available_and_audited(self):
        tasks = json.loads((CONTENT / "tasks.json").read_text(encoding="utf-8"))
        self.assertEqual(len(tasks), 100)
        self.assertEqual(len({x["id"] for x in tasks}), 100)
        from collections import Counter
        self.assertEqual(Counter(task["status"] for task in tasks), {"published": 91, "retired": 9})  # RC15: content/ mirrors public/content/
        for task in tasks:
            self.assertEqual(task["categoryId"], "knowledge.technology-digital")
            self.assertIn(task["status"], {"published", "retired"})  # RC15: content/ mirrors public/content/
            self.assertTrue(task["topicId"])
            self.assertTrue(task["competenceId"])
            self.assertTrue(task["sources"])

    def test_claim_mapping_covers_every_task(self):
        tasks = json.loads((CONTENT / "tasks.json").read_text(encoding="utf-8"))
        mapping = json.loads((CONTENT / "SOURCE-CLAIM-MAPPING.json").read_text(encoding="utf-8"))
        task_ids = {x["id"] for x in tasks}
        claim_ids = {x["taskId"] for x in mapping["claimMappings"]}
        self.assertEqual(task_ids, claim_ids)
        self.assertEqual(len(mapping["claimMappings"]), 101)

if __name__ == "__main__":
    unittest.main()
