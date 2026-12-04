export const PILOT_COMPETENCE_ID = 'knowledge.nature-environment'; // legacy compatibility only
export const DIFFICULTY_LEVELS = ['easy', 'medium', 'hard'];
export const PERFORMANCE_MODEL_VERSION = 2;
const score = (outcome) => outcome === 'correct_independent' ? 1 : outcome === 'correct_supported' ? 0.6 : 0;
const newestFirst = (items) => [...items].sort((a,b) => b.completedAt.localeCompare(a.completedAt) || b.id.localeCompare(a.id));

export function decideAdaptiveDifficulty(current, allResults, topicId, lastAdjustmentResultId = null) {
  const eligible = newestFirst(allResults).filter(x => x.topicId === topicId && !x.retryOfResultId);
  let fresh = eligible;
  if (lastAdjustmentResultId) {
    const anchor = eligible.findIndex(x => x.id === lastAdjustmentResultId);
    fresh = anchor < 0 ? [] : eligible.slice(0, anchor);
  }
  const recent = fresh.slice(0,8);
  const average = recent.length ? recent.reduce((sum,x)=>sum+score(x.outcome),0)/recent.length : null;
  const index = DIFFICULTY_LEVELS.indexOf(current);
  if (index < 0) return {difficulty:'easy',reason:'invalid-level-fallback',sampleSize:recent.length,average,adjustmentResultId:null};
  const threeWrong = recent.length >= 3 && recent.slice(0,3).every(x=>x.outcome==='incorrect');
  if (recent.length >= 5 && threeWrong && index > 0)
    return {difficulty:DIFFICULTY_LEVELS[index-1],reason:'temporary-relief',sampleSize:recent.length,average,adjustmentResultId:recent[0].id};
  if (recent.length < 8 || average === null)
    return {difficulty:current,reason:'insufficient-data',sampleSize:recent.length,average,adjustmentResultId:null};
  const independent = recent.filter(x=>x.outcome==='correct_independent').length;
  if (average >= .8 && independent >= 5 && index < 2)
    return {difficulty:DIFFICULTY_LEVELS[index+1],reason:'promote',sampleSize:8,average,adjustmentResultId:recent[0].id};
  if (average <= .4 && index > 0)
    return {difficulty:DIFFICULTY_LEVELS[index-1],reason:'demote',sampleSize:8,average,adjustmentResultId:recent[0].id};
  return {difficulty:current,reason:'hold',sampleSize:8,average,adjustmentResultId:null};
}
export function preferredDifficulty(preference, adaptive) {
  if (preference==='easy') return 'easy';
  if (preference==='challenging') return 'hard';
  if (preference==='balanced') return 'medium';
  return DIFFICULTY_LEVELS.includes(adaptive) ? adaptive : 'easy';
}
export function orderTasksByDifficulty(tasks,target) {
  const rank=DIFFICULTY_LEVELS.indexOf(target);
  return [...tasks].sort((a,b)=>{
    const d=Math.abs(DIFFICULTY_LEVELS.indexOf(a.difficulty)-rank)-Math.abs(DIFFICULTY_LEVELS.indexOf(b.difficulty)-rank);
    return d || Math.random()-.5;
  });
}
export function orderTasksForPreference(tasks,preference,adaptive,recentSelectionCount=0) {
  const valid=tasks.filter(x=>DIFFICULTY_LEVELS.includes(x.difficulty));
  if (preference==='easy') { const lower=valid.filter(x=>x.difficulty!=='hard'); return lower.length ? orderTasksByDifficulty(lower,'easy') : []; }
  if (preference==='balanced') {
    const regular=valid.filter(x=>x.difficulty==='easy'||x.difficulty==='medium');
    const hard=orderTasksByDifficulty(valid.filter(x=>x.difficulty==='hard'),'hard');
    if (!regular.length) return [];
    const orderedRegular=orderTasksByDifficulty(regular,'medium');
    return recentSelectionCount%8===7 && hard.length>0 ? [hard[0],...orderedRegular,...hard.slice(1)] : [...orderedRegular,...hard];
  }
  if (preference==='challenging') {
    const preferred=valid.filter(x=>x.difficulty==='medium'||x.difficulty==='hard');
    const fallback=valid.filter(x=>x.difficulty==='easy');
    return [...orderTasksByDifficulty(preferred,'hard'),...orderTasksByDifficulty(fallback,'easy')];
  }
  return orderTasksByDifficulty(valid,preferredDifficulty('adaptive',adaptive));
}
export function orderTasksByTopicPreference(tasks, preference, topicLevels, recentSelectionCount=0) {
  const valid = tasks.filter(x => DIFFICULTY_LEVELS.includes(x.difficulty) && typeof x.topicId === 'string');
  let eligible = valid;
  if (preference === 'easy') {
    const preferred = valid.filter(x => x.difficulty === 'easy');
    eligible = preferred.length ? preferred : valid.filter(x => x.difficulty === 'medium');
  } else if (preference === 'balanced') {
    const preferred = valid.filter(x => x.difficulty === 'easy' || x.difficulty === 'medium');
    eligible = preferred.length ? preferred : valid.filter(x => x.difficulty === 'hard');
  } else if (preference === 'challenging') {
    const preferred = valid.filter(x => x.difficulty === 'medium' || x.difficulty === 'hard');
    eligible = preferred.length ? preferred : valid.filter(x => x.difficulty === 'easy');
  }
  const targetFor = task => preferredDifficulty(preference, topicLevels[task.topicId] || 'easy');
  return [...eligible].sort((a,b) => {
    const ar=DIFFICULTY_LEVELS.indexOf(targetFor(a)); const br=DIFFICULTY_LEVELS.indexOf(targetFor(b));
    const ad=Math.abs(DIFFICULTY_LEVELS.indexOf(a.difficulty)-ar); const bd=Math.abs(DIFFICULTY_LEVELS.indexOf(b.difficulty)-br);
    return ad-bd || (Math.random()-.5);
  });
}
