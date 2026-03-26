// ============================================================
// App.jsx - Root component with state management & API calls
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask } from './services/api';
import TaskInput from './components/TaskInput';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import './styles/index.css';

// Priority sort order used to keep tasks sorted client-side
const PRIORITY_ORDER = { High: 1, Medium: 2, Low: 3 };

const sortByPriority = (tasks) =>
  [...tasks].sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);

function App() {
  const [tasks, setTasks]         = useState([]);   // All tasks from API
  const [filter, setFilter]       = useState('all'); // Active filter tab
  const [loading, setLoading]     = useState(true);  // Initial fetch loading
  const [addLoading, setAddLoading] = useState(false);
  const [error, setError]         = useState('');   // Error message

  // ─── Load all tasks on mount ────────────────────────────
  const loadTasks = useCallback(async () => {
    try {
      setError('');
      const res = await fetchTasks();
      setTasks(sortByPriority(res.data.tasks));
    } catch (err) {
      setError('⚠ Failed to load tasks. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // ─── Add a new task ─────────────────────────────────────
  const handleAddTask = async (taskData) => {
    setAddLoading(true);
    setError('');
    try {
      const res = await createTask(taskData);
      setTasks((prev) => sortByPriority([res.data.task, ...prev]));
    } catch (err) {
      setError('⚠ Failed to add task. Please try again.');
    } finally {
      setAddLoading(false);
    }
  };

  // ─── Toggle complete/incomplete ──────────────────────────
  const handleToggleComplete = async (id, completed) => {
    // Optimistic update for snappy UI
    setTasks((prev) =>
      prev.map((t) => (t._id === id ? { ...t, completed } : t))
    );
    try {
      await updateTask(id, { completed });
    } catch (err) {
      // Rollback if API call fails
      setTasks((prev) =>
        prev.map((t) => (t._id === id ? { ...t, completed: !completed } : t))
      );
      setError('⚠ Failed to update task.');
    }
  };

  // ─── Edit task title / priority ──────────────────────────
  const handleEdit = async (id, updates) => {
    // Optimistic update
    setTasks((prev) =>
      sortByPriority(prev.map((t) => (t._id === id ? { ...t, ...updates } : t)))
    );
    try {
      await updateTask(id, updates);
    } catch (err) {
      setError('⚠ Failed to save changes.');
      loadTasks(); // Re-fetch to restore correct state
    }
  };

  // ─── Delete a task ───────────────────────────────────────
  const handleDelete = async (id) => {
    // Optimistic removal
    setTasks((prev) => prev.filter((t) => t._id !== id));
    try {
      await deleteTask(id);
    } catch (err) {
      setError('⚠ Failed to delete task.');
      loadTasks(); // Restore if API fails
    }
  };

  // ─── Compute counts for filter badges ───────────────────
  const counts = {
    all:        tasks.length,
    incomplete: tasks.filter((t) => !t.completed).length,
    completed:  tasks.filter((t) => t.completed).length,
  };

  return (
    <div className="app">
      {/* ── Header ────────────────────────────── */}
      <header className="app-header">
        <h1>My Tasks</h1>
        <p>Stay focused. Ship it.</p>
      </header>

      {/* ── Stats bar ─────────────────────────── */}
      <div className="stats-bar">
        <div className="stat-chip total">
          <span>{tasks.length}</span> total
        </div>
        <div className="stat-chip high">
          <span>{tasks.filter((t) => t.priority === 'High' && !t.completed).length}</span> high priority
        </div>
        <div className="stat-chip complete">
          <span>{counts.completed}</span> completed
        </div>
      </div>

      {/* ── Error Banner ──────────────────────── */}
      {error && (
        <div className="error-banner">
          {error}
          <button
            style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}
            onClick={() => setError('')}
          >
            ✕
          </button>
        </div>
      )}

      {/* ── Task Input ────────────────────────── */}
      <TaskInput onAddTask={handleAddTask} loading={addLoading} />

      {/* ── Filter Bar ────────────────────────── */}
      <FilterBar activeFilter={filter} onFilterChange={setFilter} counts={counts} />

      {/* ── Task List ─────────────────────────── */}
      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner" />
          Loading your tasks...
        </div>
      ) : (
        <TaskList
          tasks={tasks}
          filter={filter}
          onToggleComplete={handleToggleComplete}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;
