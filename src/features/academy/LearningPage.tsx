import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { PageHeading, useMoveFocus } from '../shared';
import type { ContentTask, MatchingPayload, Option, OrderingPayload, ShortAnswerPayload, SingleChoicePayload } from '../knowledge/knowledgeContent';
import { isAcceptedAnswer } from '../../engine/answerMatching';
import { shuffleArray, shuffleAwayFromSolution } from '../../engine/shuffle';
import { getUnitProgress, loadLearningUnit, loadLearningUnits, pickRound, saveRoundResult, type LearningUnit, type LearningUnitSummary } from './learningContent';

const ROUND_SIZE = 10;
type View = 'erklaeren' | 'ueben';

type Route = { subject: string | null; unitId: string | null; view: View };

function readUrl(): Route {
  const params = new URLSearchParams(window.location.search);
  return { subject: params.get('fach'), unitId: params.get('unit'), view: params.get('view') === 'ueben' ? 'ueben' : 'erklaeren' };
}

function pushUrl({ subject, unitId, view }: Route) {
  const params = new URLSearchParams();
  if (unitId) params.set('unit', unitId);
  else if (subject) params.set('fach', subject);
  if (unitId && view === 'ueben') params.set('view', 'ueben');
  const query = params.toString();
  window.history.pushState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}#lernen`);
}

/** URL-taugliche Kennung eines Fachs, z. B. „Deutsch“ → „deutsch“, „Sachunterricht“ → „sachunterricht“. */
export function subjectSlug(subject: string) {
  return subject.toLocaleLowerCase('de-DE').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const SUBJECT_ICONS: Record<string, string> = { deutsch: '📘', mathematik: '🔢', sachunterricht: '🌍', englisch: '💬', naturwissenschaften: '🔬', musik: '🎵', kunst: '🎨' };

function solutionText(task: ContentTask): string {
  if (task.contentType === 'single-choice') return task.payload.options.filter((o) => task.payload.correctOptionIds.includes(o.id)).map((o) => o.text).join(', ');
  if (task.contentType === 'short-answer') return task.payload.expectedAnswer;
  if (task.contentType === 'ordering') {
    const byId = new Map(task.payload.items.map((item) => [item.id, item.text]));
    return task.payload.correctOrderIds.map((id) => byId.get(id) ?? id).join(' → ');
  }
  const left = new Map(task.payload.leftItems.map((item) => [item.id, item.text]));
  const right = new Map(task.payload.rightItems.map((item) => [item.id, item.text]));
  return task.payload.correctPairs.map((pair) => `${left.get(pair.leftId)} → ${right.get(pair.rightId)}`).join('; ');
}

function move<T>(items: T[], from: number, to: number) {
  const next = [...items];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

function gradeLabel(unit: { subject: string; grade: number }) {
  return `${unit.subject} · Klasse ${unit.grade}`;
}

export function LearningPage() {
  const [route, setRoute] = useState<Route>(readUrl);
  const [units, setUnits] = useState<LearningUnitSummary[] | null>(null);
  const [indexError, setIndexError] = useState('');
  // Beim Zurückgehen landet der Fokus auf der Karte, von der man gekommen ist (Fach oder Lerneinheit).
  const [focusTarget, setFocusTarget] = useState<string | null>(null);
  useMoveFocus(focusTarget ?? 'main-content', focusTarget);

  useEffect(() => {
    let cancelled = false;
    loadLearningUnits()
      .then((list) => { if (!cancelled) setUnits(list); })
      .catch((error: unknown) => { if (!cancelled) setIndexError(error instanceof Error ? error.message : 'Unbekannter Ladefehler.'); });
    return () => { cancelled = true; };
  }, []);

  function go(next: Route, focus: string | null) {
    setFocusTarget(focus);
    pushUrl(next);
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  const summary = units?.find((unit) => unit.id === route.unitId) ?? null;
  const subjects = units ? [...new Set(units.map((unit) => unit.subject))] : [];
  const activeSubject = summary?.subject ?? subjects.find((subject) => subjectSlug(subject) === route.subject) ?? null;

  if (summary) {
    const slug = subjectSlug(summary.subject);
    return <UnitView summary={summary} view={route.view}
      onView={(view) => go({ subject: slug, unitId: summary.id, view }, null)}
      onBack={() => go({ subject: slug, unitId: null, view: 'erklaeren' }, `open-unit-${summary.id}`)} />;
  }

  const status = (
    <>
      {indexError && <section className="panel pilot-panel" role="alert"><h2>Lerneinheiten konnten nicht geladen werden</h2><p>{indexError}</p><button className="secondary-action" onClick={() => window.location.reload()}>Erneut versuchen</button></section>}
      {!indexError && units === null && <section className="panel pilot-panel"><p>Die Lerneinheiten werden geladen …</p></section>}
      {(route.unitId || route.subject) && units && !activeSubject && <p className="field-hint" role="status">Diesen Bereich gibt es nicht mehr. Wähle ein Fach aus der Liste.</p>}
    </>
  );

  if (activeSubject && units) {
    const slug = subjectSlug(activeSubject);
    const subjectUnits = units.filter((unit) => unit.subject === activeSubject).sort((a, b) => a.grade - b.grade || a.title.localeCompare(b.title, 'de'));
    const grades = [...new Set(subjectUnits.map((unit) => unit.grade))];
    return (
      <>
        <PageHeading page="lernen" />
        <div className="pilot-topline">
          <span className="pilot-status">{activeSubject.toLocaleUpperCase('de-DE')}</span>
          <button className="text-action" onClick={() => go({ subject: null, unitId: null, view: 'erklaeren' }, `open-subject-${slug}`)}>Zurück zu den Fächern</button>
        </div>
        <h2 className="learning-subject-heading" id="learning-subject-title" tabIndex={-1}>{activeSubject}</h2>
        {grades.map((grade) => (
          <section key={grade} className="learning-subject" aria-labelledby={`grade-${grade}`}>
            <h3 className="learning-subject-title" id={`grade-${grade}`}>Klasse {grade}</h3>
            {subjectUnits.filter((unit) => unit.grade === grade).map((unit) => {
              const solved = Math.min(getUnitProgress(unit.id).solved.length, unit.taskCount);
              return (
                <article className="knowledge-world-card" key={unit.id}>
                  <div className="knowledge-world-symbol" aria-hidden="true">{SUBJECT_ICONS[slug] ?? '📚'}</div>
                  <div className="knowledge-world-copy">
                    <span className="card-overline">{gradeLabel(unit).toLocaleUpperCase('de-DE')}</span>
                    <h4 className="learning-unit-title">{unit.title}</h4>
                    <p>{unit.summary}</p>
                    <div className="knowledge-world-meta"><span>{unit.lessonCount} Erklärkarten</span><span>{unit.taskCount} Übungen</span><span>{solved} von {unit.taskCount} schon richtig gelöst</span></div>
                  </div>
                  <button className="primary-action knowledge-open" id={`open-unit-${unit.id}`} type="button" onClick={() => go({ subject: slug, unitId: unit.id, view: 'erklaeren' }, null)}>Lerneinheit öffnen<span className="visually-hidden">: {unit.title}</span></button>
                </article>
              );
            })}
          </section>
        ))}
      </>
    );
  }

  return (
    <>
      <PageHeading page="lernen" />
      {status}
      {units && (
        <section className="learning-subject" aria-labelledby="learning-subjects-title">
          <h2 className="learning-subject-title" id="learning-subjects-title">Wähle ein Fach</h2>
          {subjects.map((subject) => {
            const slug = subjectSlug(subject);
            const subjectUnits = units.filter((unit) => unit.subject === subject);
            const grades = [...new Set(subjectUnits.map((unit) => unit.grade))].sort((a, b) => a - b);
            const tasks = subjectUnits.reduce((sum, unit) => sum + unit.taskCount, 0);
            return (
              <article className="knowledge-world-card" key={subject}>
                <div className="knowledge-world-symbol" aria-hidden="true">{SUBJECT_ICONS[slug] ?? '📚'}</div>
                <div className="knowledge-world-copy">
                  <span className="card-overline">FACH</span>
                  <h3>{subject}</h3>
                  <p>{subjectUnits.map((unit) => unit.title).join(' · ')}</p>
                  <div className="knowledge-world-meta"><span>{subjectUnits.length} {subjectUnits.length === 1 ? 'Lerneinheit' : 'Lerneinheiten'}</span><span>{tasks} Übungen</span><span>Klasse {grades.join(', ')}</span></div>
                </div>
                <button className="primary-action knowledge-open" id={`open-subject-${slug}`} type="button" onClick={() => go({ subject: slug, unitId: null, view: 'erklaeren' }, 'learning-subject-title')}>Fach öffnen<span className="visually-hidden">: {subject}</span></button>
              </article>
            );
          })}
        </section>
      )}
      <div className="knowledge-note"><strong>Nach dem Rahmenlehrplan</strong><p>Die Lerneinheiten richten sich nach dem Rahmenlehrplan für die Jahrgangsstufen 1–10 der Länder Berlin und Brandenburg. Der Lernstand dieses Bereichs wird nur auf diesem Gerät gespeichert.</p></div>
    </>
  );
}

function UnitView({ summary, view, onView, onBack }: { summary: LearningUnitSummary; view: View; onView: (view: View) => void; onBack: () => void }) {
  const [data, setData] = useState<{ unit: LearningUnit; tasks: ContentTask[] } | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    loadLearningUnit(summary)
      .then((result) => { if (!cancelled) setData(result); })
      .catch((err: unknown) => { if (!cancelled) setError(err instanceof Error ? err.message : 'Unbekannter Ladefehler.'); });
    return () => { cancelled = true; };
  }, [summary]);

  useMoveFocus(view === 'ueben' ? 'learning-task-title' : 'learning-view-title', data ? view : null);

  return (
    <>
      <PageHeading page="lernen" />
      <div className="pilot-topline">
        <span className="pilot-status">{gradeLabel(summary).toLocaleUpperCase('de-DE')}</span>
        <button className="text-action" onClick={onBack}>Zurück zu {summary.subject}</button>
      </div>
      {error && <section className="panel pilot-panel" role="alert"><h2>Lerneinheit konnte nicht geladen werden</h2><p>{error}</p><button className="secondary-action" onClick={() => window.location.reload()}>Erneut versuchen</button></section>}
      {!error && !data && <section className="panel pilot-panel"><p>Die Lerneinheit wird geladen …</p></section>}
      {data && (
        <>
          <nav className="learning-switch" aria-label="Bereich der Lerneinheit">
            <button type="button" className={view === 'erklaeren' ? 'is-active' : ''} aria-current={view === 'erklaeren' ? 'page' : undefined} onClick={() => onView('erklaeren')}>Erklärung</button>
            <button type="button" className={view === 'ueben' ? 'is-active' : ''} aria-current={view === 'ueben' ? 'page' : undefined} onClick={() => onView('ueben')}>Üben</button>
          </nav>
          {view === 'erklaeren'
            ? <Lessons unit={data.unit} onPractice={() => onView('ueben')} />
            : <Practice unit={data.unit} tasks={data.tasks} onLessons={() => onView('erklaeren')} />}
        </>
      )}
    </>
  );
}

function Lessons({ unit, onPractice }: { unit: LearningUnit; onPractice: () => void }) {
  return (
    <section className="learning-lessons" aria-labelledby="learning-view-title">
      <h2 id="learning-view-title" tabIndex={-1}>{unit.title}</h2>
      <p className="learning-curriculum">{unit.curriculum}</p>
      {unit.lessons.map((lesson, index) => (
        <article className="panel learning-lesson" key={lesson.id} aria-labelledby={`lesson-${lesson.id}`}>
          <span className="card-overline">KARTE {index + 1} VON {unit.lessons.length}</span>
          <h3 id={`lesson-${lesson.id}`}>{lesson.title}</h3>
          {lesson.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {lesson.examples.length > 0 && <ul className="learning-examples">{lesson.examples.map((example) => <li key={example}>{example}</li>)}</ul>}
          {lesson.tip && <p className="learning-tip"><strong>Tipp:</strong> {lesson.tip}</p>}
        </article>
      ))}
      <button className="primary-action" type="button" onClick={onPractice}>Jetzt üben</button>
    </section>
  );
}

function Practice({ unit, tasks, onLessons }: { unit: LearningUnit; tasks: ContentTask[]; onLessons: () => void }) {
  const [round, setRound] = useState<ContentTask[]>(() => pickRound(tasks, getUnitProgress(unit.id).solved, ROUND_SIZE, shuffleArray));
  const [index, setIndex] = useState(0);
  const [correctIds, setCorrectIds] = useState<string[]>([]);
  const [wrong, setWrong] = useState<ContentTask[]>([]);
  const [finished, setFinished] = useState(false);
  const [storageWarning, setStorageWarning] = useState('');
  const [roundNumber, setRoundNumber] = useState(0);

  const [selected, setSelected] = useState('');
  const [text, setText] = useState('');
  const [order, setOrder] = useState<Option[]>([]);
  const [pairs, setPairs] = useState<Record<string, string>>({});
  const [result, setResult] = useState<boolean | null>(null);
  const [hints, setHints] = useState(0);
  const [checks, setChecks] = useState(0);

  const task = round[index];
  const options = useMemo(() => task?.contentType === 'single-choice' ? shuffleArray((task.payload as SingleChoicePayload).options) : [], [task]);
  const rightItems = useMemo(() => task?.contentType === 'matching' ? shuffleArray((task.payload as MatchingPayload).rightItems) : [], [task]);

  // Layout-Effekt: Die Eingaben der vorigen Aufgabe dürfen nie (auch nicht für einen Frame) bei der neuen erscheinen.
  useLayoutEffect(() => {
    setSelected(''); setText(''); setPairs({}); setResult(null); setHints(0);
    setOrder(task?.contentType === 'ordering' ? shuffleAwayFromSolution((task.payload as OrderingPayload).items, (task.payload as OrderingPayload).correctOrderIds) : []);
  }, [task]);

  useMoveFocus('learning-task-title', task && !finished ? `${roundNumber}-${index}` : null);
  useMoveFocus('learning-feedback', result !== null ? `check-${checks}` : null);
  useMoveFocus('learning-result-title', finished ? `done-${roundNumber}` : null);

  if (tasks.length === 0) {
    return <section className="panel pilot-panel" role="status"><h2 id="learning-task-title" tabIndex={-1}>Noch keine Übungen</h2><p>Für diese Lerneinheit sind noch keine Übungen veröffentlicht.</p></section>;
  }

  function check() {
    if (!task || result !== null) return;
    let correct = false;
    if (task.contentType === 'single-choice') correct = (task.payload as SingleChoicePayload).correctOptionIds.includes(selected);
    else if (task.contentType === 'short-answer') {
      const payload = task.payload as ShortAnswerPayload;
      correct = isAcceptedAnswer(text, payload.acceptedAnswers, payload.normalization);
    } else if (task.contentType === 'ordering') {
      const ids = (task.payload as OrderingPayload).correctOrderIds;
      correct = order.length === ids.length && order.every((item, i) => item.id === ids[i]);
    } else {
      correct = (task.payload as MatchingPayload).correctPairs.every((pair) => pairs[pair.leftId] === pair.rightId);
    }
    setResult(correct);
    setChecks((value) => value + 1);
    if (correct) setCorrectIds((ids) => [...ids, task.id]);
    else setWrong((items) => [...items, task]);
  }

  function next() {
    if (index < round.length - 1) { setIndex((value) => value + 1); return; }
    const saved = saveRoundResult(unit.id, correctIds, correctIds.length, round.length);
    setStorageWarning(saved ? '' : 'Dein Ergebnis konnte auf diesem Gerät nicht gespeichert werden.');
    setFinished(true);
  }

  function startRound(nextRound: ContentTask[]) {
    setRound(nextRound); setIndex(0); setCorrectIds([]); setWrong([]); setFinished(false);
    setRoundNumber((value) => value + 1);
  }

  if (finished) {
    const progress = getUnitProgress(unit.id);
    return (
      <section className="panel pilot-result">
        <div className="card-overline">ÜBUNGSRUNDE ABGESCHLOSSEN</div>
        <h2 id="learning-result-title" tabIndex={-1}>Dein Ergebnis</h2>
        <p className="pilot-score">{correctIds.length} <span>von {round.length}</span></p>
        <p>Insgesamt hast du {Math.min(progress.solved.length, tasks.length)} von {tasks.length} Übungen dieser Lerneinheit schon einmal richtig gelöst.</p>
        {storageWarning && <p className="field-hint" role="status">{storageWarning}</p>}
        <div className="learning-actions">
          {wrong.length > 0 && <button className="primary-action" type="button" onClick={() => startRound(shuffleArray(wrong))}>Falsche Aufgaben wiederholen ({wrong.length})</button>}
          <button className={wrong.length > 0 ? 'secondary-action' : 'primary-action'} type="button" onClick={() => startRound(pickRound(tasks, getUnitProgress(unit.id).solved, ROUND_SIZE, shuffleArray))}>Neue Übungsrunde</button>
          <button className="secondary-action" type="button" onClick={onLessons}>Erklärung ansehen</button>
        </div>
      </section>
    );
  }

  if (!task) return null;
  const canCheck = task.contentType === 'single-choice' ? Boolean(selected)
    : task.contentType === 'short-answer' ? Boolean(text.trim())
    : task.contentType === 'matching' ? (task.payload as MatchingPayload).leftItems.every((item) => pairs[item.id])
    : true;

  return (
    <section className="pilot-panel" aria-labelledby="learning-task-title">
      <div className="pilot-progress-row">
        <div><span className="card-overline">{unit.title.toLocaleUpperCase('de-DE')}</span><h2 id="learning-task-title" tabIndex={-1}>Aufgabe {index + 1} von {round.length}</h2></div>
      </div>
      <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={round.length} aria-valuenow={index + 1} aria-label="Fortschritt in der Übungsrunde"><span style={{ width: `${((index + 1) / round.length) * 100}%` }} /></div>
      <h3 className="task-prompt">{task.prompt}</h3>

      {task.contentType === 'single-choice' && (
        <div className="answer-options" aria-label="Antwortmöglichkeiten">
          {options.map((option, position) => {
            const isCorrect = (task.payload as SingleChoicePayload).correctOptionIds.includes(option.id);
            return (
              <button key={option.id} type="button" className={`answer-option${selected === option.id ? ' selected' : ''}${result !== null && isCorrect ? ' correct-answer' : ''}${result === false && selected === option.id && !isCorrect ? ' wrong-answer' : ''}`} onClick={() => result === null && setSelected(option.id)} disabled={result !== null} aria-pressed={selected === option.id}>
                <span className="answer-letter">{String.fromCharCode(65 + position)}</span><span>{option.text}</span>
              </button>
            );
          })}
        </div>
      )}

      {task.contentType === 'short-answer' && (
        <label className="field-label task-input-label">Deine Antwort
          <input className="text-input task-answer-input" value={text} onChange={(event) => setText(event.target.value)} disabled={result !== null} placeholder="Antwort eingeben …" autoComplete="off" autoCapitalize="none" spellCheck={false} />
        </label>
      )}

      {task.contentType === 'ordering' && (
        <div className="ordering-list"><p className="field-hint">Verschiebe die Sätze mit den Pfeilen in die richtige Reihenfolge.</p>
          {order.map((item, position) => (
            <div className="ordering-item" key={item.id} role="group" aria-label={`Position ${position + 1}: ${item.text}`}>
              <span className="ordering-number">{position + 1}</span><span className="ordering-text">{item.text}</span>
              <div className="ordering-controls">
                <button type="button" aria-label={`${item.text} nach oben`} disabled={result !== null || position === 0} onClick={() => setOrder((items) => move(items, position, position - 1))}>↑</button>
                <button type="button" aria-label={`${item.text} nach unten`} disabled={result !== null || position === order.length - 1} onClick={() => setOrder((items) => move(items, position, position + 1))}>↓</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {task.contentType === 'matching' && (
        <div className="matching-list"><p className="field-hint">Wähle zu jedem Begriff das Passende aus.</p>
          {(task.payload as MatchingPayload).leftItems.map((left) => (
            <label className="matching-row" key={left.id}><span>{left.text}</span>
              <select className="matching-select" value={pairs[left.id] ?? ''} disabled={result !== null} onChange={(event) => setPairs((value) => ({ ...value, [left.id]: event.target.value }))}>
                <option value="">Bitte auswählen …</option>
                {rightItems.map((right) => <option key={right.id} value={right.id}>{right.text}</option>)}
              </select>
            </label>
          ))}
        </div>
      )}

      {task.hints.length > 0 && result === null && (
        <div className="hint-area">
          {task.hints.slice(0, hints).map((hint, i) => <p key={`${task.id}-hint-${i}`}><strong>Hinweis {i + 1}:</strong> {hint}</p>)}
          {hints < task.hints.length && <button className="text-action" type="button" onClick={() => setHints((value) => value + 1)}>Hinweis {hints + 1} anzeigen</button>}
        </div>
      )}

      {result === null ? (
        <button className="primary-action" type="button" onClick={check} disabled={!canCheck}>Antwort prüfen</button>
      ) : (
        <div id="learning-feedback" tabIndex={-1} className={`answer-feedback ${result ? 'is-correct' : 'is-incorrect'}`} role="status">
          <strong>{result ? 'Richtig!' : 'Noch nicht richtig.'}</strong>
          <button className="primary-action feedback-next-action" type="button" onClick={next}>{index === round.length - 1 ? 'Ergebnis anzeigen' : 'Nächste Aufgabe'}</button>
          {!result && task.contentType !== 'single-choice' && <p className="correct-answer-details"><strong>Richtige Lösung:</strong> {solutionText(task)}</p>}
          <p>{task.explanation}</p>
          {task.learningObjective && <p className="feedback-objective"><strong>Lernziel:</strong> {task.learningObjective}</p>}
        </div>
      )}
    </section>
  );
}
