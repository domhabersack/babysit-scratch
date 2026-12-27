export function countOpen(tasks) {
  return tasks.filter((t) => !t.done).length;
}

/** Counts open tasks due before today. Done tasks are not counted. */
export function countOverdue(tasks, today) {
  const overdue = tasks.filter((t) => !t.done && t.due < today);
  return overdue.length;
}
