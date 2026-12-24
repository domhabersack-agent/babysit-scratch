export function countOpen(tasks) {
  return tasks.filter((t) => !t.done).length;
}
