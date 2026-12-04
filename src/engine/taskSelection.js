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
