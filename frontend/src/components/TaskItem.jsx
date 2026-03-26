// ============================================================
// components/TaskItem.jsx - Individual task row
// Handles: toggle complete, edit (inline), delete
// ============================================================

import { useState } from 'react';

// Format a date string to a human-friendly display
const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const TaskItem = ({ task, onToggleComplete, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editPriority, setEditPriority] = useState(task.priority);
  const [removing, setRemoving] = useState(false);

  // Save edited task
  const handleSaveEdit = async () => {
    const trimmed = editTitle.trim();
    if (!trimmed) return;
    await onEdit(task._id, { title: trimmed, priority: editPriority });
    setIsEditing(false);
  };

  // Cancel edit, reset to original values
  const handleCancelEdit = () => {
    setEditTitle(task.title);
    setEditPriority(task.priority);
    setIsEditing(false);
  };

  // Animate removal before calling delete
  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => onDelete(task._id), 200); // Match CSS animation duration
  };

  return (
    <div
      className={`task-item priority-${task.priority.toLowerCase()} ${task.completed ? 'completed' : ''} ${removing ? 'removing' : ''}`}
    >
      {/* Completion checkbox */}
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task._id, !task.completed)}
        title={task.completed ? 'Mark incomplete' : 'Mark complete'}
      />

      {/* Task content area */}
      <div className="task-content">
        {isEditing ? (
          /* ── Edit Mode ─────────────────────── */
          <div className="edit-row">
            <input
              className="edit-input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveEdit();
                if (e.key === 'Escape') handleCancelEdit();
              }}
              autoFocus
              maxLength={200}
            />
            <select
              className="edit-priority-select"
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
            >
              <option value="High">🔴 High</option>
              <option value="Medium">🟡 Medium</option>
              <option value="Low">🟢 Low</option>
            </select>
          </div>
        ) : (
          /* ── View Mode ─────────────────────── */
          <>
            <p className="task-title">{task.title}</p>
            <div className="task-meta">
              <span className={`priority-badge ${task.priority}`}>{task.priority}</span>
              <span className="task-date">{formatDate(task.createdAt)}</span>
            </div>
          </>
        )}
      </div>

      {/* Action buttons */}
      <div className="task-actions">
        {isEditing ? (
          <>
            {/* Save edit */}
            <button className="icon-btn save" onClick={handleSaveEdit} title="Save">✓</button>
            {/* Cancel edit */}
            <button className="icon-btn" onClick={handleCancelEdit} title="Cancel">✕</button>
          </>
        ) : (
          <>
            {/* Start editing */}
            <button
              className="icon-btn"
              onClick={() => setIsEditing(true)}
              title="Edit task"
            >
              ✎
            </button>
            {/* Delete task */}
            <button
              className="icon-btn delete"
              onClick={handleDelete}
              title="Delete task"
            >
              ✕
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
