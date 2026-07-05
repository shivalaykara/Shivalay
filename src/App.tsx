import { useMemo, useState } from 'react';
import './App.css';
import { Sidebar } from './components/Sidebar';
import { AddTaskBar } from './components/AddTaskBar';
import { TaskRow } from './components/TaskRow';
import { TaskDetail } from './components/TaskDetail';
import { useTasks } from './hooks/useTasks';
import { tasksForView, completedForView, sortTasks } from './utils/filter';
import type { Task, ViewId } from './types';
import { todayISO } from './utils/date';

const VIEW_TITLES: Record<string, string> = {
  today: 'Today',
  upcoming: 'Upcoming',
  all: 'All Tasks',
};

function App() {
  const {
    lists,
    tasks,
    addList,
    deleteList,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
  } = useTasks();

  const [activeView, setActiveView] = useState<ViewId>('today');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [showCompleted, setShowCompleted] = useState(false);

  const activeTasks = useMemo(() => sortTasks(tasksForView(tasks, activeView)), [tasks, activeView]);
  const completedTasks = useMemo(
    () => sortTasks(completedForView(tasks, activeView)),
    [tasks, activeView]
  );

  const selectedTask = useMemo(
    () => tasks.find((t) => t.id === selectedTaskId) ?? null,
    [tasks, selectedTaskId]
  );

  const viewTitle =
    VIEW_TITLES[activeView] ?? lists.find((l) => l.id === activeView)?.name ?? 'Tasks';

  function handleAdd(title: string) {
    const listId = lists.some((l) => l.id === activeView) ? activeView : lists[0]?.id ?? 'personal';
    const dueDate = activeView === 'today' ? todayISO() : null;
    addTask({ title, listId, dueDate });
  }

  return (
    <div className="app-shell">
      <Sidebar
        lists={lists}
        tasks={tasks}
        activeView={activeView}
        onSelectView={setActiveView}
        onAddList={addList}
        onDeleteList={(id) => {
          deleteList(id);
          if (activeView === id) setActiveView('today');
        }}
      />

      <main className="main-panel">
        <header className="main-header">
          <h1>{viewTitle}</h1>
        </header>

        <AddTaskBar onAdd={handleAdd} placeholder={`Add a task to ${viewTitle}`} />

        <div className="task-list">
          {activeTasks.length === 0 && completedTasks.length === 0 && (
            <div className="empty-state">Nothing here yet. Add a task above.</div>
          )}
          {activeTasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              onToggle={toggleComplete}
              onSelect={(t) => setSelectedTaskId(t.id)}
            />
          ))}

          {completedTasks.length > 0 && (
            <div className="completed-section">
              <button className="completed-toggle" onClick={() => setShowCompleted((v) => !v)}>
                {showCompleted ? '▾' : '▸'} Completed ({completedTasks.length})
              </button>
              {showCompleted &&
                completedTasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    onToggle={toggleComplete}
                    onSelect={(t) => setSelectedTaskId(t.id)}
                  />
                ))}
            </div>
          )}
        </div>
      </main>

      {selectedTask && (
        <TaskDetail
          task={selectedTask}
          lists={lists}
          onClose={() => setSelectedTaskId(null)}
          onUpdate={(id, changes) => updateTask(id, changes as Partial<Task>)}
          onDelete={deleteTask}
        />
      )}
    </div>
  );
}

export default App;
