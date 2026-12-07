const DIFFICULTY_ORDER = { easy: 0, medium: 1, hard: 2 };

/**
 * Returns a copy of the task list ordered from easy to hard.
 * The native stable sort preserves the authored order within each difficulty.
 */
export function orderThinkingTasks(tasks) {
  return [...tasks].sort((a, b) =>
    (DIFFICULTY_ORDER[a.difficulty] ?? 99) - (DIFFICULTY_ORDER[b.difficulty] ?? 99)
  );
}
