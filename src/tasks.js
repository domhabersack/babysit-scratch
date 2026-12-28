export function countOpen(tasks) {
  return tasks.filter((t) => !t.done).length;
}

export function countDueToday(tasks, today) {
  return tasks.filter((t) => !t.done && t.due === today).length;
}
