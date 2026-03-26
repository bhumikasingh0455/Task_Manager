// ============================================================
// controllers/taskController.js - Business logic for Task CRUD
// ============================================================

const Task = require('../models/Task');

// Priority sort order map (High → Medium → Low)
const PRIORITY_ORDER = { High: 1, Medium: 2, Low: 3 };

// ─── GET /tasks ───────────────────────────────────────────
// Returns all tasks sorted by priority (High first), then by createdAt
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });

    // Sort by priority order on the server
    const sorted = tasks.sort(
      (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
    );

    res.status(200).json({ success: true, tasks: sorted });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch tasks', error: error.message });
  }
};

// ─── POST /tasks ──────────────────────────────────────────
// Creates a new task
const createTask = async (req, res) => {
  try {
    const { title, priority } = req.body;

    // Validate required fields
    if (!title || title.trim() === '') {
      return res.status(400).json({ success: false, message: 'Task title is required' });
    }

    const newTask = await Task.create({
      title: title.trim(),
      priority: priority || 'Medium',
      completed: false,
    });

    res.status(201).json({ success: true, task: newTask });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create task', error: error.message });
  }
};

// ─── PUT /tasks/:id ───────────────────────────────────────
// Updates an existing task (title, completed status, priority)
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Sanitize title if being updated
    if (updates.title) {
      updates.title = updates.title.trim();
      if (updates.title === '') {
        return res.status(400).json({ success: false, message: 'Title cannot be empty' });
      }
    }

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true } // Return updated doc and run schema validations
    );

    if (!updatedTask) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.status(200).json({ success: true, task: updatedTask });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update task', error: error.message });
  }
};

// ─── DELETE /tasks/:id ────────────────────────────────────
// Deletes a task by ID
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.status(200).json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete task', error: error.message });
  }
};

module.exports = { getAllTasks, createTask, updateTask, deleteTask };
