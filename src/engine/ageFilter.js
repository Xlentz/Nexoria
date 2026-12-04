/** Returns only tasks whose inclusive age range contains the supplied age. Null disables filtering. */
export function filterTasksByAge(tasks, age) {
  if (age === null || age === undefined) return [...tasks];
  if (!Number.isInteger(age) || age < 8 || age > 99) return [];
  return tasks.filter((task) => {
    const range = task.ageRange;
    return range && Number.isInteger(range.min) && age >= range.min &&
      (range.max == null || (Number.isInteger(range.max) && age <= range.max));
  });
}
