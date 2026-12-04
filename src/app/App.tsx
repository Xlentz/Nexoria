import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigation } from '../components/Navigation';
import { Icon } from '../components/Icon';
import { StartPage } from '../features/start/StartPage';
import { KnowledgePage } from '../features/knowledge/KnowledgePage';
import { ThinkingPage } from '../features/logic/ThinkingPage';
import { LearningPage } from '../features/academy/LearningPage';
import { ProfilePage } from '../features/profile/ProfilePage';
import { loadProfile, saveProfile } from '../storage/profile';
import { resetAllLearningData } from '../storage/learning';
import { DEFAULT_PROFILE, PAGE_META, type PageId, type UserProfile } from '../types';

const validPages: PageId[] = ['start', 'wissen', 'denken', 'lernen', 'profil'];

function pageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return validPages.includes(hash as PageId) ? (hash as PageId) : 'start';
}

function useEffectiveTheme(preference: UserProfile['theme']) {
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const applyTheme = () => {
      const effective = preference === 'system' ? (media.matches ? 'light' : 'dark') : preference;
      document.documentElement.dataset.theme = effective;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', effective === 'light' ? '#f2f6f9' : '#071a31');
    };
    applyTheme();
    if (preference === 'system') {
      media.addEventListener('change', applyTheme);
      return () => media.removeEventListener('change', applyTheme);
    }
  }, [preference]);
}

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());
  const [activePage, setActivePage] = useState<PageId>(() => pageFromHash());
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [online, setOnline] = useState(navigator.onLine);

  useEffectiveTheme(profile.theme);

  useEffect(() => {
    document.documentElement.dataset.textScale = profile.textScale;
  }, [profile.textScale]);

  useEffect(() => {
    setStorageAvailable(saveProfile(profile));
  }, [profile]);

  useEffect(() => {
    const onHashChange = () => setActivePage(pageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
    void navigator.serviceWorker.register('./sw.js').catch((error: unknown) => {
      console.error('Nexoria Service Worker konnte nicht registriert werden.', error);
    });
  }, []);

  const startWrongAnswerReview = useCallback(() => {
    setActivePage('wissen');
    window.history.pushState(null, '', `${window.location.pathname}?pilot=1&repeat=wrong#wissen`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigate = useCallback((page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) window.location.hash = page;
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, []);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setProfile((current) => ({ ...current, ...patch }));
  }, []);

  const resetEverything = useCallback(async () => {
    await resetAllLearningData();
    window.localStorage.removeItem('nexoria.profile.v1');
    setProfile(DEFAULT_PROFILE);
    setActivePage('start');
    window.history.replaceState(null, '', `${window.location.pathname}#start`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const pageTitle = useMemo(() => PAGE_META[activePage].title, [activePage]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Zum Inhalt springen</a>
      <Navigation activePage={activePage} onNavigate={navigate} profile={profile} />
      <div className="main-column">
        <header className="topbar">
          <div className="topbar-brand">
            <img src="./icons/nexoria-app-icon.svg" alt="" />
            <span>NEXORIA</span>
          </div>
          <div className="topbar-right">
            <span className={`connection-pill${online ? '' : ' is-offline'}`}>
              <span className="connection-dot" />
              {online ? 'LOKAL FIRST' : 'OFFLINE'}
            </span>
            <button className="topbar-profile" onClick={() => navigate('profil')} aria-label="Profil öffnen">
              <span className="avatar avatar-top" aria-hidden="true">{profile.avatar}</span>
            </button>
          </div>
        </header>

        <main className="main-content" id="main-content" tabIndex={-1} key={activePage}>
          <div className="mobile-page-label"><span className="mobile-page-symbol" />{pageTitle}</div>
          {activePage === 'start' && <StartPage profile={profile} onNavigate={navigate} onRepeatWrong={startWrongAnswerReview} />}
          {activePage === 'wissen' && <KnowledgePage profile={profile} />}
          {activePage === 'denken' && <ThinkingPage />}
          {activePage === 'lernen' && <LearningPage />}
          {activePage === 'profil' && (
            <ProfilePage profile={profile} onChange={updateProfile} storageAvailable={storageAvailable} onResetAll={resetEverything} />
          )}
        </main>

        <footer className="app-footer">
          <span>NEXORIA <span className="footer-separator">·</span> WISSEN · DENKEN · LERNEN · ENTDECKEN</span>
          <span><Icon name="shield" size={13} /> Lokal auf diesem Gerät</span>
        </footer>
      </div>
    </div>
  );
}
