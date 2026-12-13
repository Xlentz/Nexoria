import { AVATAR_OPTIONS, type UserProfile, type ThemePreference, type TextScale, type DifficultyPreference } from '../../types';
import { Icon } from '../../components/Icon';
import { InstallAppPanel, ShareAppPanel } from '../../components/ShareApp';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { getAllTaskResults, getLatestResultPerTask, type StoredTaskResult } from '../../storage/learning';
import { useDialogAccessibility } from '../../utils/useDialogAccessibility';
import { useTaskLabels } from '../taskLabels';
import { getUnitProgress, loadLearningUnits, type LearningUnitSummary } from '../academy/learningContent';
import { APP_VERSION, checkForUpdate, getRunningBuild, useAppUpdate } from '../../services/appUpdate';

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

const difficultyOptions: Array<{ value: DifficultyPreference; label: string }> = [
  { value: 'easy', label: 'Leicht' },
  { value: 'medium', label: 'Mittel' },
  { value: 'hard', label: 'Schwer' },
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
  const [units, setUnits] = useState<LearningUnitSummary[]>([]);
  const update = useAppUpdate();
  const runningBuild = getRunningBuild();

  useEffect(() => {
    let active = true;
    loadLearningUnits().then((items) => { if (active) setUnits(items); }).catch(() => undefined);
    return () => { active = false; };
  }, []);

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
  const groups = useMemo(() => {
    const summarize = (rows: Array<{ total: number; correct: number }>) => {
      const total = rows.reduce((sum, row) => sum + row.total, 0);
      const correct = rows.reduce((sum, row) => sum + row.correct, 0);
      return { total, correct, percent: total ? Math.round(correct / total * 100) : null };
    };
    const knowledge = areaStats.filter((area) => area.domain === 'Wissenswelt');
    const thinking = areaStats.filter((area) => area.domain === 'Denkbereich');
    const learning = units.map((unit) => {
      const solved = Math.min(getUnitProgress(unit.id).solved.length, unit.taskCount);
      return { id: unit.id, label: `${unit.subject} · Klasse ${unit.grade} · ${unit.title}`, solved, total: unit.taskCount, percent: unit.taskCount ? Math.round(solved / unit.taskCount * 100) : 0 };
    });
    return { knowledge, thinking, learning, knowledgeSum: summarize(knowledge), thinkingSum: summarize(thinking),
      learningSolved: learning.reduce((sum, row) => sum + row.solved, 0), learningTotal: learning.reduce((sum, row) => sum + row.total, 0) };
  }, [areaStats, units]);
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
  const areaRow = (key: string, label: string, result: string, percent: number | null) => (
    <div className="profile-area-row" key={key}>
      <div className="profile-area-topline">
        <strong>{label}</strong>
        <span className="profile-area-result">{result}</span>
      </div>
      <div className="profile-progress-track"><span style={{ width: `${percent ?? 0}%` }} /></div>
    </div>
  );
  const sumText = (sum: { total: number; correct: number; percent: number | null }) => sum.percent === null ? 'Noch nicht begonnen' : `${sum.percent} % · ${sum.correct}/${sum.total} richtig`;
  const updateText = update.status === 'checking' ? 'Suche nach Updates …'
    : update.status === 'updating' ? `Version ${update.remote?.version ?? ''} wird geladen …`
    : update.status === 'current' ? 'Nexoria ist auf dem neuesten Stand.'
    : update.status === 'available' ? `Neue Version ${update.remote?.version ?? ''} gefunden.`
    : update.message || 'Nexoria sucht beim Öffnen automatisch nach Updates. Du kannst auch selbst nachsehen.';
  return (
    <>
      <div className="page-heading">
        <div className="eyebrow">NEXORIA / PROFIL</div>
        <h1>Dein Profil</h1>
        <p>Dein Name, dein Lernstand und deine Einstellungen. Alles bleibt auf diesem Gerät.</p>
      </div>

      <section className="settings-panel panel profile-about" aria-labelledby="personal-heading">
        <div className="profile-about-top">
          <div className="profile-avatar-large" aria-hidden="true">{profile.avatar}</div>
          <div className="profile-about-name">
            <h2 id="personal-heading">Über dich</h2>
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
          </div>
        </div>
        <span className="field-label">Avatar</span>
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

      <section className="settings-panel panel" aria-labelledby="learning-status-heading">
        <div className="panel-heading">
          <div className="settings-symbol"><Icon name="chart" size={20} /></div>
          <div><h2 id="learning-status-heading">Mein Lernstand</h2><p>Wissen, Denken und Lernen auf einen Blick</p></div>
        </div>
        <div className="profile-overall-progress">
          <div className="profile-overall-value">
            <strong>{overallPercent === null ? '–' : `${overallPercent} %`}</strong>
            <span>{overallTotal ? `${overallCorrect} von ${overallTotal} Aufgaben in Wissen und Denken richtig` : 'Noch keine Aufgaben in Wissen und Denken'}</span>
          </div>
          <div className="profile-progress-track"><span style={{ width: `${overallPercent ?? 0}%` }} /></div>
        </div>
        <details className="profile-group">
          <summary><span><Icon name="book" size={18} /> Wissen</span><span className="profile-group-result">{sumText(groups.knowledgeSum)}</span></summary>
          <div className="profile-area-list">
            {groups.knowledge.map((area) => areaRow(area.id, area.label, area.percent === null ? 'Noch nicht begonnen' : `${area.percent} % · ${area.correct}/${area.total}`, area.percent))}
          </div>
        </details>
        <details className="profile-group">
          <summary><span><Icon name="brain" size={18} /> Denken</span><span className="profile-group-result">{sumText(groups.thinkingSum)}</span></summary>
          <div className="profile-area-list">
            {groups.thinking.map((area) => areaRow(area.id, area.label, area.percent === null ? 'Noch nicht begonnen' : `${area.percent} % · ${area.correct}/${area.total}`, area.percent))}
          </div>
        </details>
        <details className="profile-group">
          <summary><span><Icon name="graduation" size={18} /> Lernen</span><span className="profile-group-result">{groups.learningTotal ? `${groups.learningSolved} von ${groups.learningTotal} Übungen gelöst` : 'Wird geladen …'}</span></summary>
          <div className="profile-area-list">
            {groups.learning.map((unit) => areaRow(unit.id, unit.label, unit.solved ? `${unit.solved}/${unit.total} gelöst` : 'Noch nicht begonnen', unit.percent))}
          </div>
        </details>
        <p className="field-hint">In Wissen und Denken zählt jede Aufgabe mit ihrem letzten Ergebnis. In „Lernen“ zählt jede Übung, sobald du sie einmal richtig gelöst hast.</p>
        <div className="profile-history-row">
          <span><strong>Lernhistorie</strong><small>{allResults.length} gespeicherte Bearbeitungen in Wissen und Denken</small></span>
          <button className="secondary-action" onClick={() => setHistoryOpen(true)}>Anzeigen <Icon name="chevron" size={16} /></button>
        </div>
      </section>

      <section className="settings-panel panel" aria-labelledby="settings-heading">
        <div className="panel-heading">
          <div className="settings-symbol"><Icon name="settings" size={20} /></div>
          <div><h2 id="settings-heading">Einstellungen</h2><p>Darstellung und Aufgaben</p></div>
        </div>
        <span className="field-label" id="appearance-heading">Erscheinungsbild</span>
        <div className="segmented-options" role="group" aria-labelledby="appearance-heading">
          {themeOptions.map((option) => (
            <button
              key={option.value}
              className={`segmented-option${profile.theme === option.value ? ' selected' : ''}`}
              onClick={() => onChange({ theme: option.value })}
              aria-pressed={profile.theme === option.value}
              title={option.detail}
            >
              <Icon name={option.icon} size={17} />
              {option.label}
            </button>
          ))}
        </div>
        <span className="field-label" id="text-scale-heading">Textgröße</span>
        <div className="segmented-options" role="group" aria-labelledby="text-scale-heading">
          {textOptions.map((option) => (
            <button
              key={option.value}
              className={`segmented-option${profile.textScale === option.value ? ' selected' : ''}`}
              onClick={() => onChange({ textScale: option.value })}
              aria-pressed={profile.textScale === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
        <span className="field-label" id="difficulty-heading">Schwierigkeit in den Wissenswelten</span>
        <div className="segmented-options" role="group" aria-labelledby="difficulty-heading">
          {difficultyOptions.map((option) => (
            <button
              key={option.value}
              className={`segmented-option${profile.difficultyPreference === option.value ? ' selected' : ''}`}
              onClick={() => onChange({ difficultyPreference: option.value })}
              aria-pressed={profile.difficultyPreference === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p className="field-hint">Aufgaben dieser Stufe kommen zuerst, die anderen bleiben verfügbar. Die Denkwerkstatt geht immer von Leicht über Mittel zu Schwer.</p>
      </section>

      <ShareAppPanel />
      <InstallAppPanel />

      <section className="settings-panel panel" aria-labelledby="app-heading">
        <div className="panel-heading">
          <div className="settings-symbol"><Icon name="sparkles" size={20} /></div>
          <div><h2 id="app-heading">App und Updates</h2><p>Version {APP_VERSION}{runningBuild ? ` · Build ${runningBuild.replace(/^index-/, '')}` : ''}</p></div>
        </div>
        <p className={`update-status is-${update.status}`} role="status" aria-live="polite">{updateText}</p>
        {update.checkedAt && <p className="field-hint">Zuletzt gesucht: {new Date(update.checkedAt).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr</p>}
        <button className="secondary-action profile-update-button" type="button" onClick={() => void checkForUpdate(true)} disabled={update.status === 'checking' || update.status === 'updating'}>
          {update.status === 'checking' ? 'Suche läuft …' : update.status === 'updating' ? 'Update wird geladen …' : 'Nach Updates suchen'}
        </button>
        <div className="local-data-note">
          <span className={`local-status-dot${storageAvailable ? '' : ' unavailable'}`} />
          <div>
            <strong>{storageAvailable ? 'Lokal gespeichert' : 'Lokale Speicherung nicht verfügbar'}</strong>
            <p>{storageAvailable ? 'Name, Avatar, Einstellungen und Lernstand bleiben in diesem Browser auf diesem Gerät.' : 'Dein Browser blockiert die Speicherung. Änderungen können nach dem Schließen verloren gehen.'}</p>
          </div>
          <Icon name="shield" size={20} />
        </div>
      </section>

      <section className="settings-panel panel profile-danger-zone" aria-labelledby="reset-heading">
        <div className="panel-heading">
          <div className="settings-symbol danger-symbol"><Icon name="alert-triangle" size={20} /></div>
          <div><h2 id="reset-heading">Alles zurücksetzen</h2><p>Name, Einstellungen und den gesamten Lernstand löschen</p></div>
        </div>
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
              <li>Lernstände aus allen Wissenswelten, Denkbereichen und Lerneinheiten</li>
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

    </>
  );
}
