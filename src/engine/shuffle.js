/** Fisher–Yates shuffle; returns a new array. */
export function shuffleArray(items, random = Math.random) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[target]] = [shuffled[target], shuffled[index]];
  }
  return shuffled;
}

/**
 * Shuffles ordering items so that the start position is never already the
 * solution. With at least two distinct ids a different order always exists;
 * if random shuffles keep hitting the solution, the solution is rotated by one.
 */
export function shuffleAwayFromSolution(items, solutionIds, random = Math.random) {
  const isSolution = (candidate) => candidate.length === solutionIds.length &&
    candidate.every((item, index) => item.id === solutionIds[index]);
  if (items.length < 2) return [...items];
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const candidate = shuffleArray(items, random);
    if (!isSolution(candidate)) return candidate;
  }
  const byId = new Map(items.map((item) => [item.id, item]));
  const solution = solutionIds.map((id) => byId.get(id)).filter(Boolean);
  return [...solution.slice(1), solution[0]];
}
