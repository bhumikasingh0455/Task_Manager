# ✅ Full-Stack Todo App
### React · Express · MongoDB Atlas

A production-quality, beginner-friendly task management app with priorities, filters, inline editing, and smooth animations.

---

## 📁 Project Structure

```
todo-app/
│
├── backend/                    ← Express + MongoDB API
│   ├── controllers/
│   │   └── taskController.js   ← CRUD logic for tasks
│   ├── models/
│   │   └── Task.js             ← Mongoose schema
│   ├── routes/
│   │   └── taskRoutes.js       ← API route definitions
│   ├── .env                    ← Environment variables (MongoDB URI, PORT)
│   ├── package.json
│   └── server.js               ← Express app entry point
│
└── frontend/                   ← React app
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── FilterBar.jsx   ← All / Incomplete / Completed tabs
    │   │   ├── TaskInput.jsx   ← Add new task form
    │   │   ├── TaskItem.jsx    ← Individual task with edit/delete
    │   │   └── TaskList.jsx    ← Grouped task renderer
    │   ├── services/
    │   │   └── api.js          ← Axios API service layer
    │   ├── styles/
    │   │   └── index.css       ← All global styles
    │   ├── App.jsx             ← Root component with state management
    │   └── index.js            ← React entry point
    ├── .env                    ← REACT_APP_API_URL
    └── package.json
```

---

## 🚀 Step-by-Step Setup

### Prerequisites
- Node.js v18+ installed → https://nodejs.org
- A free MongoDB Atlas account → https://cloud.mongodb.com

---

### Step 1 — Set Up MongoDB Atlas

1. Go to https://cloud.mongodb.com and sign in / create a free account
2. Click **"Build a Database"** → choose **Free (M0)** tier
3. Choose a cloud provider & region, click **Create**
4. Set a username & password (save these!)
5. Under **Network Access**, click **"Add IP Address"** → choose **"Allow access from anywhere"** (for dev)
6. Once created, click **Connect** → **Compass** or **Drivers** → copy the connection string

   It looks like:
   ```
   mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

---

### Step 2 — Configure the Backend

```bash
cd todo-app/backend
```

Open `.env` and replace the placeholder:
```env
MONGODB_URI=mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/todoapp?retryWrites=true&w=majority
PORT=5000
```

Install dependencies:
```bash
npm install
```

Start the backend server:
```bash
npm run dev     # with auto-restart (nodemon)
# or
npm start       # standard node
```

You should see:
```
✅ Connected to MongoDB Atlas
🚀 Server running on http://localhost:5000
```

Test it:
```
GET http://localhost:5000/         → { "message": "✅ Todo API is running!" }
GET http://localhost:5000/tasks    → { "success": true, "tasks": [] }
```

---

### Step 3 — Configure the Frontend

Open a new terminal:

```bash
cd todo-app/frontend
```

Confirm `.env` has:
```env
REACT_APP_API_URL=http://localhost:5000
```

Install dependencies:
```bash
npm install
```

Start the React app:
```bash
npm start
```

The app opens at → **http://localhost:3000** 🎉

---

## 🔌 API Reference

| Method | Endpoint       | Body                              | Description            |
|--------|----------------|-----------------------------------|------------------------|
| GET    | `/tasks`       | —                                 | Fetch all tasks        |
| POST   | `/tasks`       | `{ title, priority }`             | Create a new task      |
| PUT    | `/tasks/:id`   | `{ title?, priority?, completed?}`| Update a task          |
| DELETE | `/tasks/:id`   | —                                 | Delete a task          |

### Example POST Request
```json
POST /tasks
{
  "title": "Build the frontend",
  "priority": "High"
}
```

### Example Response
```json
{
  "success": true,
  "task": {
    "_id": "65a1b2c3d4e5f6a7b8c9d0e1",
    "title": "Build the frontend",
    "completed": false,
    "priority": "High",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

## ✨ Features

| Feature | Details |
|---|---|
| Add tasks | Title + priority (High/Medium/Low) |
| Toggle complete | Checkbox with visual strikethrough |
| Edit inline | Click ✎ to edit title & priority |
| Delete | Click ✕ with slide-out animation |
| Filter | All · Incomplete · Completed tabs |
| Priority sort | High → Medium → Low automatically |
| Priority colors | Red · Yellow · Green left border |
| Stats bar | Total · High priority · Completed counts |
| Animations | Slide-in on add, slide-out on delete |
| Optimistic UI | Updates instantly, rolls back on error |
| Responsive | Works on mobile and desktop |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, functional hooks |
| Styling | Custom CSS, Google Fonts (Syne + DM Sans) |
| HTTP client | Axios |
| Backend | Node.js + Express 4 |
| Database | MongoDB Atlas (cloud) via Mongoose |
| Dev tools | nodemon (auto-restart backend) |

---

## 🐛 Troubleshooting

**"Failed to load tasks" error in browser**
→ Make sure your backend is running on port 5000

**MongoDB connection error on backend**
→ Double-check your `.env` URI — username/password must be URL-encoded if they contain special characters

**CORS error in browser console**
→ The backend already includes `cors()` middleware, make sure you didn't remove it

**Port already in use**
→ Change `PORT=5000` in backend `.env` and update `REACT_APP_API_URL` in frontend `.env`

---

## 📦 Production Deployment Tips

- **Backend**: Deploy to Railway, Render, or Fly.io — set `MONGODB_URI` as an environment variable
- **Frontend**: Run `npm run build` then deploy the `/build` folder to Vercel or Netlify
- Update `REACT_APP_API_URL` in frontend `.env` to your deployed backend URL before building
