// ============================================================
// components/TaskList.jsx - Renders grouped incomplete/completed tasks
// ============================================================

import TaskItem from './TaskItem';

const TaskList = ({ tasks, filter, onToggleComplete, onEdit, onDelete }) => {
  // Split tasks into two groups
  const incomplete = tasks.filter((t) => !t.completed);
  const completed  = tasks.filter((t) => t.completed);

  // Filter tasks based on active filter
  const showIncomplete = filter === 'all' || filter === 'incomplete';
  const showCompleted  = filter === 'all' || filter === 'completed';

  // Determine visible tasks based on filter
  const visibleIncomplete = showIncomplete ? incomplete : [];
  const visibleCompleted  = showCompleted  ? completed  : [];

  const totalVisible = visibleIncomplete.length + visibleCompleted.length;

  if (totalVisible === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">◌</div>
        <p>
          {filter === 'completed'  ? 'No completed tasks yet.' :
           filter === 'incomplete' ? 'No pending tasks. Great work!' :
                                    'No tasks yet — add one above!'}
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Incomplete Tasks Section */}
      {showIncomplete && visibleIncomplete.length > 0 && (
        <>
          <div className="section-label">
            Pending · {visibleIncomplete.length}
          </div>
          <div className="task-list">
            {visibleIncomplete.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onToggleComplete={onToggleComplete}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </>
      )}

      {/* Completed Tasks Section */}
      {showCompleted && visibleCompleted.length > 0 && (
        <>
          <div className="section-label">
            Done · {visibleCompleted.length}
          </div>
          <div className="task-list">
            {visibleCompleted.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onToggleComplete={onToggleComplete}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
};

export default TaskList;
