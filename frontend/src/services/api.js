import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

// Create axios instance with Basic Auth
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Authorization': 'Basic ' + btoa('admin:password123'),
    'Content-Type': 'application/json'
  }
});

// Task API functions
export const taskAPI = {
  // Get all tasks with pagination and search
  getTasks: (page = 1, search = '') => {
    const params = new URLSearchParams();
    params.append('page', page);
    if (search) params.append('q', search);
    
    return api.get(`/tasks?${params.toString()}`);
  },

  // Create new task
  createTask: (taskData) => {
    return api.post('/tasks', taskData);
  },

  // Update existing task
  updateTask: (id, taskData) => {
    return api.put(`/tasks/${id}`, taskData);
  },

  // Delete task
  deleteTask: (id) => {
    return api.delete(`/tasks/${id}`);
  }
};

// Logs API functions
export const logsAPI = {
  // Get all audit logs
  getLogs: () => {
    return api.get('/logs');
  }
};

export default api;