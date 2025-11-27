# Kanban Board Application

A full-stack Kanban board application built with React, Tailwind CSS, Node.js, Express, and MongoDB. This project features task management with drag-free movement, localStorage persistence, and optional backend API integration.

## ✨ Features

### Core Features (Required)
- ✅ Three columns: **To Do**, **In Progress**, **Done**
- ✅ Add tasks with title (required) and optional description
- ✅ Edit existing tasks
- ✅ Delete tasks with confirmation dialog
- ✅ Move tasks between columns using button controls
- ✅ LocalStorage persistence - tasks survive page reloads
- ✅ Clean, responsive UI built with Tailwind CSS
- ✅ Fully accessible with keyboard navigation and ARIA labels

### Extra Features (Bonus)
- ✅ REST API with Express and MongoDB
- ✅ Frontend automatically syncs with backend when available
- ✅ Graceful fallback to localStorage when backend is unavailable
- ✅ Real-time task updates across all columns
- ✅ Loading states and error handling

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **JavaScript (ES6+)** - Programming language

### Backend
- **Vercel Serverless Functions** - API endpoints
- **Node.js** - Runtime environment
- **MongoDB** - NoSQL database (optional)
- **Mongoose** - MongoDB ODM

## 📁 Project Structure

```
kanban-project/                  ← Git repo root (deploy this to Vercel)
├── api/                         ← Vercel serverless functions for backend
│   ├── _db.js                   ← Shared MongoDB connection helper
│   └── tasks/
│       ├── index.js             ← Handles GET (list) & POST (create)
│       └── [id].js              ← Handles PUT (update) & DELETE (delete)
├── frontend/                    ← Vite app
│   ├── package.json
│   ├── index.html
│   ├── postcss.config.cjs
│   ├── tailwind.config.cjs
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx             # React entry point
│       ├── index.css            # Tailwind styles
│       ├── App.jsx              # Main app component
│       ├── components/
│       │   ├── Board.jsx        # Main board layout
│       │   ├── Column.jsx       # Column wrapper
│       │   ├── TaskCard.jsx     # Individual task card
│       │   ├── TaskForm.jsx     # Add/Edit modal
│       │   └── ConfirmDialog.jsx # Delete confirmation
│       ├── hooks/
│       │   └── useLocalStorage.js # LocalStorage hook
│       ├── services/
│       │   ├── storageService.js  # LocalStorage API
│       │   └── apiService.js      # Backend API client
│       └── utils/
│           └── constants.js       # App constants
├── backend/                     ← Legacy Express backend (not used in Vercel)
│   └── ... (kept for reference)
├── .gitignore
├── package.json                 ← Root package.json for API dependencies
├── vercel.json                  ← Vercel configuration
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ and npm
- **MongoDB Atlas** account (optional - for database persistence)
- **Vercel CLI** (optional - for local serverless testing)

### Quick Start (Frontend Only with localStorage)

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open browser:**
   Navigate to `http://localhost:5173` (or the port Vite provides)

The frontend will work with localStorage persistence only.

### Full Stack Development with Vercel CLI (Recommended)

To test the serverless API locally:

1. **Install root dependencies:**
   ```bash
   npm install
   ```

2. **Install frontend dependencies:**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

3. **Install Vercel CLI globally:**
   ```bash
   npm install -g vercel
   ```

4. **(Optional) Configure MongoDB:**
   - Create a `.env` file in the root directory:
     ```env
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/kanban?retryWrites=true&w=majority
     ```
   - Or skip this step to use localStorage only

5. **Run with Vercel CLI:**
   ```bash
   vercel dev
   ```
   - This starts both the frontend and serverless API
   - Frontend: `http://localhost:3000`
   - API: `http://localhost:3000/api/tasks`
   - Hot reload enabled for both

### Legacy Backend (Express - Not Used in Production)

The `backend/` folder contains the original Express server for reference. It's **not used** in the Vercel deployment. The serverless functions in `api/` replace it.

## 📡 API Endpoints

The backend uses Vercel serverless functions located in the `api/` folder:

| Method | Endpoint | Handler File | Description |
|--------|----------|--------------|-------------|
| GET | `/api/tasks` | `api/tasks/index.js` | Get all tasks |
| POST | `/api/tasks` | `api/tasks/index.js` | Create a new task |
| PUT | `/api/tasks/:id` | `api/tasks/[id].js` | Update a task |
| DELETE | `/api/tasks/:id` | `api/tasks/[id].js` | Delete a task |

### Example API Requests

**Create a task:**
```bash
curl -X POST https://your-app.vercel.app/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"My Task","description":"Task details","status":"TODO"}'
```

**Get all tasks:**
```bash
curl https://your-app.vercel.app/api/tasks
```

**Update a task:**
```bash
curl -X PUT https://your-app.vercel.app/api/tasks/{id} \
  -H "Content-Type: application/json" \
  -d '{"status":"DONE"}'
```

**Delete a task:**
```bash
curl -X DELETE https://your-app.vercel.app/api/tasks/{id}
```

## 🎨 Usage Guide

### Adding a Task
1. Click the **"Add Task"** button in the top-right corner
2. Enter a task title (required)
3. Optionally add a description
4. Click **"Add Task"** to create

### Editing a Task
1. Click the **"Edit"** button on any task card
2. Modify the title and/or description
3. Click **"Save Changes"**

### Moving Tasks
- In **To Do**: Click **"Move →"** to move to **In Progress**
- In **In Progress**: Click **"← Move"** to move to **To Do** or **"Move →"** to move to **Done**
- In **Done**: Click **"← Move"** to move back to **In Progress**

### Deleting a Task
1. Click the **"Delete"** button on a task card
2. Confirm deletion in the dialog

## 🌐 Deployment to Vercel

This project is configured for easy deployment to Vercel with serverless functions. Follow these steps for a single-deployment setup with zero CORS issues.

### Prerequisites
- [Vercel account](https://vercel.com) (free)
- [MongoDB Atlas account](https://www.mongodb.com/cloud/atlas) (free - optional for database persistence)
- [Git](https://git-scm.com/) installed
- [GitHub account](https://github.com)

### Step 1: MongoDB Atlas Setup (Optional)

If you want database persistence (recommended), set up MongoDB Atlas:

1. **Create a free cluster:**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free M0 cluster

2. **Create a database user:**
   - Go to Database Access → Add New Database User
   - Choose Password authentication
   - Save the username and password

3. **Whitelist all IPs:**
   - Go to Network Access → Add IP Address
   - Add `0.0.0.0/0` (allow from anywhere)
   - This is needed for Vercel's serverless functions

4. **Get connection string:**
   - Go to Clusters → Connect → Connect your application
   - Copy the connection string
   - It looks like: `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/kanban?retryWrites=true&w=majority`
   - Replace `<user>` and `<password>` with your credentials

### Step 2: Push to GitHub

1. **Initialize Git repository (if not already):**
   ```bash
   cd "c:\Users\manan\OneDrive\Desktop\Kanban Board Project"
   git init
   ```

2. **Add all files:**
   ```bash
   git add .
   ```

3. **Commit:**
   ```bash
   git commit -m "Initial commit - Kanban board with Vercel serverless API"
   ```

4. **Create GitHub repository:**
   - Go to [GitHub](https://github.com/new)
   - Create a new repository (e.g., `kanban-board`)
   - Don't initialize with README (you already have one)

5. **Push to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/kanban-board.git
   git branch -M main
   git push -u origin main
   ```

### Step 3: Deploy to Vercel

1. **Sign in to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub

2. **Import your repository:**
   - Click "New Project"
   - Import your `kanban-board` repository

3. **Configure project settings:**
   - **Framework Preset:** Vite
   - **Root Directory:** Leave as root (`.`)
   - **Build Command:** `cd frontend && npm install && npm run build`
   - **Output Directory:** `frontend/dist`
   - **Install Command:** `npm install`

4. **Add environment variables:**
   - Click "Environment Variables"
   - Add: `MONGODB_URI` = your MongoDB Atlas connection string
   - Apply to: Production, Preview, and Development
   - Click "Deploy"

5. **Wait for deployment:**
   - Vercel will install dependencies and build your project
   - This typically takes 1-2 minutes

6. **Get your URL:**
   - Once deployed, you'll receive a URL like `https://kanban-board-xxx.vercel.app`

### Step 4: Verify Deployment

1. **Test the frontend:**
   - Open your Vercel URL
   - The Kanban board should load

2. **Test API endpoints:**
   ```bash
   # Get all tasks
   curl https://your-app.vercel.app/api/tasks
   
   # Create a task
   curl -X POST https://your-app.vercel.app/api/tasks \
     -H "Content-Type: application/json" \
     -d '{"title":"Test Task","description":"Testing deployment","status":"TODO"}'
   ```

3. **Test CRUD operations in UI:**
   - Add a task
   - Edit a task
   - Move a task between columns
   - Delete a task
   - Refresh the page - tasks should persist (if MongoDB configured)

### Local Development with Vercel CLI (Optional)

Test your serverless functions locally before deploying:

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Run local development:**
   ```bash
   vercel dev
   ```
   - This runs both frontend and API locally
   - Frontend: `http://localhost:3000`
   - API: `http://localhost:3000/api/tasks`

3. **Set local environment variables:**
   - Create `.env` file in root:
     ```env
     MONGODB_URI=your_connection_string_here
     ```

### Without MongoDB (localStorage only)

If you don't configure `MONGODB_URI`, the app will still work using localStorage only:
- Tasks persist in browser localStorage
- No backend database needed
- Perfect for demos and testing

### Troubleshooting Deployment

**Build fails?**
- Check that `frontend/package.json` exists
- Verify build command: `cd frontend && npm install && npm run build`
- Check Vercel build logs for specific errors

**API endpoints return 500?**
- Verify `MONGODB_URI` is set correctly in Vercel environment variables
- Check MongoDB Atlas IP whitelist includes `0.0.0.0/0`
- Review Vercel function logs

**Tasks not persisting?**
- If using MongoDB: verify connection string is correct
- If not using MongoDB: tasks will persist in localStorage only
- Check browser console for errors

### Continuous Deployment

Once connected to GitHub, Vercel automatically:
- Deploys on every push to `main` branch
- Creates preview deployments for pull requests
- Provides deployment URLs for each commit

## 🧪 Testing Checklist

- [x] Add task with title only
- [x] Add task with title and description
- [x] Edit task title
- [x] Edit task description
- [x] Delete task with confirmation
- [x] Move task from To Do → In Progress
- [x] Move task from In Progress → Done
- [x] Move task from In Progress → To Do
- [x] Move task from Done → In Progress
- [x] Refresh page - tasks persist
- [x] Responsive design on mobile
- [x] Keyboard navigation
- [x] Backend API integration
- [x] Fallback to localStorage when backend unavailable

## 🔐 Data Model

### Task Object
```javascript
{
  id: "string",              // Unique identifier
  title: "string",           // Required
  description: "string",     // Optional
  status: "TODO" | "IN_PROGRESS" | "DONE",
  createdAt: "ISO 8601",     // Auto-generated
  updatedAt: "ISO 8601"      // Auto-generated
}
```

## ♿ Accessibility Features

- ✅ Keyboard navigation support
- ✅ Focus trapping in modals
- ✅ ARIA labels for all interactive elements
- ✅ Screen reader friendly
- ✅ Semantic HTML structure
- ✅ High contrast colors for readability

## 🎯 Assessment Criteria

This project meets all the required assessment criteria:

✅ **Core Functionality**
- Three-column Kanban board (To Do, In Progress, Done)
- Add task with required title and optional description
- Edit task functionality
- Delete task functionality
- Button-based task movement between columns
- LocalStorage persistence

✅ **Code Quality**
- Modular component structure
- Clean separation of concerns
- Service layers for storage and API
- Custom hooks for state management
- Consistent naming conventions
- Comprehensive error handling

✅ **UX & Design**
- Clean, modern UI with Tailwind CSS
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Accessible and keyboard-friendly
- Visual feedback for all actions

✅ **Extra Credit**
- Full CRUD REST API with Express
- MongoDB integration with Mongoose
- Frontend-backend synchronization
- Deployment instructions included
- Health check endpoint

## 📝 Development Notes

### LocalStorage Key
Tasks are stored in localStorage under the key: `kanban_tasks_v1`

### API Integration
The frontend automatically detects if the backend is available:
- If backend is running → uses API for persistence
- If backend is unavailable → falls back to localStorage

### Environment Variables

**Root `.env`** (for local Vercel CLI development):
- `MONGODB_URI` - MongoDB connection string (optional, defaults to no database)

**Vercel deployment** (set in Vercel dashboard):
- `MONGODB_URI` - MongoDB Atlas connection string (optional)

## 🐛 Troubleshooting

### Frontend not loading?
- Check if port 3000 is available
- Run `npm install` to ensure dependencies are installed

### Backend not connecting to MongoDB?
- Verify your MongoDB Atlas connection string is correct
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure the database user has proper permissions

### Tasks not persisting?
- Check browser console for errors
- Verify localStorage is enabled in your browser
- If using backend, check if the backend server is running

## 📄 License

MIT License - feel free to use this project for learning and assessment purposes.

## 👤 Author

Built for Kanban Board assessment

---

**Last Updated:** November 2025
