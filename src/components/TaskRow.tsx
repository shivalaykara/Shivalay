import type { Task } from '../types';
import { formatDueDate, isPast } from '../utils/date';

interface TaskRowProps {
  task: Task;
  onToggle: (id: string) => void;
  onSelect: (task: Task) => void;
}

export function TaskRow({ task, onToggle, onSelect }: TaskRowProps) {
  const overdue = !task.completed && task.dueDate !== null && isPast(task.dueDate);

  return (
    <div className={`task-row ${task.completed ? 'completed' : ''}`}>
      <button
        className={`task-checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label="Toggle complete"
      >
        {task.completed && <span className="check-mark">✓</span>}
        {!task.completed && task.recurrence !== 'none' && <span className="recur-mark">↻</span>}
      </button>
      <div className="task-body" onClick={() => onSelect(task)}>
        <div className="task-title">{task.title}</div>
        <div className="task-meta">
          {task.dueDate && (
            <span className={`due-chip ${overdue ? 'overdue' : ''}`}>{formatDueDate(task.dueDate)}</span>
          )}
          {task.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
