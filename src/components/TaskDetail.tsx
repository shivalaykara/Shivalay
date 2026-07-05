import { useState } from 'react';
import type { Task, TaskList, Recurrence } from '../types';

interface TaskDetailProps {
  task: Task;
  lists: TaskList[];
  onClose: () => void;
  onUpdate: (id: string, changes: Partial<Task>) => void;
  onDelete: (id: string) => void;
}

export function TaskDetail({ task, lists, onClose, onUpdate, onDelete }: TaskDetailProps) {
  const [tagInput, setTagInput] = useState('');

  function addTag(e: React.FormEvent) {
    e.preventDefault();
    const tag = tagInput.trim().replace(/^#/, '');
    if (!tag || task.tags.includes(tag)) {
      setTagInput('');
      return;
    }
    onUpdate(task.id, { tags: [...task.tags, tag] });
    setTagInput('');
  }

  function removeTag(tag: string) {
    onUpdate(task.id, { tags: task.tags.filter((t) => t !== tag) });
  }

  return (
    <div className="task-detail-overlay" onClick={onClose}>
      <div className="task-detail-panel" onClick={(e) => e.stopPropagation()}>
        <div className="task-detail-header">
          <button className="close-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <input
          className="task-detail-title"
          value={task.title}
          onChange={(e) => onUpdate(task.id, { title: e.target.value })}
        />

        <textarea
          className="task-detail-notes"
          placeholder="Add notes..."
          value={task.notes}
          onChange={(e) => onUpdate(task.id, { notes: e.target.value })}
        />

        <div className="task-detail-field">
          <label>List</label>
          <select
            value={task.listId}
            onChange={(e) => onUpdate(task.id, { listId: e.target.value })}
          >
            {lists.map((list) => (
              <option key={list.id} value={list.id}>
                {list.name}
              </option>
            ))}
          </select>
        </div>

        <div className="task-detail-field">
          <label>Due date</label>
          <input
            type="date"
            value={task.dueDate ?? ''}
            onChange={(e) => onUpdate(task.id, { dueDate: e.target.value || null })}
          />
        </div>

        <div className="task-detail-field">
          <label>Repeat</label>
          <select
            value={task.recurrence}
            onChange={(e) => onUpdate(task.id, { recurrence: e.target.value as Recurrence })}
          >
            <option value="none">Does not repeat</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        <div className="task-detail-field">
          <label>Tags</label>
          <div className="tag-editor">
            {task.tags.map((tag) => (
              <span key={tag} className="tag-chip removable" onClick={() => removeTag(tag)}>
                #{tag} ✕
              </span>
            ))}
            <form onSubmit={addTag} className="tag-input-form">
              <input
                placeholder="Add tag"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
              />
            </form>
          </div>
        </div>

        <button
          className="delete-task-btn"
          onClick={() => {
            onDelete(task.id);
            onClose();
          }}
        >
          Delete task
        </button>
      </div>
    </div>
  );
}
