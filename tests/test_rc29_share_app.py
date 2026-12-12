"""RC29: Link zur App teilen (Teilen-Menü oder Kopieren)."""
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
read = lambda rel: (ROOT / rel).read_text(encoding='utf-8')


class ShareAppTests(unittest.TestCase):
    def setUp(self):
        self.service = read('src/services/shareApp.ts')
        self.component = read('src/components/ShareApp.tsx')

    def test_uses_share_sheet_with_clipboard_fallback(self):
        self.assertIn('navigator.share(', self.service)
        self.assertIn('navigator.clipboard', self.service)
        self.assertIn("'AbortError'", self.service)  # Abbrechen ist kein Fehler

    def test_shares_app_start_address_only(self):
        self.assertIn('import.meta.env.BASE_URL', self.service)
        self.assertNotIn('window.location.href', self.service)

    def test_profile_and_start_page_offer_sharing(self):
        self.assertIn('<ShareAppPanel />', read('src/features/profile/ProfilePage.tsx'))
        self.assertIn('<ShareAppButton />', read('src/features/start/StartPage.tsx'))
        for text in ('Nexoria teilen', 'Link teilen', 'Link kopieren'):
            self.assertIn(text, self.component)


if __name__ == '__main__':
    unittest.main()
