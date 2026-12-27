export function countOpen(tasks) {
  return tasks.filter((t) => !t.done).length;
}

export function countOverdue(tasks, today) {
  var overdue = tasks.filter((t) => !t.done && t.due < today);
  return overdue.length;
}
