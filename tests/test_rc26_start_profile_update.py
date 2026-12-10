"""RC26: neue Startseite, gegliedertes Profil, Update-Suche."""
import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def read(rel):
    return (ROOT / rel).read_text(encoding='utf-8')


class StartPageTests(unittest.TestCase):
    def setUp(self):
        self.start = read('src/features/start/StartPage.tsx')

    def test_shows_all_three_areas(self):
        for text in ('Was möchtest du tun?', 'Wissen entdecken', 'Denken trainieren', 'Für die Schule lernen'):
            self.assertIn(text, self.start)

    def test_continue_and_progress_sections(self):
        self.assertIn('Weitermachen', self.start)
        self.assertIn('Dein Lernstand', self.start)
        self.assertIn('loadLearningUnits', self.start)

    def test_no_duplicate_profile_entry(self):
        self.assertNotIn("onNavigate('profil')}>Profil", self.start)


class ProfileTests(unittest.TestCase):
    def setUp(self):
        self.profile = read('src/features/profile/ProfilePage.tsx')

    def test_sections(self):
        for text in ('Über dich', 'Mein Lernstand', 'Einstellungen', 'App und Updates', 'Alles zurücksetzen'):
            self.assertIn(text, self.profile)

    def test_learning_units_in_progress(self):
        self.assertIn('getUnitProgress', self.profile)

    def test_update_button(self):
        self.assertIn('Nach Updates suchen', self.profile)
        self.assertIn('checkForUpdate(true)', self.profile)
        self.assertIn('APP_VERSION', self.profile)


class UpdateMechanismTests(unittest.TestCase):
    def test_build_writes_version_json(self):
        gen = read('scripts/generate-sw.mjs')
        self.assertIn("'version.json'", gen.replace('relativePath === ', ''))
        self.assertIn("cache: 'no-store'", gen)

    def test_service_checks_version_json_without_cache(self):
        svc = read('src/services/appUpdate.ts')
        self.assertIn('version.json', svc)
        self.assertIn("cache: 'no-store'", svc)
        self.assertIn('location.reload()', svc)
        self.assertIn('nexoria.update.attempt', svc)  # Schleifenschutz

    def test_sw_registration_bypasses_http_cache(self):
        self.assertIn("updateViaCache: 'none'", read('src/app/App.tsx'))
        self.assertIn('<UpdateBanner', read('src/app/App.tsx'))

    def test_version_consistent(self):
        version = json.loads(read('package.json'))['version']
        self.assertIn(f"nexoria-shell-{version}", read('public/sw.js'))
        self.assertIn('__APP_VERSION__', read('vite.config.ts'))


if __name__ == '__main__':
    unittest.main()
