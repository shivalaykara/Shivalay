import { useState } from 'react';

interface AddTaskBarProps {
  onAdd: (title: string) => void;
  placeholder?: string;
}

export function AddTaskBar({ onAdd, placeholder }: AddTaskBarProps) {
  const [title, setTitle] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setTitle('');
  }

  return (
    <form className="add-task-bar" onSubmit={submit}>
      <span className="add-task-plus">+</span>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder={placeholder ?? 'Add a task'}
      />
    </form>
  );
}
