import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Snackbar,
  Alert,
  AppBar,
  Toolbar,
  Fab,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import { todoAPI } from './services/api';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await todoAPI.getAll();
      setTodos(response.data);
    } catch (err) {
      setError('Failed to fetch todos. Please try again.');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTodo = async (todoData) => {
    try {
      const response = await todoAPI.create(todoData);
      setTodos(prev => [response.data, ...prev]);
      showSnackbar('Todo created successfully!', 'success');
    } catch (err) {
      showSnackbar('Failed to create todo. Please try again.', 'error');
      console.error('Error creating todo:', err);
    }
  };

  const handleUpdateTodo = async (todoData) => {
    try {
      const response = await todoAPI.update(editingTodo.id, todoData);
      setTodos(prev => 
        prev.map(todo => 
          todo.id === editingTodo.id ? response.data : todo
        )
      );
      showSnackbar('Todo updated successfully!', 'success');
    } catch (err) {
      showSnackbar('Failed to update todo. Please try again.', 'error');
      console.error('Error updating todo:', err);
    }
  };

  const handleToggleTodo = async (id) => {
    try {
      const response = await todoAPI.toggle(id);
      setTodos(prev => 
        prev.map(todo => 
          todo.id === id ? response.data : todo
        )
      );
      const action = response.data.completed ? 'completed' : 'marked as pending';
      showSnackbar(`Todo ${action}!`, 'success');
    } catch (err) {
      showSnackbar('Failed to update todo status. Please try again.', 'error');
      console.error('Error toggling todo:', err);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await todoAPI.delete(id);
      setTodos(prev => prev.filter(todo => todo.id !== id));
      showSnackbar('Todo deleted successfully!', 'success');
    } catch (err) {
      showSnackbar('Failed to delete todo. Please try again.', 'error');
      console.error('Error deleting todo:', err);
    }
  };

  const handleEditTodo = (todo) => {
    setEditingTodo(todo);
    setFormOpen(true);
  };

  const handleFormSubmit = (todoData) => {
    if (editingTodo) {
      handleUpdateTodo(todoData);
    } else {
      handleCreateTodo(todoData);
    }
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditingTodo(null);
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };

  const handleSnackbarClose = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" elevation={2}>
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
              🍊 MK To do
            </Typography>
          </Toolbar>
        </AppBar>

        <Container maxWidth="md" sx={{ py: 4 }}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ color: 'primary.main', fontWeight: 'bold' }}>
              🍊 My Todo List
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Organize your tasks and stay productive with our orange-themed interface
            </Typography>
          </Box>

          <TodoList
            todos={todos}
            loading={loading}
            error={error}
            onToggle={handleToggleTodo}
            onEdit={handleEditTodo}
            onDelete={handleDeleteTodo}
          />

          {/* Floating Action Button */}
          <Fab
            color="primary"
            aria-label="add todo"
            sx={{
              position: 'fixed',
              bottom: 24,
              right: 24,
            }}
            onClick={() => setFormOpen(true)}
          >
            <AddIcon />
          </Fab>

          {/* Todo Form Dialog */}
          <TodoForm
            open={formOpen}
            onClose={handleFormClose}
            onSubmit={handleFormSubmit}
            todo={editingTodo}
            isEditing={!!editingTodo}
          />

          {/* Snackbar for notifications */}
          <Snackbar
            open={snackbar.open}
            autoHideDuration={4000}
            onClose={handleSnackbarClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          >
            <Alert
              onClose={handleSnackbarClose}
              severity={snackbar.severity}
              sx={{ width: '100%' }}
            >
              {snackbar.message}
            </Alert>
          </Snackbar>
        </Container>
      </Box>
    </LocalizationProvider>
  );
}

export default App;
