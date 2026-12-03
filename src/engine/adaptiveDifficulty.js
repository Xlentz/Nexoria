export const PILOT_COMPETENCE_ID = 'knowledge.nature-environment';
export const DIFFICULTY_LEVELS = ['easy', 'medium', 'hard'];

const score = (outcome) => outcome === 'correct_independent' ? 1 : outcome === 'correct_supported' ? 0.6 : 0;

export function decideAdaptiveDifficulty(current, recentResults) {
  const recent = [...recentResults].sort((a, b) => b.completedAt.localeCompare(a.completedAt)).slice(0, 8);
  const consecutiveIncorrect = recent.slice(0, 3).length === 3 && recent.slice(0, 3).every((item) => item.outcome === 'incorrect');
  const average = recent.length ? recent.reduce((sum, item) => sum + score(item.outcome), 0) / recent.length : null;
  const index = DIFFICULTY_LEVELS.indexOf(current);

  if (recent.length >= 5 && consecutiveIncorrect && index > 0) {
    return { difficulty: DIFFICULTY_LEVELS[index - 1], reason: 'temporary-relief', sampleSize: recent.length, average };
  }
  if (recent.length < 8 || average === null) {
    return { difficulty: current, reason: 'insufficient-data', sampleSize: recent.length, average };
  }
  const independent = recent.filter((item) => item.outcome === 'correct_independent').length;
  if (average >= 0.8 && independent >= 5 && index < DIFFICULTY_LEVELS.length - 1) {
    return { difficulty: DIFFICULTY_LEVELS[index + 1], reason: 'promote', sampleSize: recent.length, average };
  }
  if (average <= 0.4 && index > 0) {
    return { difficulty: DIFFICULTY_LEVELS[index - 1], reason: 'demote', sampleSize: recent.length, average };
  }
  return { difficulty: current, reason: 'hold', sampleSize: recent.length, average };
}

export function preferredDifficulty(preference, adaptive) {
  if (preference === 'easy') return 'easy';
  if (preference === 'challenging') return 'hard';
  if (preference === 'balanced') return 'medium';
  return adaptive;
}

export function orderTasksByDifficulty(tasks, target) {
  const rank = DIFFICULTY_LEVELS.indexOf(target);
  return [...tasks].sort((a, b) => {
    const distance = Math.abs(DIFFICULTY_LEVELS.indexOf(a.difficulty) - rank) - Math.abs(DIFFICULTY_LEVELS.indexOf(b.difficulty) - rank);
    if (distance) return distance;
    if (a.difficulty === b.difficulty) return Math.random() - 0.5;
    if (target === 'medium') return DIFFICULTY_LEVELS.indexOf(a.difficulty) - DIFFICULTY_LEVELS.indexOf(b.difficulty);
    if (target === 'easy') return DIFFICULTY_LEVELS.indexOf(a.difficulty) - DIFFICULTY_LEVELS.indexOf(b.difficulty);
    return DIFFICULTY_LEVELS.indexOf(b.difficulty) - DIFFICULTY_LEVELS.indexOf(a.difficulty);
  });
}
