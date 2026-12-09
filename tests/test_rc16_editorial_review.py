"""RC16: Redaktionsprüfung durch Claude, keine offenen Prüfvermerke."""
import json
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
import release_gate  # noqa: E402

TASK_FILES = sorted((ROOT / 'public' / 'content').glob('*/*/tasks.json'))


def tasks():
    for path in TASK_FILES:
        yield from json.loads(path.read_text(encoding='utf-8'))


def by_suffix(suffix):
    return next(t for t in tasks() if t['id'].endswith(suffix))


class EditorialReviewTests(unittest.TestCase):
    def test_no_pending_review_markers_in_task_files(self):
        for path in TASK_FILES:
            text = path.read_text(encoding='utf-8').lower()
            self.assertNotIn('vier-augen', text, path)
            self.assertNotIn('ausstehend', text, path)

    def test_every_published_task_has_complete_review(self):
        published = [t for t in tasks() if t['status'] == 'published']
        self.assertEqual(len(published), 1011)  # 808 Wissen/Denken + 203 Lernen (RC25: 73 Zeitformen, 64 Fälle, 66 Satzglieder)
        for task in published:
            self.assertIsNone(release_gate.review_problem(task.get('review')), task['id'])
            self.assertIn('Claude', task['review']['reviewer'])

    def test_release_gate_rejects_pending_or_incomplete_review(self):
        checks = {name: True for name in release_gate.REQUIRED_CHECKS}
        good = {'reviewedAt': '2026-12-09', 'reviewer': 'Nexoria-Redaktion – Claude (KI-Redaktionsprüfung)', 'checks': checks}
        self.assertIsNone(release_gate.review_problem(good))
        self.assertIsNotNone(release_gate.review_problem(dict(good, reviewer='Claude (Vier-Augen-Prüfung ausstehend)')))
        self.assertIsNotNone(release_gate.review_problem(dict(good, checks=dict(checks, factual=False))))
        self.assertIsNotNone(release_gate.review_problem(None))

    def test_editorial_process_is_documented_for_future_content(self):
        process = (ROOT / 'docs' / 'REDAKTIONSPROZESS.md').read_text(encoding='utf-8')
        self.assertIn('bei der Erstellung', process)
        agent_rules = (ROOT / 'CLAUDE.md').read_text(encoding='utf-8')
        self.assertIn('docs/REDAKTIONSPROZESS.md', agent_rules)

    def test_technology_batch_sync_cannot_overwrite_reviewed_tasks(self):
        result = subprocess.run(['node', 'scripts/sync-technology-digital.mjs'], cwd=ROOT, capture_output=True, text=True)
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('--overwrite-from-batches', result.stderr)


class ReviewFindingsTests(unittest.TestCase):
    def test_neighbouring_angle_prompt_matches_answer(self):
        task = by_suffix('7f2b96672b23')
        self.assertIn('Nebenwinkel', task['prompt'])
        self.assertIn('118°', task['prompt'])

    def test_twelve_coin_task_has_unique_answer(self):
        task = by_suffix('0d990b138ddd')
        self.assertIn('mindestens', task['prompt'])
        payload = task['payload']
        answers = payload.get('acceptedAnswers') or [o['text'] for o in payload.get('options', []) if o['id'] in payload.get('correctOptionIds', [])]
        self.assertTrue(any(a.strip().startswith('3') or a.strip().lower() == 'drei' for a in answers), answers)

    def test_no_exact_duplicate_prompts_within_a_world(self):
        for path in TASK_FILES:
            prompts = [t['prompt'].strip().lower() for t in json.loads(path.read_text(encoding='utf-8')) if t['status'] == 'published']
            self.assertEqual(len(prompts), len(set(prompts)), path)


class AnswerLengthBalanceTests(unittest.TestCase):
    """RC17: Die richtige Antwort ist nicht häufiger die längste, als der Zufall erwarten lässt."""

    def _single_choice(self):
        return [t for t in tasks() if t['status'] == 'published' and t['contentType'] == 'single-choice']

    def test_correct_answer_is_longest_no_more_often_than_chance(self):
        items = self._single_choice()
        longest = 0
        chance = 0.0
        for task in items:
            options = task['payload']['options']
            correct = task['payload']['correctOptionIds'][0]
            lengths = {o['id']: len(o['text']) for o in options}
            chance += 1 / len(options)
            if lengths[correct] > max(v for k, v in lengths.items() if k != correct):
                longest += 1
        self.assertLessEqual(longest, chance * 1.05, f'{longest} von {len(items)}; Zufall ≈ {chance:.0f}')

    def test_correct_answer_is_not_systematically_shortest(self):
        items = self._single_choice()
        shortest = sum(
            1 for t in items
            if len(next(o['text'] for o in t['payload']['options'] if o['id'] == t['payload']['correctOptionIds'][0]))
            < min(len(o['text']) for o in t['payload']['options'] if o['id'] != t['payload']['correctOptionIds'][0])
        )
        self.assertLessEqual(shortest / len(items), 0.25)


class SourceLabelTests(unittest.TestCase):
    """RC19: Quellenangaben nennen den Titel der Quelle, keine Platzhalter."""

    def test_published_sources_have_descriptive_labels(self):
        generic = {'', 'fachquelle', 'quelle', 'link', 'website'}
        offenders = [
            (task['id'], source.get('url'))
            for task in tasks() if task.get('status') == 'published'
            for source in task.get('sources') or []
            if (source.get('label') or '').strip().lower() in generic
        ]
        self.assertEqual(offenders, [])


class Rc20RegressionTests(unittest.TestCase):
    """RC20: Befunde aus dem Gerätetest auf dem iPhone."""

    def test_manifest_is_served_from_site_root(self):
        # Ein relativer Pfad lässt Vite das Manifest nach assets/ verschieben. start_url "./" zeigt dann auf
        # assets/ und die Home-Bildschirm-App öffnet eine 404-Seite.
        index = (ROOT / 'index.html').read_text(encoding='utf-8')
        self.assertIn('<link rel="manifest" href="/manifest.webmanifest" />', index)
        manifest = json.loads((ROOT / 'public' / 'manifest.webmanifest').read_text(encoding='utf-8'))
        self.assertEqual(manifest['start_url'], './')

    def test_learning_objective_only_shown_after_answering(self):
        # Das Lernziel nennt oft die Lösung und darf erst in der Rückmeldung erscheinen.
        for name in ('knowledge/KnowledgePage.tsx', 'logic/ThinkingPage.tsx'):
            source = (ROOT / 'src' / 'features' / name).read_text(encoding='utf-8')
            lines = [line for line in source.splitlines() if 'task.learningObjective' in line]
            self.assertTrue(lines, name)
            self.assertTrue(all('feedback-objective' in line for line in lines), name)


class Rc21SourceVisibilityTests(unittest.TestCase):
    """RC21: Quellen sind interne Rechercheleg und werden in der App nicht angezeigt."""

    def test_sources_are_not_rendered_in_the_app(self):
        for path in (ROOT / 'src').rglob('*.tsx'):
            self.assertNotIn('.sources', path.read_text(encoding='utf-8'), path.name)

    def test_published_tasks_keep_sources_as_research_record(self):
        missing = [t['id'] for t in tasks() if t.get('status') == 'published' and t.get('domain') == 'knowledge' and not t.get('sources')]
        self.assertEqual(missing, [])


if __name__ == '__main__':
    unittest.main()
