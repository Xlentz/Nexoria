import json
import unittest
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from release_gate import collect_inventory

class ReleaseIntegrityTests(unittest.TestCase):
    def test_all_twelve_task_packages_are_present_in_service_worker_precache(self):
        generator = (ROOT / "scripts" / "generate-sw.mjs").read_text(encoding="utf-8")
        required = [
            "content/registry/category-registry.json",
            "content/knowledge/natur-umwelt/tasks.json",
            "content/knowledge/zahlen-mathematik/tasks.json",
            "content/knowledge/geschichte-welt/tasks.json",
            "content/knowledge/wissenschaft-welt/tasks.json",
            "content/knowledge/technik-digitales/tasks.json",
            "content/knowledge/sport-bewegung/tasks.json",
            "content/knowledge/sprache-kommunikation/tasks.json",
            "content/logic/logic-reasoning/tasks.json",
            "content/logic/patterns-sequences/tasks.json",
            "content/logic/spatial-thinking/tasks.json",
            "content/logic/strategy-planning/tasks.json",
            "content/logic/brain-teasers/tasks.json",
        ]
        for relative in required:
            with self.subTest(asset=relative):
                self.assertIn("./" + relative, generator)
                self.assertTrue((ROOT / "public" / relative).is_file())

    def test_manifest_icons_exist(self):
        manifest = json.loads((ROOT / "public" / "manifest.webmanifest").read_text(encoding="utf-8"))
        for icon in manifest["icons"]:
            with self.subTest(icon=icon["src"]):
                self.assertTrue((ROOT / "public" / icon["src"].removeprefix("./")).is_file())

    def test_all_fixed_service_worker_assets_exist(self):
        assets = [
            "icons/nexoria-app-icon.svg",
            "icons/icon-192.png",
            "icons/apple-touch-icon.png",
            "icons/icon-512.png",
            "icons/icon-maskable-512.png",
            "images/nexoria-logo.svg",
            "manifest.webmanifest",
        ]
        for relative in assets:
            with self.subTest(asset=relative):
                self.assertTrue((ROOT / "public" / relative).is_file())

    def test_public_runtime_inventory_contains_only_published_or_retired_records(self):
        inventory = collect_inventory()
        self.assertEqual(inventory["files"], 15)
        self.assertEqual(inventory["tasks"], 1050)
        self.assertEqual(inventory["uniqueIds"], 1050)
        self.assertEqual(inventory["statuses"].get("published", 0), 1011)
        self.assertEqual(inventory["statuses"].get("retired", 0), 39)
        self.assertEqual(inventory["awaitingPublication"], 0)
        self.assertEqual(inventory["invalidFiles"], [])
        self.assertEqual(inventory["duplicateIds"], [])

if __name__ == "__main__":
    unittest.main()
