"""RC31: Kurzanleitung „Auf den Home-Bildschirm“ (Installation als App)."""
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
read = lambda rel: (ROOT / rel).read_text(encoding='utf-8')


class InstallGuideTests(unittest.TestCase):
    def setUp(self):
        self.service = read('src/services/installApp.ts')
        self.component = read('src/components/ShareApp.tsx')

    def test_detects_installed_app_and_platforms(self):
        self.assertIn("'(display-mode: standalone)'", self.service)
        self.assertIn('standalone === true', self.service)  # iOS Safari
        self.assertIn("navigator.maxTouchPoints > 1", self.service)  # iPadOS meldet sich als Mac
        for platform in ('ios:', 'android:', 'desktop:'):
            self.assertIn(platform, self.service)

    def test_uses_browser_install_prompt_where_available(self):
        self.assertIn("'beforeinstallprompt'", self.service)
        self.assertIn('event.preventDefault()', self.service)
        self.assertIn("'appinstalled'", self.service)
        self.assertIn('Jetzt installieren', self.component)

    def test_ios_steps_name_safari_share_and_home_screen(self):
        for text in ('Safari', 'Teilen-Symbol', 'Zum Home-Bildschirm', 'Hinzufügen'):
            self.assertIn(text, self.service)

    def test_profile_and_start_page_offer_guide(self):
        self.assertIn('<InstallAppPanel />', read('src/features/profile/ProfilePage.tsx'))
        self.assertIn('<InstallAppHint />', read('src/features/start/StartPage.tsx'))
        self.assertIn('Anleitung für andere Geräte', self.component)
        # Hinweis auf getrennten Speicher der Home-Bildschirm-App auf iPhone/iPad
        self.assertIn('eigenen Speicher', self.component)


if __name__ == '__main__':
    unittest.main()
