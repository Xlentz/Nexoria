import json
import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]

class ScienceSpaceIntegrationTests(unittest.TestCase):
    def test_category_is_active_in_registry(self):
        registry = json.loads((ROOT / "public/content/registry/category-registry.json").read_text(encoding="utf-8"))
        category = next(x for x in registry["categories"] if x["id"] == "knowledge.science-space")
        self.assertTrue(category["active"])
        self.assertEqual(category["label"], "Wissenschaft & Weltall")

    def test_category_is_registered_in_knowledge_ui(self):
        source = (ROOT / "src/features/knowledge/knowledgeContent.ts").read_text(encoding="utf-8")
        self.assertIn("key: 'science-space'", source)
        self.assertIn("content/knowledge/wissenschaft-welt/tasks.json", source)

    def test_all_science_tasks_are_reviewed_and_have_review_metadata(self):
        tasks = json.loads((ROOT / "content/knowledge/wissenschaft-welt/tasks.json").read_text(encoding="utf-8"))
        self.assertEqual(len(tasks), 102)
        self.assertEqual(len({x["id"] for x in tasks}), 102)
        from collections import Counter
        # RC15: content/ mirrors public/content/; all records are published and technically checked.
        self.assertEqual(Counter(x["review"]["checks"]["technical"] for x in tasks), {True: 102})
        for task in tasks:
            self.assertEqual(task["categoryId"], "knowledge.science-space")
            self.assertEqual(task["status"], "published")
            self.assertEqual(task["review"]["checks"]["factual"], True)
            self.assertIn(task["review"]["checks"]["technical"], {True, False})
            self.assertEqual(len(task["hints"]), 1)
            self.assertNotEqual(task["hints"][0], "Achte auf die zentrale naturwissenschaftliche Eigenschaft oder den beschriebenen Zusammenhang.")

    def test_science_tasks_have_sources_and_claim_mapping(self):
        tasks = json.loads((ROOT / "content/knowledge/wissenschaft-welt/tasks.json").read_text(encoding="utf-8"))
        claims = json.loads((ROOT / "content/knowledge/wissenschaft-welt/SOURCE-CLAIM-MAPPING-V1.0.json").read_text(encoding="utf-8"))
        self.assertEqual(len(claims), 102)
        claim_ids = {x["contentId"] for x in claims}
        for task in tasks:
            self.assertTrue(task["sources"])
            self.assertIn(task["id"], claim_ids)

if __name__ == "__main__":
    unittest.main()
