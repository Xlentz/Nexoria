import json, sys, unittest
from pathlib import Path
BASE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BASE/"scripts"))
from validate_content import Draft202012Validator, FormatChecker, load_json, validate_record

class ContentTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.schemas = {
            "1.3": Draft202012Validator(load_json(BASE/"schemas/content.schema.json"), format_checker=FormatChecker()),
            "1.4": Draft202012Validator(load_json(BASE/"schemas/content-1.4.schema.json"), format_checker=FormatChecker()),
        }
        cls.registry = load_json(BASE/"public/content/registry/category-registry.json")
        cls.categories = {x["id"]:x for x in cls.registry["categories"]}
        cls.validator = cls.schemas
        cls.example = load_json(BASE/"examples/example-single-choice.json")
    def clone(self):
        return json.loads(json.dumps(self.example))
    def test_knowledge_registry_is_active(self):
        self.assertEqual(self.registry["status"], "active")
        self.assertTrue(self.categories["knowledge.nature-environment"]["active"])
        self.assertTrue(self.categories["knowledge.numbers-mathematics"]["active"])

    def test_valid_draft(self):
        self.assertEqual(validate_record(self.example,self.validator,self.categories),[])
    def test_unknown_category(self):
        x=self.clone(); x["categoryId"]="knowledge.not-real"
        self.assertTrue(validate_record(x,self.validator,self.categories))
    def test_domain_mismatch(self):
        x=self.clone(); x["domain"]="thinking"
        self.assertTrue(validate_record(x,self.validator,self.categories))
    def test_published_without_review(self):
        x=self.clone(); x["status"]="published"
        self.assertTrue(validate_record(x,self.validator,self.categories))
    def test_published_with_failed_check(self):
        x=self.clone(); x["status"]="published"
        x["review"]={"reviewedAt":"2026-12-03","reviewer":"Redaktion","checks":{
          "factual":True,"didactic":True,"answerLogic":True,"duplicates":False,"technical":True}}
        self.assertTrue(validate_record(x,self.validator,self.categories))
    def test_duplicate_option_ids(self):
        x=self.clone(); x["payload"]["options"][1]["id"]=x["payload"]["options"][0]["id"]
        self.assertTrue(validate_record(x,self.validator,self.categories))

    def test_nature_environment_category_records(self):
        records = load_json(BASE/"content/knowledge/natur-umwelt/tasks.json")
        self.assertEqual(len(records), 98)
        ids = [record["id"] for record in records]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertEqual(len({record["topicId"] for record in records}), 7)
        for record in records:
            self.assertEqual(validate_record(record, self.validator, self.categories), [], record["id"])

    def test_numbers_mathematics_category_records(self):
        records = load_json(BASE/"content/knowledge/zahlen-mathematik/tasks.json")
        self.assertEqual(len(records), 100)
        ids = [record["id"] for record in records]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertEqual({record["categoryId"] for record in records}, {"knowledge.numbers-mathematics"})
        self.assertEqual({record["status"] for record in records}, {"published"})  # RC15: content/ mirrors public/content/
        self.assertEqual({record["contentType"] for record in records}, {"single-choice", "short-answer"})
        for record in records:
            self.assertEqual(validate_record(record, self.validator, self.categories), [], record["id"])


    def test_thinking_logic_pilot_records(self):
        records = load_json(BASE/"content/logic/logic-reasoning/tasks.json")
        self.assertEqual(len(records), 30)
        self.assertEqual({record["domain"] for record in records}, {"thinking"})
        self.assertEqual({record["categoryId"] for record in records}, {"thinking.logic-reasoning"})
        self.assertEqual({record["status"] for record in records}, {"published"})  # RC15: content/ mirrors public/content/
        self.assertEqual({record["contentType"] for record in records}, {"single-choice", "short-answer"})
        ids = [record["id"] for record in records]
        self.assertEqual(len(ids), len(set(ids)))
        for record in records:
            self.assertEqual(validate_record(record, self.validator, self.categories), [], record["id"])
            self.assertTrue(record["review"]["checks"]["technical"])
            payload = record["payload"]
            if record["contentType"] == "single-choice":
                option_ids = [option["id"] for option in payload["options"]]
                self.assertEqual(len(option_ids), len(set(option_ids)))
                self.assertEqual(len(payload["correctOptionIds"]), 1)
                self.assertIn(payload["correctOptionIds"][0], option_ids)
            else:
                self.assertIn(payload["expectedAnswer"], payload["acceptedAnswers"])

if __name__ == "__main__":
    unittest.main()
