# Task Manager Dashboard

A full-stack task management application built for internship assessment.

## Tech Stack
- **Frontend**: React (Vite), Axios, Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: SQLite (better-sqlite3)
- **Security**: Helmet, CORS, Basic Auth

## Features
- ✅ Task CRUD operations with validation
- ✅ Pagination (5 items per page) and search filtering
- ✅ Audit logging for all operations
- ✅ Basic Authentication protection
- ✅ Input sanitization and security
- ✅ Responsive UI with Tasks and Audit Logs pages

## Quick Start

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Authentication
- **Username**: admin
- **Password**: password123

## API Endpoints
- `GET /api/tasks?q=<search>&page=<page>` - Get tasks with pagination/search
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/logs` - Get audit logs

## Example API Calls
```bash
# Get tasks (with auth)
curl -u admin:password123 http://localhost:3001/api/tasks

# Create task
curl -u admin:password123 -X POST http://localhost:3001/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","description":"Test description"}'

# Search tasks
curl -u admin:password123 "http://localhost:3001/api/tasks?q=test&page=1"
```

## Project Structure
```
/backend - Express server with SQLite
/frontend - React application
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001