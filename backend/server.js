// ============================================================
// server.js - Main Express server entry point
// ============================================================

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────
app.use(cors()); // Allow cross-origin requests from React frontend
app.use(express.json()); // Parse incoming JSON request bodies

// ─── Routes ──────────────────────────────────────────────
app.use('/tasks', taskRoutes);

// ─── Health Check Route ───────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: '✅ Todo API is running!' });
});

// ─── Connect to MongoDB Atlas & Start Server ──────────────
mongoose
  .connect("mongodb://localhost:27017/todo-app")
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
