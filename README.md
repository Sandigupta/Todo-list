# Minimal To-Do List Application

A responsive, single-page application (SPA) for managing daily tasks. Built with **Vue.js 3** and **JSON Server**, featuring a premium minimalist design, task persistence, and real-time updates.

## 🚀 Features

- **Task Management**: Create, read, update, and delete (CRUD) tasks.
- **Inline Editing**: Double-click any task to edit its title instantly.
- **Categorization**: Tasks are automatically sorted into "Pending" and "Completed" sections.
- **Persistence**: Data is saved to `db.json` and persists across browser sessions.
- **Responsive Design**: Mobile-friendly interface with a clean Black/White/Grey theme and Green/Red status accents.
- **Creation API**: Tracks and displays the creation date of each task.

## 🛠️ Technology Stack

- **Frontend**: 
  - Vue.js 3 (Composition API, Script Setup)
  - Vite (Build Tool)
  - CSS3 (Variables, Scoped Styles)
  - Axios (HTTP Client)
- **Backend**:
  - JSON Server (REST API Mock)
  - `db.json` (Flat-file database)

## 📂 Project Structure

The project is divided into two main directories:

```
aptcoder-frontend/
├── client/         # Frontend Vue.js Application
│   ├── src/        # Source code (Components, Services, Assets)
│   ├── .env        # Environment variables
│   └── ...
└── server/         # Backend JSON Server
    ├── db.json     # Database file
    └── ...
```

## 🏁 Getting Started

### Prerequisites
- Node.js (v14+ recommended)
- npm (Node Package Manager)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd aptcoder-frontend
   ```

2. **Install Backend Dependencies**:
   ```bash
   cd server
   npm install
   ```

3. **Install Frontend Dependencies**:
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Setup**:
   - Navigate to `client/` and create a `.env` file based on `.env.example`.
   ```bash
   cp .env.example .env
   ```

### ▶️ Running the Application

You need to run **both** the backend and frontend servers simultaneously (in separate terminal windows).

**1. Start the Backend Server (Port 3000)**
```bash
cd server
npm start
```
*Runs at: `http://localhost:3000`*

**2. Start the Frontend Application (Port 5173)**
```bash
cd client
npm run dev
```
*Runs at: `http://localhost:5173`*

Open your browser and navigate to `http://localhost:5173` to use the app.

## 📡 API Endpoints

The backend provides the following RESTful endpoints:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/todos` | Fetch all tasks |
| `POST` | `/todos` | Create a new task |
| `PATCH` | `/todos/:id` | Update a task (title or completion status) |
| `DELETE` | `/todos/:id` | Delete a task |
| `GET` | `/todos?completed=true` | Filter by completion status |

## ❓ Troubleshooting

**Error: `EADDRINUSE: address already in use ::1:3000`**
This means the backend port (3000) is currently held by another process. To fix this:
1. Stop any running terminal processes (Ctrl+C).
2. If the error persists, find and kill the process using port 3000, or restart your machine.
