/**
 * Prioritizes unseen tasks, then tasks whose latest result is incorrect.
 * Starts a fresh cycle only after every task has a latest correct result.
 */
export function prioritizeLearningTasks(tasks, results, getLatestResults) {
  const latest = getLatestResults(results);
  const latestByTask = new Map(latest.map((result) => [result.taskId, result]));
  const unattempted = tasks.filter((task) => !latestByTask.has(task.id));
  const notYetCorrect = tasks.filter((task) => latestByTask.get(task.id)?.outcome === 'incorrect');
  return unattempted.length > 0 ? unattempted : notYetCorrect.length > 0 ? notYetCorrect : tasks;
}
