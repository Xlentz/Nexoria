/**
 * Keeps the complete eligible task pool available while prioritizing learning needs.
 * Order inside each priority group is preserved (e.g. selected difficulty preference ranking).
 * Priority: unseen tasks, latest incorrect result, then previously answered tasks.
 * Explicit wrong-answer repetition remains a separate, strict workflow.
 */
export function prioritizeLearningTasks(tasks, results, getLatestResults) {
  const latest = getLatestResults(results);
  const latestByTask = new Map(latest.map((result) => [result.taskId, result]));
  const unseen = [];
  const openFailures = [];
  const previouslyAnswered = [];

  for (const task of tasks) {
    const result = latestByTask.get(task.id);
    if (!result) unseen.push(task);
    else if (result.outcome === 'incorrect') openFailures.push(task);
    else previouslyAnswered.push(task);
  }

  return [...unseen, ...openFailures, ...previouslyAnswered];
}


/** Counts only unresolved knowledge-world failures because the current global retry UI
 * is intentionally limited to the seven knowledge worlds. Thinking tasks use a
 * separate progression and are not currently part of that retry screen.
 * If `publishedTaskIds` is given, failures of tasks that are no longer published
 * (e.g. retired) are excluded, because the retry screen cannot load them.
 */
export function getOpenKnowledgeFailureCount(results, getLatestResults, publishedTaskIds) {
  return getLatestResults(results).filter((result) =>
    result.outcome === 'incorrect' && (
      (typeof result.categoryId === 'string' && result.categoryId.startsWith('knowledge.')) ||
      (!result.categoryId && typeof result.topicId === 'string' && result.topicId.startsWith('nature.'))
    ) && (!publishedTaskIds || publishedTaskIds.has(result.taskId))
  ).length;
}

/** Returns the latest result per task within one competence, not a category. */
export function getLatestResultsForCompetence(results, competenceId, getLatestResults) {
  return getLatestResults(results.filter((result) => result.competenceId === competenceId));
}
