// ============================================================
// models/Task.js - Mongoose schema for a Task
// ============================================================

const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    // Task title/description
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },

    // Whether the task has been completed
    completed: {
      type: Boolean,
      default: false,
    },

    // Priority level - determines sort order and color coding
    priority: {
      type: String,
      enum: ['High', 'Medium', 'Low'],
      default: 'Medium',
    },

    // Auto-set creation timestamp
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    // Adds updatedAt timestamp automatically
    timestamps: { createdAt: false, updatedAt: true },
  }
);

module.exports = mongoose.model('Task', taskSchema);
