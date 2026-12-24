export function countOpen(tasks) {
  return tasks.filter((t) => !t.done).length;
}

export function countDueToday(tasks, today) {
  let count = 0;
  for (const t of tasks) {
    if (!t.done && t.due === today) count++;
  }
  return count;
}
