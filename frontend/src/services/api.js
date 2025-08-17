import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

// Todo API methods
export const todoAPI = {
  // Get all todos
  getAll: () => api.get('/todos'),
  
  // Get single todo
  getById: (id) => api.get(`/todos/${id}`),
  
  // Create new todo
  create: (todoData) => api.post('/todos', todoData),
  
  // Update todo
  update: (id, todoData) => api.put(`/todos/${id}`, todoData),
  
  // Delete todo
  delete: (id) => api.delete(`/todos/${id}`),
  
  // Toggle todo completion
  toggle: (id) => api.patch(`/todos/${id}/toggle`),
};

export default api;
