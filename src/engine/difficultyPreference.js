export const DIFFICULTY_LEVELS = ['easy', 'medium', 'hard'];

/** Returns every valid task, prioritizing the selected level and then the adjacent levels. */
export function orderTasksByDifficulty(tasks, target = 'medium') {
  const rank = DIFFICULTY_LEVELS.indexOf(target);
  const safeRank = rank < 0 ? 1 : rank;
  return [...tasks].filter(task => DIFFICULTY_LEVELS.includes(task.difficulty)).sort((a, b) => {
    const da = Math.abs(DIFFICULTY_LEVELS.indexOf(a.difficulty) - safeRank);
    const db = Math.abs(DIFFICULTY_LEVELS.indexOf(b.difficulty) - safeRank);
    return da - db;
  });
}

export function orderTasksByTopicPreference(tasks, preference = 'medium') {
  const target = ['easy', 'medium', 'hard'].includes(preference) ? preference : 'medium';
  return orderTasksByDifficulty(tasks, target);
}
