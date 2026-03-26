// ============================================================
// components/TaskInput.jsx - Add new task form
// ============================================================

import { useState } from 'react';

const TaskInput = ({ onAddTask, loading }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');

  // Handle form submission
  const handleSubmit = async () => {
    const trimmed = title.trim();
    if (!trimmed) return; // Prevent empty submissions

    await onAddTask({ title: trimmed, priority });

    // Reset form after successful add
    setTitle('');
    setPriority('Medium');
  };

  // Allow pressing Enter to submit
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="task-input-wrapper">
      <div className="task-input-row">
        {/* Task title field */}
        <input
          className="task-input-field"
          type="text"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={200}
          disabled={loading}
        />

        {/* Priority dropdown */}
        <select
          className="priority-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          disabled={loading}
        >
          <option value="High">🔴 High</option>
          <option value="Medium">🟡 Medium</option>
          <option value="Low">🟢 Low</option>
        </select>

        {/* Submit button */}
        <button
          className="add-btn"
          onClick={handleSubmit}
          disabled={loading || !title.trim()}
        >
          {loading ? '...' : '+ Add Task'}
        </button>
      </div>
    </div>
  );
};

export default TaskInput;
