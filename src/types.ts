export type Recurrence = 'none' | 'daily' | 'weekly' | 'monthly';

export interface TaskList {
  id: string;
  name: string;
  color: string;
  createdAt: number;
}

export interface Task {
  id: string;
  listId: string;
  title: string;
  notes: string;
  completed: boolean;
  completedAt: number | null;
  dueDate: string | null; // ISO date string (yyyy-mm-dd)
  tags: string[];
  recurrence: Recurrence;
  createdAt: number;
  order: number;
}

export type ViewId = 'today' | 'upcoming' | 'all' | string;
