import { useEffect, useState } from 'react';
import type { PageId, UserProfile } from '../../types';
import { getAllTaskResults, getOpenIncorrectResults, type StoredTaskResult } from '../../storage/learning';
import { Icon } from '../../components/Icon';

interface StartPageProps {
  profile: UserProfile;
  onNavigate: (page: PageId) => void;
  onRepeatWrong: () => void;
}

export function StartPage({ profile, onNavigate, onRepeatWrong }: StartPageProps) {
  const [history, setHistory] = useState<StoredTaskResult[]>([]);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [historyError, setHistoryError] = useState('');
  const [openIncorrectCount, setOpenIncorrectCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      getAllTaskResults('knowledge.nature-environment'),
      getOpenIncorrectResults('knowledge.nature-environment'),
    ])
      .then(([items, openIncorrect]) => { if (!cancelled) { setHistory(items); setOpenIncorrectCount(openIncorrect.length); } })
      .catch(() => { if (!cancelled) setHistoryError('Die lokale Lernhistorie konnte gerade nicht geladen werden.'); })
      .finally(() => { if (!cancelled) setHistoryLoaded(true); });
    return () => { cancelled = true; };
  }, []);

  const correctCount = history.filter((item) => item.outcome !== 'incorrect').length;
  const incorrectCount = history.filter((item) => item.outcome === 'incorrect').length;
  const firstName = profile.name.trim();
  return (
    <div className="start-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">WILLKOMMEN</div>
          <h1>{firstName ? `Hallo, ${firstName}.` : 'Willkommen bei Nexoria.'}</h1>
          <p>Hier beginnt dein nächster Gedanke.</p>
        </div>
        <button className="welcome-avatar" onClick={() => onNavigate('profil')} aria-label="Profil und Einstellungen öffnen">
          <span>{profile.avatar}</span>
          <small>Profil</small>
        </button>
      </section>

      <section className="brand-stage" aria-label="Nexoria – Wissen, Denken, Lernen, Entdecken">
        <div className="brand-stage-glow" aria-hidden="true" />
        <img src="./images/nexoria-logo.svg" className="hero-logo" alt="Nexoria – Wissen, Denken, Lernen, Entdecken" />
      </section>

      <div className="section-title-row">
        <div>
          <div className="eyebrow">DEIN ÜBERBLICK</div>
          <h2>Dein Lernraum entsteht.</h2>
        </div>
        <span className="setup-pill">GRUNDGERÜST AKTIV</span>
      </div>

      <div className="home-grid">
        <section className="home-card continue-card">
          <div className="home-card-icon"><Icon name="sparkles" size={23} /></div>
          <div className="home-card-content">
            <span className="card-overline">WEITERLERNEN</span>
            <h3>Dein nächster Schritt</h3>
            <p>Sobald Lerninhalte bereitstehen, kannst du hier direkt weitermachen.</p>
            <button className="text-action" onClick={() => onNavigate('wissen')}>Wissen entdecken <Icon name="chevron" size={16} /></button>
          </div>
        </section>

        <section className="home-card progress-card">
          <div className="home-card-icon muted-icon"><Icon name="target" size={23} /></div>
          <div className="home-card-content">
            <span className="card-overline">FORTSCHRITT · NATUR & UMWELT</span>
            <h3>Dein Lernstand</h3>
            {!historyLoaded ? <p>Lernhistorie wird geladen …</p> :
              historyError ? <p role="status">{historyError}</p> :
              history.length === 0 ? <><p>Deine abgeschlossenen Pilotaufgaben erscheinen hier.</p><span className="empty-state-label">Noch keine gespeicherten Ergebnisse</span></> :
              <><div className="history-stats">
                <div><strong>{history.length}</strong><small>Bearbeitet</small></div>
                <div><strong>{correctCount}</strong><small>Richtig</small></div>
                <div><strong>{incorrectCount}</strong><small>Falsch</small></div>
              </div></>}
            <button className="text-action" onClick={() => onNavigate('wissen')}>Zur Wissenswelt <Icon name="chevron" size={16} /></button>
            {historyLoaded && openIncorrectCount > 0 && <button className="primary-action repeat-wrong-action" onClick={onRepeatWrong}>Gezielt wiederholen · {openIncorrectCount} {openIncorrectCount === 1 ? 'Aufgabe' : 'Aufgaben'}</button>}
          </div>
        </section>
      </div>

      <section className="learning-history-panel panel">
        <div className="panel-heading">
          <div className="settings-symbol"><Icon name="book" size={20} /></div>
          <div><h2>Lernhistorie</h2><p>Deine zuletzt abgeschlossenen Pilotaufgaben – nur lokal auf diesem Gerät</p></div>
        </div>
        {!historyLoaded ? <p className="field-hint">Einträge werden geladen …</p> :
          historyError ? <p className="field-hint" role="status">{historyError}</p> :
          history.length === 0 ? <p className="field-hint">Noch keine gespeicherten Aufgaben. Nach jeder abgeschlossenen Pilotfrage erscheint hier ein Eintrag.</p> :
          <ol className="learning-history-list">
            {history.slice(0, 20).map((item) => (
              <li key={item.id}>
                <span className={`history-result-dot ${item.outcome === 'incorrect' ? 'is-incorrect' : item.outcome === 'correct_supported' ? 'is-supported' : 'is-correct'}`} aria-hidden="true" />
                <span className="history-entry-copy">
                  <strong>{item.outcome === 'incorrect' ? 'Nicht richtig' : item.outcome === 'correct_supported' ? 'Richtig mit Hinweis' : 'Selbstständig richtig'}</strong>
                  <small>{new Date(item.completedAt).toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' })} · {item.difficulty === 'easy' ? 'Leicht' : item.difficulty === 'medium' ? 'Mittel' : 'Schwer'}</small>
                </span>
              </li>
            ))}
          </ol>}
        {history.length > 20 && <p className="field-hint">Es werden die 20 neuesten von insgesamt {history.length} Ergebnissen angezeigt.</p>}
      </section>

      <section className="discover-section">
        <div className="section-title-row compact-title">
          <div>
            <div className="eyebrow">DEINE MÖGLICHKEITEN</div>
            <h2>Womit möchtest du starten?</h2>
          </div>
        </div>
        <div className="discover-grid">
          <button className="discover-card" onClick={() => onNavigate('wissen')}>
            <span className="discover-icon knowledge"><Icon name="book" size={22} /></span>
            <span className="discover-text"><strong>Wissen</strong><small>Neue Themen entdecken</small></span>
            <Icon name="chevron" size={17} />
          </button>
          <button className="discover-card" onClick={() => onNavigate('denken')}>
            <span className="discover-icon thinking"><Icon name="brain" size={22} /></span>
            <span className="discover-text"><strong>Denken</strong><small>Knobeln und kombinieren</small></span>
            <Icon name="chevron" size={17} />
          </button>
          <button className="discover-card" onClick={() => onNavigate('lernen')}>
            <span className="discover-icon learning"><Icon name="graduation" size={22} /></span>
            <span className="discover-text"><strong>Lernen</strong><small>Kompetenzen aufbauen</small></span>
            <Icon name="chevron" size={17} />
          </button>
        </div>
      </section>
    </div>
  );
}
