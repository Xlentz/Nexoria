import { useEffect, useState } from 'react';
import type { PageId, UserProfile } from '../../types';
import { getAllTaskResults, getLatestResultPerTask, type StoredTaskResult } from '../../storage/learning';
import { Icon, type IconName } from '../../components/Icon';
import { InstallAppHint, ShareAppButton } from '../../components/ShareApp';
import { getOpenKnowledgeFailureCount } from '../../engine/taskSelection';
import { KNOWLEDGE_WORLDS, loadPublishedKnowledgeTaskIds, loadWorldSummaries } from '../knowledge/knowledgeContent';
import { THINKING_CATEGORIES } from '../logic/thinkingContent';
import { getUnitProgress, loadLearningUnits, type LearningUnitSummary } from '../academy/learningContent';

interface StartPageProps {
  profile: UserProfile;
  onNavigate: (page: PageId) => void;
  onRepeatWrong: () => void;
  onOpen: (page: PageId, params: Record<string, string>) => void;
}

type AreaCard = {
  page: Extract<PageId, 'wissen' | 'denken' | 'lernen'>;
  icon: IconName;
  tone: 'knowledge' | 'thinking' | 'learning';
  title: string;
  text: string;
  facts: string;
  progress: string;
};

function relativeDay(iso: string) {
  const then = new Date(iso);
  const today = new Date();
  const days = Math.round((new Date(today.toDateString()).getTime() - new Date(then.toDateString()).getTime()) / 86_400_000);
  if (days <= 0) return 'heute';
  if (days === 1) return 'gestern';
  if (days < 7) return `vor ${days} Tagen`;
  return then.toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
}

export function StartPage({ profile, onNavigate, onRepeatWrong, onOpen }: StartPageProps) {
  const [loaded, setLoaded] = useState(false);
  const [history, setHistory] = useState<StoredTaskResult[]>([]);
  const [openIncorrectCount, setOpenIncorrectCount] = useState(0);
  const [knowledgeCount, setKnowledgeCount] = useState<number | null>(null);
  const [units, setUnits] = useState<LearningUnitSummary[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    getAllTaskResults()
      .then(async (items) => {
        if (cancelled) return;
        setHistory(items);
        // Only load content when there is something to count. Failures of tasks
        // that are no longer published cannot be repeated and are not counted.
        // If content cannot be loaded (offline), the unfiltered count is shown.
        if (getOpenKnowledgeFailureCount(items, getLatestResultPerTask) === 0) { setOpenIncorrectCount(0); return; }
        const publishedIds = await loadPublishedKnowledgeTaskIds();
        if (!cancelled) setOpenIncorrectCount(getOpenKnowledgeFailureCount(items, getLatestResultPerTask, publishedIds));
      })
      .catch(() => { /* Ohne Lernhistorie zeigt die Startseite einfach keinen Fortschritt. */ })
      .finally(() => { if (!cancelled) setLoaded(true); });
    loadWorldSummaries()
      .then((summaries) => { if (!cancelled) setKnowledgeCount(Object.values(summaries).reduce((sum, item) => sum + item.count, 0) || null); })
      .catch(() => undefined);
    loadLearningUnits()
      .then((items) => { if (!cancelled) setUnits(items); })
      .catch(() => undefined);
    return () => { cancelled = true; };
  }, []);

  const current = getLatestResultPerTask(history);
  const knowledgeDone = current.filter((item) => item.categoryId?.startsWith('knowledge.')).length;
  const thinkingDone = current.filter((item) => item.categoryId?.startsWith('thinking.')).length;
  const correct = current.filter((item) => item.outcome !== 'incorrect').length;
  const learningSolved = units?.reduce((sum, unit) => sum + getUnitProgress(unit.id).solved.length, 0) ?? 0;
  const subjects = units ? [...new Set(units.map((unit) => unit.subject))] : [];
  const grades = units ? [...new Set(units.map((unit) => unit.grade))].sort((a, b) => a - b) : [];

  const latest = history.reduce<StoredTaskResult | null>((best, item) => (!best || item.completedAt > best.completedAt ? item : best), null);
  const latestWorld = latest ? KNOWLEDGE_WORLDS.find((world) => world.categoryId === latest.categoryId) : undefined;
  const latestThinking = latest ? THINKING_CATEGORIES.find((category) => category.id === latest.categoryId) : undefined;

  const areas: AreaCard[] = [
    {
      page: 'wissen', icon: 'book', tone: 'knowledge', title: 'Wissen entdecken',
      text: 'Spannende Fragen aus Natur, Geschichte, Technik, Sport und mehr. Mit Hinweisen und Erklärungen.',
      facts: `${KNOWLEDGE_WORLDS.length} Wissenswelten${knowledgeCount ? ` · ${knowledgeCount} Aufgaben` : ''}`,
      progress: knowledgeDone ? `${knowledgeDone} Aufgaben bearbeitet` : 'Noch nicht begonnen',
    },
    {
      page: 'denken', icon: 'brain', tone: 'thinking', title: 'Denken trainieren',
      text: 'Rätsel zu Logik, Mustern, Raum und Strategie. Die Aufgaben werden Schritt für Schritt schwerer.',
      facts: `${THINKING_CATEGORIES.length} Denkbereiche`,
      progress: thinkingDone ? `${thinkingDone} Rätsel bearbeitet` : 'Noch nicht begonnen',
    },
    {
      page: 'lernen', icon: 'graduation', tone: 'learning', title: 'Für die Schule lernen',
      text: 'Schulthemen nach dem Rahmenlehrplan: erst verständlich erklärt, dann geübt.',
      facts: units ? `${subjects.join(', ')} · Klasse ${grades.join(', ')} · ${units.length} ${units.length === 1 ? 'Lerneinheit' : 'Lerneinheiten'}` : 'Schulische Lerneinheiten',
      progress: learningSolved ? `${learningSolved} Übungen gelöst` : 'Noch nicht begonnen',
    },
  ];

  const firstName = profile.name.trim();
  return (
    <div className="start-page">
      <section className="start-hero" aria-labelledby="start-title">
        <div className="eyebrow">WILLKOMMEN</div>
        <h1 id="start-title">{firstName ? `Hallo, ${firstName}!` : 'Willkommen bei Nexoria!'}</h1>
        <p>Entdecke Wissen, trainiere dein Denken und lerne für die Schule. Wähle einfach aus, womit du anfangen möchtest.</p>
      </section>

      {loaded && (openIncorrectCount > 0 || latest) && (
        <section className="start-continue panel" aria-labelledby="continue-title">
          <div className="start-continue-icon"><Icon name="target" size={22} /></div>
          <div className="start-continue-copy">
            <span className="card-overline">WEITERMACHEN</span>
            {openIncorrectCount > 0 ? <>
              <h2 id="continue-title">{openIncorrectCount === 1 ? 'Eine Aufgabe wartet auf dich' : `${openIncorrectCount} Aufgaben warten auf dich`}</h2>
              <p>Diese Wissensaufgaben hast du noch nicht richtig gelöst. Probier es noch einmal.</p>
            </> : <>
              <h2 id="continue-title">Zuletzt: {latestWorld?.label ?? latestThinking?.label ?? 'Nexoria'}</h2>
              <p>Deine letzte Aufgabe hast du {relativeDay(latest!.completedAt)} gelöst.</p>
            </>}
          </div>
          {openIncorrectCount > 0
            ? <button className="primary-action" type="button" onClick={onRepeatWrong}>Jetzt wiederholen</button>
            : <button className="primary-action" type="button" onClick={() => latestWorld ? onOpen('wissen', { world: latestWorld.key }) : (latestThinking ? onOpen('denken', { bereich: latestThinking.id }) : onNavigate('wissen'))}>Weitermachen</button>}
        </section>
      )}

      <section className="start-areas" aria-labelledby="areas-title">
        <h2 id="areas-title" className="start-section-title">Was möchtest du tun?</h2>
        <div className="start-area-grid">
          {areas.map((area) => (
            <button key={area.page} type="button" className={`start-area-card is-${area.tone}`} onClick={() => onNavigate(area.page)}>
              <span className={`start-area-icon ${area.tone}`}><Icon name={area.icon} size={26} /></span>
              <span className="start-area-copy">
                <strong>{area.title}</strong>
                <span className="start-area-text">{area.text}</span>
                <span className="start-area-facts">{area.facts}</span>
                <span className="start-area-progress">{area.progress}</span>
              </span>
              <Icon name="chevron" size={20} className="start-area-arrow" />
            </button>
          ))}
        </div>
      </section>

      <section className="start-progress panel" aria-labelledby="progress-title">
        <div className="start-progress-heading">
          <h2 id="progress-title">Dein Lernstand</h2>
          <button className="text-action" type="button" onClick={() => onNavigate('profil')}>Details im Profil <Icon name="chevron" size={16} /></button>
        </div>
        {!loaded ? <p className="field-hint">Wird geladen …</p> : current.length + learningSolved === 0
          ? <p className="field-hint">Sobald du die ersten Aufgaben gelöst hast, siehst du hier deinen Fortschritt.</p>
          : <div className="history-stats">
              <div><strong>{current.length}</strong><small>Aufgaben bearbeitet</small></div>
              <div><strong>{correct}</strong><small>davon richtig</small></div>
              <div><strong>{learningSolved}</strong><small>Übungen in „Lernen“</small></div>
            </div>}
      </section>

      <ul className="start-promises" aria-label="Gut zu wissen">
        <li><Icon name="user" size={17} /> Ohne Anmeldung</li>
        <li><Icon name="layers" size={17} /> Funktioniert auch offline</li>
        <li><Icon name="shield" size={17} /> Deine Daten bleiben auf diesem Gerät</li>
      </ul>
      <ShareAppButton />
      <InstallAppHint />
    </div>
  );
}
