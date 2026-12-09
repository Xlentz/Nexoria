import { useEffect, useRef, useState } from 'react';
import type { PageId, UserProfile } from '../../types';
import { getAllTaskResults, getLatestResultPerTask, type StoredTaskResult } from '../../storage/learning';
import { Icon } from '../../components/Icon';
import { getOpenKnowledgeFailureCount } from '../../engine/taskSelection';
import { useDialogAccessibility } from '../../utils/useDialogAccessibility';
import { loadPublishedKnowledgeTaskIds } from '../knowledge/knowledgeContent';
import { useTaskLabels } from '../taskLabels';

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
  const [currentResults, setCurrentResults] = useState<StoredTaskResult[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const historyDialogRef = useRef<HTMLElement | null>(null);
  useDialogAccessibility(historyDialogRef, historyOpen, () => setHistoryOpen(false));
  const taskLabels = useTaskLabels(historyOpen);

  useEffect(() => {
    if (!historyOpen) return;
    const scrollY = window.scrollY;
    const previousBody = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
    };
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.position = previousBody.position;
      document.body.style.top = previousBody.top;
      document.body.style.left = previousBody.left;
      document.body.style.right = previousBody.right;
      document.body.style.width = previousBody.width;
      document.body.style.overflow = previousBody.overflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.scrollTo(0, scrollY);
    };
  }, [historyOpen]);

  useEffect(() => {
    let cancelled = false;
    getAllTaskResults()
      .then(async (items) => {
        if (cancelled) return;
        const current = getLatestResultPerTask(items);
        setHistory(items);
        setCurrentResults(current);
        // Only load content when there is something to count. Failures of tasks
        // that are no longer published cannot be repeated and are not counted.
        // If content cannot be loaded (offline), the unfiltered count is shown.
        if (getOpenKnowledgeFailureCount(items, getLatestResultPerTask) === 0) { setOpenIncorrectCount(0); return; }
        const publishedIds = await loadPublishedKnowledgeTaskIds();
        if (!cancelled) setOpenIncorrectCount(getOpenKnowledgeFailureCount(items, getLatestResultPerTask, publishedIds));
      })
      .catch(() => { if (!cancelled) setHistoryError('Die lokale Lernhistorie konnte gerade nicht geladen werden.'); })
      .finally(() => { if (!cancelled) setHistoryLoaded(true); });
    return () => { cancelled = true; };
  }, []);

  const correctCount = currentResults.filter((item) => item.outcome !== 'incorrect').length;
  const incorrectCount = currentResults.filter((item) => item.outcome === 'incorrect').length;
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
          <h2>Dein Lernraum ist bereit.</h2>
        </div>
        <span className="setup-pill">WISSEN · DENKEN · LERNEN</span>
      </div>

      <div className="home-grid">
        <section className="home-card continue-card">
          <div className="home-card-icon"><Icon name="sparkles" size={23} /></div>
          <div className="home-card-content">
            <span className="card-overline">WEITERLERNEN</span>
            <h3>Dein nächster Schritt</h3>
            <p>Starte in einer Wissenswelt oder trainiere deine Denkfähigkeiten. Deine Lernaktivitäten werden lokal gespeichert.</p>
            <button className="text-action" onClick={() => onNavigate('wissen')}>Wissenswelten öffnen <Icon name="chevron" size={16} /></button>
          </div>
        </section>

        <section className="home-card progress-card">
          <div className="home-card-icon muted-icon"><Icon name="target" size={23} /></div>
          <div className="home-card-content">
            <span className="card-overline">FORTSCHRITT · ALLE LERNBEREICHE</span>
            <h3>Dein Lernstand</h3>
            {!historyLoaded ? <p>Lernhistorie wird geladen …</p> :
              historyError ? <p role="status">{historyError}</p> :
              currentResults.length === 0 ? <><p>Deine abgeschlossenen Aufgaben aus allen Wissenswelten und Denkbereichen erscheinen hier.</p><span className="empty-state-label">Noch keine gespeicherten Ergebnisse</span></> :
              <><div className="history-stats">
                <div><strong>{currentResults.length}</strong><small>Bearbeitet</small></div>
                <div><strong>{correctCount}</strong><small>Richtig gelöst</small></div>
                <div><strong>{incorrectCount}</strong><small>Noch offen</small></div>
              </div><p className="progress-summary">{Math.round(correctCount / currentResults.length * 100)} % richtig bei {currentResults.length} bearbeiteten Aufgaben</p></>}
            <button className="text-action" onClick={() => onNavigate('wissen')}>Wissenswelten öffnen <Icon name="chevron" size={16} /></button>
            {historyLoaded && openIncorrectCount > 0 && <button className="primary-action repeat-wrong-action" onClick={onRepeatWrong}>Wissensaufgaben wiederholen · {openIncorrectCount}</button>}
          </div>
        </section>
      </div>

      <section className="learning-history-launch panel">
        <div className="panel-heading">
          <div className="settings-symbol"><Icon name="book" size={20} /></div>
          <div><h2>Lernhistorie</h2><p>Alle bisherigen Aufgaben und Wiederholungen</p></div>
        </div>
        <button className="secondary-action" onClick={() => setHistoryOpen(true)}>Lernhistorie anzeigen <Icon name="chevron" size={16} /></button>
      </section>

      {historyOpen && (
        <div className="history-dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setHistoryOpen(false); }}>
          <section ref={historyDialogRef} className="history-dialog panel" role="dialog" aria-modal="true" aria-labelledby="history-dialog-title" tabIndex={-1}>
            <div className="history-dialog-heading">
              <div><div className="eyebrow">ALLE LERNBEREICHE</div><h2 id="history-dialog-title">Lernhistorie</h2><p>{history.length} gespeicherte Bearbeitungen</p></div>
              <button className="icon-button" onClick={() => setHistoryOpen(false)} aria-label="Lernhistorie schließen">×</button>
            </div>
            {!historyLoaded ? <p className="field-hint">Einträge werden geladen …</p> :
              historyError ? <p className="field-hint" role="status">{historyError}</p> :
              history.length === 0 ? <p className="field-hint">Noch keine gespeicherten Aufgaben.</p> :
              <ol className="learning-history-list">
                {history.map((item) => (
                  <li key={item.id}>
                    <span className={`history-result-dot ${item.outcome === 'incorrect' ? 'is-incorrect' : item.outcome === 'correct_supported' ? 'is-supported' : 'is-correct'}`} aria-hidden="true" />
                    <span className="history-entry-copy">
                      <strong>{item.outcome === 'incorrect' ? 'Nicht richtig' : item.outcome === 'correct_supported' ? 'Richtig mit Hinweis' : 'Selbstständig richtig'}{item.retryOfResultId ? ' · Wiederholung' : ''}</strong>
                      {taskLabels.get(item.taskId) && <span className="history-task-label">{taskLabels.get(item.taskId)}</span>}
                      <small>{new Date(item.completedAt).toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' })} · {item.difficulty === 'easy' ? 'Leicht' : item.difficulty === 'medium' ? 'Mittel' : 'Schwer'}</small>
                    </span>
                  </li>
                ))}
              </ol>}
          </section>
        </div>
      )}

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
            <span className="discover-text"><strong>Lernen</strong><small>Schulische Lernthemen</small></span>
            <Icon name="chevron" size={17} />
          </button>
        </div>
      </section>
    </div>
  );
}
