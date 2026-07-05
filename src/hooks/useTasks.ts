import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Task, TaskList, Recurrence } from '../types';
import { nextOccurrence, todayISO } from '../utils/date';

const DEFAULT_LISTS: TaskList[] = [
  { id: 'personal', name: 'Personal', color: '#6c5ce7', createdAt: Date.now() },
];

function makeId(): string {
  return crypto.randomUUID();
}

export function useTasks() {
  const [lists, setLists] = useLocalStorage<TaskList[]>('anydo.lists', DEFAULT_LISTS);
  const [tasks, setTasks] = useLocalStorage<Task[]>('anydo.tasks', []);

  const addList = useCallback(
    (name: string, color: string) => {
      const list: TaskList = { id: makeId(), name, color, createdAt: Date.now() };
      setLists((prev) => [...prev, list]);
      return list;
    },
    [setLists]
  );

  const deleteList = useCallback(
    (listId: string) => {
      setLists((prev) => prev.filter((l) => l.id !== listId));
      setTasks((prev) => prev.filter((t) => t.listId !== listId));
    },
    [setLists, setTasks]
  );

  const addTask = useCallback(
    (input: {
      title: string;
      listId: string;
      dueDate?: string | null;
      tags?: string[];
      recurrence?: Recurrence;
      notes?: string;
    }) => {
      const task: Task = {
        id: makeId(),
        listId: input.listId,
        title: input.title.trim(),
        notes: input.notes ?? '',
        completed: false,
        completedAt: null,
        dueDate: input.dueDate ?? null,
        tags: input.tags ?? [],
        recurrence: input.recurrence ?? 'none',
        createdAt: Date.now(),
        order: Date.now(),
      };
      setTasks((prev) => [...prev, task]);
      return task;
    },
    [setTasks]
  );

  const updateTask = useCallback(
    (taskId: string, changes: Partial<Task>) => {
      setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, ...changes } : t)));
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
    },
    [setTasks]
  );

  const toggleComplete = useCallback(
    (taskId: string) => {
      setTasks((prev) =>
        prev.map((t) => {
          if (t.id !== taskId) return t;
          if (t.completed) {
            return { ...t, completed: false, completedAt: null };
          }
          if (t.recurrence !== 'none' && t.dueDate) {
            return { ...t, dueDate: nextOccurrence(t.dueDate, t.recurrence) };
          }
          return { ...t, completed: true, completedAt: Date.now() };
        })
      );
    },
    [setTasks]
  );

  const reorderTasks = useCallback(
    (orderedIds: string[]) => {
      setTasks((prev) => {
        const orderMap = new Map(orderedIds.map((id, index) => [id, index]));
        return prev.map((t) =>
          orderMap.has(t.id) ? { ...t, order: orderMap.get(t.id)! } : t
        );
      });
    },
    [setTasks]
  );

  return {
    lists,
    tasks,
    addList,
    deleteList,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    reorderTasks,
    today: todayISO(),
  };
}
