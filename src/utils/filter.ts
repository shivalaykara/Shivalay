import type { Task, ViewId } from '../types';
import { todayISO } from './date';

export function tasksForView(tasks: Task[], view: ViewId): Task[] {
  const today = todayISO();

  if (view === 'today') {
    return tasks.filter(
      (t) => !t.completed && t.dueDate !== null && t.dueDate <= today
    );
  }
  if (view === 'upcoming') {
    return tasks.filter((t) => !t.completed && t.dueDate !== null && t.dueDate > today);
  }
  if (view === 'all') {
    return tasks.filter((t) => !t.completed);
  }
  // custom list id
  return tasks.filter((t) => !t.completed && t.listId === view);
}

export function completedForView(tasks: Task[], view: ViewId): Task[] {
  if (view === 'today' || view === 'upcoming' || view === 'all') {
    return tasks.filter((t) => t.completed);
  }
  return tasks.filter((t) => t.completed && t.listId === view);
}

export function sortTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate) || a.order - b.order;
    if (a.dueDate) return -1;
    if (b.dueDate) return 1;
    return a.order - b.order;
  });
}
