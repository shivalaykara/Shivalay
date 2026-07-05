import { useState } from 'react';
import type { TaskList, ViewId, Task } from '../types';

interface SidebarProps {
  lists: TaskList[];
  tasks: Task[];
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
  onAddList: (name: string, color: string) => void;
  onDeleteList: (listId: string) => void;
}

const LIST_COLORS = ['#6c5ce7', '#00b894', '#e17055', '#0984e3', '#fdcb6e', '#e84393'];

export function Sidebar({
  lists,
  tasks,
  activeView,
  onSelectView,
  onAddList,
  onDeleteList,
}: SidebarProps) {
  const [showNewList, setShowNewList] = useState(false);
  const [newListName, setNewListName] = useState('');

  const countFor = (view: ViewId) => {
    if (view === 'today')
      return tasks.filter((t) => !t.completed && t.dueDate !== null && t.dueDate <= todayCache).length;
    if (view === 'all') return tasks.filter((t) => !t.completed).length;
    return tasks.filter((t) => !t.completed && t.listId === view).length;
  };
  const todayCache = new Date().toISOString().slice(0, 10);

  function submitNewList(e: React.FormEvent) {
    e.preventDefault();
    const name = newListName.trim();
    if (!name) return;
    const color = LIST_COLORS[lists.length % LIST_COLORS.length];
    onAddList(name, color);
    setNewListName('');
    setShowNewList(false);
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-title">Any.do</div>
      <nav className="sidebar-nav">
        <button
          className={`sidebar-item ${activeView === 'today' ? 'active' : ''}`}
          onClick={() => onSelectView('today')}
        >
          <span>Today</span>
          <span className="badge">{countFor('today')}</span>
        </button>
        <button
          className={`sidebar-item ${activeView === 'upcoming' ? 'active' : ''}`}
          onClick={() => onSelectView('upcoming')}
        >
          <span>Upcoming</span>
        </button>
        <button
          className={`sidebar-item ${activeView === 'all' ? 'active' : ''}`}
          onClick={() => onSelectView('all')}
        >
          <span>All Tasks</span>
          <span className="badge">{countFor('all')}</span>
        </button>
      </nav>

      <div className="sidebar-section-label">Lists</div>
      <nav className="sidebar-nav">
        {lists.map((list) => (
          <button
            key={list.id}
            className={`sidebar-item ${activeView === list.id ? 'active' : ''}`}
            onClick={() => onSelectView(list.id)}
            onContextMenu={(e) => {
              e.preventDefault();
              if (lists.length > 1 && confirm(`Delete list "${list.name}"?`)) {
                onDeleteList(list.id);
              }
            }}
          >
            <span className="list-dot" style={{ background: list.color }} />
            <span className="list-name">{list.name}</span>
            <span className="badge">{countFor(list.id)}</span>
          </button>
        ))}
      </nav>

      {showNewList ? (
        <form className="new-list-form" onSubmit={submitNewList}>
          <input
            autoFocus
            placeholder="List name"
            value={newListName}
            onChange={(e) => setNewListName(e.target.value)}
            onBlur={() => {
              if (!newListName.trim()) setShowNewList(false);
            }}
          />
        </form>
      ) : (
        <button className="add-list-btn" onClick={() => setShowNewList(true)}>
          + New list
        </button>
      )}
    </aside>
  );
}
