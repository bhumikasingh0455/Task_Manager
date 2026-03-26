// ============================================================
// services/api.js - Axios API service for all task operations
// ============================================================

import axios from 'axios';

// Base API URL from environment variable
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  headers: { 'Content-Type': 'application/json' },
});

// ─── Fetch all tasks ──────────────────────────────────────
export const fetchTasks = () => API.get('/tasks');

// ─── Create a new task ────────────────────────────────────
export const createTask = (taskData) => API.post('/tasks', taskData);

// ─── Update a task (edit / toggle complete) ───────────────
export const updateTask = (id, updates) => API.put(`/tasks/${id}`, updates);

// ─── Delete a task ────────────────────────────────────────
export const deleteTask = (id) => API.delete(`/tasks/${id}`);
