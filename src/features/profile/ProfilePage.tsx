import { AVATAR_OPTIONS, type UserProfile, type ThemePreference, type TextScale, type DifficultyPreference } from '../../types';
import { Icon } from '../../components/Icon';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { getAllTaskResults, getLatestResultPerTask, type StoredTaskResult } from '../../storage/learning';
import { useDialogAccessibility } from '../../utils/useDialogAccessibility';
import { useTaskLabels } from '../taskLabels';

interface ProfilePageProps {
  profile: UserProfile;
  onChange: (patch: Partial<UserProfile>) => void;
  storageAvailable: boolean;
  onResetAll: () => Promise<void>;
}

const themeOptions: Array<{ value: ThemePreference; label: string; icon: 'moon' | 'sun' | 'monitor'; detail: string }> = [
  { value: 'dark', label: 'Dunkel', icon: 'moon', detail: 'Dunkles Erscheinungsbild' },
  { value: 'light', label: 'Hell', icon: 'sun', detail: 'Helles Erscheinungsbild' },
  { value: 'system', label: 'System', icon: 'monitor', detail: 'Geräteeinstellung übernehmen' },
];

const difficultyOptions: Array<{ value: DifficultyPreference; label: string; detail: string }> = [
  { value: 'easy', label: 'Leicht', detail: 'Leichte Aufgaben werden zuerst angeboten.' },
  { value: 'medium', label: 'Mittel', detail: 'Mittlere Aufgaben werden zuerst angeboten.' },
  { value: 'hard', label: 'Schwer', detail: 'Schwere Aufgaben werden zuerst angeboten.' },
];

const textOptions: Array<{ value: TextScale; label: string }> = [
  { value: 'normal', label: 'Standard' },
  { value: 'large', label: 'Groß' },
  { value: 'largest', label: 'Sehr groß' },
];

const LEARNING_AREAS = [
  { id: 'knowledge.nature-environment', label: 'Natur & Umwelt', domain: 'Wissenswelt' },
  { id: 'knowledge.numbers-mathematics', label: 'Zahlen & Mathematik', domain: 'Wissenswelt' },
  { id: 'knowledge.history-world', label: 'Geschichte & Welt', domain: 'Wissenswelt' },
  { id: 'knowledge.science-space', label: 'Wissenschaft & Weltall', domain: 'Wissenswelt' },
  { id: 'knowledge.technology-digital', label: 'Technik & Digitales', domain: 'Wissenswelt' },
  { id: 'knowledge.sport-movement', label: 'Sport & Bewegung', domain: 'Wissenswelt' },
  { id: 'knowledge.language-communication', label: 'Sprache & Kommunikation', domain: 'Wissenswelt' },
  { id: 'thinking.logic-reasoning', label: 'Logik & Schlussfolgern', domain: 'Denkbereich' },
  { id: 'thinking.patterns-sequences', label: 'Muster & Reihen', domain: 'Denkbereich' },
  { id: 'thinking.spatial', label: 'Räumliches Denken', domain: 'Denkbereich' },
  { id: 'thinking.strategy-planning', label: 'Strategie & Planung', domain: 'Denkbereich' },
  { id: 'thinking.brain-teasers', label: 'Knobelaufgaben', domain: 'Denkbereich' },
] as const;

export function ProfilePage({ profile, onChange, storageAvailable, onResetAll }: ProfilePageProps) {
  const [allResults, setAllResults] = useState<StoredTaskResult[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetPhrase, setResetPhrase] = useState('');
  const historyDialogRef = useRef<HTMLElement | null>(null);
  const resetDialogRef = useRef<HTMLElement | null>(null);
  useDialogAccessibility(historyDialogRef, historyOpen, () => setHistoryOpen(false));
  useDialogAccessibility(resetDialogRef, resetOpen, () => { if (!resetting) setResetOpen(false); });
  const [resetError, setResetError] = useState('');
  const taskLabels = useTaskLabels(historyOpen);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    let active = true;
    getAllTaskResults()
      .then((items) => { if (active) setAllResults(items); })
      .catch(() => { if (active) setResetError('Lernstände konnten nicht geladen werden.'); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!historyOpen && !resetOpen) return;
    const y = window.scrollY;
    const body = document.body.style;
    const previous = { position: body.position, top: body.top, left: body.left, right: body.right, width: body.width, overflow: body.overflow };
    const htmlOverflow = document.documentElement.style.overflow;
    body.position = 'fixed'; body.top = `-${y}px`; body.left = '0'; body.right = '0'; body.width = '100%'; body.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      body.position = previous.position; body.top = previous.top; body.left = previous.left;
      body.right = previous.right; body.width = previous.width; body.overflow = previous.overflow;
      document.documentElement.style.overflow = htmlOverflow;
      window.scrollTo(0, y);
    };
  }, [historyOpen, resetOpen]);

  const currentResults = useMemo(() => getLatestResultPerTask(allResults), [allResults]);
  const areaStats = useMemo(() => LEARNING_AREAS.map((area) => {
    const items = currentResults.filter((item) =>
      item.categoryId === area.id ||
      (!item.categoryId && area.id === 'knowledge.nature-environment' && item.topicId?.startsWith('nature.')) ||
      (!item.categoryId && area.id.startsWith('thinking.') && item.topicId?.startsWith('thinking.'))
    );
    const correct = items.filter((item) => item.outcome !== 'incorrect').length;
    return { ...area, total: items.length, correct, percent: items.length ? Math.round(correct / items.length * 100) : null };
  }), [currentResults]);
  const overallTotal = currentResults.length;
  const overallCorrect = currentResults.filter((item) => item.outcome !== 'incorrect').length;
  const overallPercent = overallTotal ? Math.round(overallCorrect / overallTotal * 100) : null;

  async function confirmReset() {
    if (resetPhrase !== 'ZURÜCKSETZEN' || resetting) return;
    setResetting(true); setResetError('');
    try {
      await onResetAll();
      setAllResults([]);
      setHistoryOpen(false); setResetOpen(false); setResetPhrase('');
    } catch (error) {
      setResetError(error instanceof Error ? error.message : 'Zurücksetzen fehlgeschlagen.');
    } finally {
      setResetting(false);
    }
  }
  return (
    <>
      <div className="page-heading">
        <div className="eyebrow">NEXORIA / PROFIL</div>
        <h1>Dein Profil</h1>
        <p>Gestalte deinen persönlichen Lernraum. Deine Angaben werden nur auf diesem Gerät gespeichert.</p>
      </div>

      <section className="profile-intro panel">
        <div className="profile-avatar-large" aria-hidden="true">{profile.avatar}</div>
        <div>
          <span className="card-overline">DEIN PROFIL</span>
          <h2>{profile.name.trim() || 'Dein Name'}</h2>
          <p>Ein Profil für diese Installation.</p>
        </div>
      </section>

      <section className="settings-panel panel" aria-labelledby="personal-heading">
        <div className="panel-heading">
          <div className="settings-symbol"><Icon name="user" size={20} /></div>
          <div><h2 id="personal-heading">Persönliche Angaben</h2><p>Name und Avatar</p></div>
        </div>
        <label className="field-label" htmlFor="profile-name">Anzeigename</label>
        <input
          id="profile-name"
          className="text-input"
          type="text"
          autoComplete="nickname"
          maxLength={24}
          value={profile.name}
          onChange={(event) => onChange({ name: event.currentTarget.value })}
          placeholder="Wie möchtest du genannt werden?"
        />
        <div className="field-row-heading">
          <span className="field-label">Avatar auswählen</span>
          <span className="field-hint">Nur vorgegebene Motive</span>
        </div>
        <div className="avatar-picker" role="group" aria-label="Avatar auswählen">
          {AVATAR_OPTIONS.map((avatar) => (
            <button
              key={avatar}
              className={`avatar-option${profile.avatar === avatar ? ' selected' : ''}`}
              onClick={() => onChange({ avatar })}
              aria-label={`Avatar ${avatar} auswählen`}
              aria-pressed={profile.avatar === avatar}
            >
              {avatar}
            </button>
          ))}
        </div>
      </section>

      <section className="settings-panel panel" aria-labelledby="appearance-heading">
        <div className="panel-heading">
          <div className="settings-symbol"><Icon name="sun" size={20} /></div>
          <div><h2 id="appearance-heading">Darstellung</h2><p>So sieht Nexoria auf deinem Gerät aus</p></div>
        </div>
        <div className="theme-options" role="group" aria-label="Erscheinungsbild auswählen">
          {themeOptions.map((option) => (
            <button
              key={option.value}
              className={`theme-option${profile.theme === option.value ? ' selected' : ''}`}
              onClick={() => onChange({ theme: option.value })}
              aria-pressed={profile.theme === option.value}
            >
              <Icon name={option.icon} size={19} />
              <strong>{option.label}</strong>
              <small>{option.detail}</small>
            </button>
          ))}
        </div>
        <div className="setting-divider" />
        <div className="field-row-heading">
          <span className="field-label">Textgröße</span>
          <span className="field-hint">Kann jederzeit geändert werden</span>
        </div>
        <div className="text-scale-options" role="group" aria-label="Textgröße auswählen">
          {textOptions.map((option) => (
            <button
              key={option.value}
              className={`scale-option${profile.textScale === option.value ? ' selected' : ''}`}
              onClick={() => onChange({ textScale: option.value })}
              aria-pressed={profile.textScale === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>

      <section className="settings-panel panel" aria-labelledby="difficulty-heading">
        <div className="panel-heading">
          <div className="settings-symbol"><Icon name="settings" size={20} /></div>
          <div><h2 id="difficulty-heading">Schwierigkeitspräferenz</h2><p>Priorisierung der Aufgaben in den Wissenswelten</p></div>
        </div>
        <div className="difficulty-preference-options" role="group" aria-label="Schwierigkeitspräferenz auswählen">
          {difficultyOptions.map((option) => (
            <button
              key={option.value}
              className={`difficulty-preference-option${profile.difficultyPreference === option.value ? ' selected' : ''}`}
              onClick={() => onChange({ difficultyPreference: option.value })}
              aria-pressed={profile.difficultyPreference === option.value}
            >
              <span className="difficulty-preference-radio" aria-hidden="true" />
              <span><strong>{option.label}</strong><small>{option.detail}</small></span>
            </button>
          ))}
        </div>
        <p className="field-hint difficulty-note">Die gewählte Stufe priorisiert passende Aufgaben in den Wissenswelten. Andere Schwierigkeitsstufen bleiben verfügbar. Die Denkwerkstatt folgt weiterhin einer festen Progression von Leicht über Mittel zu Schwer.</p>
      </section>

      <section className="settings-panel panel" aria-labelledby="learning-status-heading">
        <div className="panel-heading">
          <div className="settings-symbol"><Icon name="chart" size={20} /></div>
          <div><h2 id="learning-status-heading">Mein Lernstand</h2><p>Alle sieben Wissenswelten und fünf Denkbereiche</p></div>
        </div>
        <div className="profile-overall-progress">
          <div className="profile-overall-value">
            <strong>{overallPercent === null ? '–' : `${overallPercent} %`}</strong>
            <span>{overallTotal ? `${overallCorrect} von ${overallTotal} Aufgaben aktuell richtig` : 'Noch keine Lernaktivitäten'}</span>
          </div>
          <div className="profile-progress-track"><span style={{ width: `${overallPercent ?? 0}%` }} /></div>
        </div>
        <div className="profile-area-list">
          {areaStats.map((area) => (
            <div className="profile-area-row" key={area.id}>
              <div className="profile-area-topline">
                <span><small>{area.domain}</small><strong>{area.label}</strong></span>
                <span className="profile-area-result">{area.percent === null ? 'Noch nicht begonnen' : `${area.percent} % · ${area.correct}/${area.total}`}</span>
              </div>
              <div className="profile-progress-track"><span style={{ width: `${area.percent ?? 0}%` }} /></div>
            </div>
          ))}
        </div>
        <p className="field-hint">Gezählt wird jede Aufgabe einmal anhand ihres zuletzt gespeicherten Ergebnisses. Wiederholungen bleiben in der Historie erhalten.</p>
      </section>

      <section className="settings-panel panel" aria-labelledby="history-heading">
        <div className="panel-heading">
          <div className="settings-symbol"><Icon name="history" size={20} /></div>
          <div><h2 id="history-heading">Lernhistorie</h2><p>{allResults.length} gespeicherte Lernereignisse und Wiederholungen</p></div>
        </div>
        <button className="secondary-action" onClick={() => setHistoryOpen(true)}>Lernhistorie anzeigen <Icon name="chevron" size={16} /></button>
      </section>

      <section className="settings-panel panel profile-danger-zone" aria-labelledby="reset-heading">
        <div className="panel-heading">
          <div className="settings-symbol danger-symbol"><Icon name="alert-triangle" size={20} /></div>
          <div><h2 id="reset-heading">Profil vollständig zurücksetzen</h2><p>Alle persönlichen Daten und Lernfortschritte löschen</p></div>
        </div>
        <p>Du beginnst anschließend mit einem leeren Standardprofil von vorn.</p>
        <button className="danger-outline-action" onClick={() => { setResetPhrase(''); setResetError(''); setResetOpen(true); }}>Alles zurücksetzen</button>
      </section>

      {historyOpen && createPortal(
        <div className="profile-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setHistoryOpen(false); }}>
          <section ref={historyDialogRef} className="profile-modal panel" role="dialog" aria-modal="true" aria-labelledby="profile-history-title" tabIndex={-1}>
            <div className="profile-modal-heading">
              <div><div className="eyebrow">ALLE BEREICHE</div><h2 id="profile-history-title">Lernhistorie</h2><p>{allResults.length} gespeicherte Ereignisse</p></div>
              <button className="icon-button" onClick={() => setHistoryOpen(false)} aria-label="Lernhistorie schließen">×</button>
            </div>
            <ol className="learning-history-list">
              {allResults.map((item) => {
                const area = LEARNING_AREAS.find((entry) => entry.id === item.categoryId);
                return <li key={item.id}>
                  <span className={`history-result-dot ${item.outcome === 'incorrect' ? 'is-incorrect' : item.outcome === 'correct_supported' ? 'is-supported' : 'is-correct'}`} />
                  <span className="history-entry-copy">
                    <strong>{item.outcome === 'incorrect' ? 'Nicht richtig' : item.outcome === 'correct_supported' ? 'Richtig mit Hinweis' : 'Selbstständig richtig'}{item.retryOfResultId ? ' · Wiederholung' : ''}</strong>
                    {taskLabels.get(item.taskId) && <span className="history-task-label">{taskLabels.get(item.taskId)}</span>}
                    <small>{area?.label ?? item.competenceId} · {new Date(item.completedAt).toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' })} · {item.difficulty === 'easy' ? 'Leicht' : item.difficulty === 'medium' ? 'Mittel' : 'Schwer'}</small>
                  </span>
                </li>;
              })}
              {allResults.length === 0 && <li>Noch keine gespeicherten Lernereignisse.</li>}
            </ol>
          </section>
        </div>,
        document.body
      )}

      {resetOpen && createPortal(
        <div className="profile-modal-backdrop reset-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !resetting) setResetOpen(false); }}>
          <section ref={resetDialogRef} className="profile-modal reset-modal panel" role="alertdialog" aria-modal="true" aria-labelledby="reset-dialog-title" aria-describedby="reset-dialog-description" tabIndex={-1}>
            <div className="profile-modal-heading">
              <div><div className="eyebrow">NICHT RÜCKGÄNGIG ZU MACHEN</div><h2 id="reset-dialog-title">Wirklich alles zurücksetzen?</h2></div>
              <button className="icon-button" onClick={() => setResetOpen(false)} aria-label="Dialog schließen" disabled={resetting}>×</button>
            </div>
            <p id="reset-dialog-description">Dabei werden dauerhaft gelöscht:</p>
            <ul>
              <li>Profilname, Avatar und sämtliche Einstellungen</li>
              <li>Lernstände aus allen Wissenswelten und Denkbereichen</li>
              <li>Alle Lernereignisse, Fehlversuche und Wiederholungen</li>
              <li>Adaptive Leistungs- und Schwierigkeitsdaten</li>
            </ul>
            <p>Die App und ihre Aufgabeninhalte bleiben erhalten. Danach beginnst du mit einem leeren Standardprofil von vorn.</p>
            <label className="field-label" htmlFor="reset-confirmation">Zur Bestätigung bitte <strong>ZURÜCKSETZEN</strong> eingeben.</label>
            <input id="reset-confirmation" className="text-input" value={resetPhrase} onChange={(event) => setResetPhrase(event.currentTarget.value)} autoComplete="off" autoCapitalize="characters" autoCorrect="off" spellCheck={false} />
            {resetError && <p className="reset-error" role="alert">{resetError}</p>}
            <div className="reset-actions">
              <button className="secondary-action" onClick={() => setResetOpen(false)} disabled={resetting}>Abbrechen</button>
              <button className="danger-solid-action" onClick={() => void confirmReset()} disabled={resetPhrase !== 'ZURÜCKSETZEN' || resetting}>{resetting ? 'Wird zurückgesetzt …' : 'Unwiderruflich löschen'}</button>
            </div>
          </section>
        </div>,
        document.body
      )}

      <section className="local-data-note" aria-live="polite">
        <span className={`local-status-dot${storageAvailable ? '' : ' unavailable'}`} />
        <div>
          <strong>{storageAvailable ? 'Lokal gespeichert' : 'Lokale Speicherung nicht verfügbar'}</strong>
          <p>{storageAvailable ? 'Profilname, Avatar und Einstellungen bleiben in diesem Browser auf diesem Gerät.' : 'Dein Browser blockiert die Speicherung. Änderungen können nach dem Schließen verloren gehen.'}</p>
        </div>
        <Icon name="shield" size={20} />
      </section>
    </>
  );
}
