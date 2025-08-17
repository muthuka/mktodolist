import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Checkbox,
  IconButton,
  Chip,
  Box,
  Tooltip,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';
import { format } from 'date-fns';

const TodoItem = ({ todo, onToggle, onEdit, onDelete }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'error'; // Keep red for high priority
      case 'medium':
        return 'primary'; // Use orange for medium priority
      case 'low':
        return 'secondary'; // Use deep orange for low priority
      default:
        return 'default';
    }
  };

  const getPriorityLabel = (priority) => {
    return priority.charAt(0).toUpperCase() + priority.slice(1);
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch (error) {
      return null;
    }
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date() && !todo.completed;
  };

  return (
    <Card 
      sx={{ 
        mb: 2,
        opacity: todo.completed ? 0.7 : 1,
        transition: 'all 0.3s ease',
        border: '1px solid #ffe0b2',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 4px 8px rgba(255, 152, 0, 0.2)',
          border: '1px solid #ffb74d',
        }
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
          <Checkbox
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            color="primary"
            sx={{ mt: 0.5 }}
          />
          
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography
              variant="h6"
              component="h3"
              sx={{
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? 'text.secondary' : 'text.primary',
                mb: 1,
                wordBreak: 'break-word',
              }}
            >
              {todo.title}
            </Typography>
            
            {todo.description && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  mb: 1,
                  wordBreak: 'break-word',
                }}
              >
                {todo.description}
              </Typography>
            )}
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              <Chip
                label={getPriorityLabel(todo.priority)}
                color={getPriorityColor(todo.priority)}
                size="small"
                variant="outlined"
              />
              
              {todo.dueDate && (
                <Chip
                  icon={<ScheduleIcon />}
                  label={formatDate(todo.dueDate)}
                  color={isOverdue(todo.dueDate) ? 'error' : 'default'}
                  size="small"
                  variant="outlined"
                />
              )}
              
              {todo.completed && (
                <Chip
                  label="Completed"
                  color="success"
                  size="small"
                />
              )}
            </Box>
          </Box>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Tooltip title="Edit Todo">
              <IconButton
                size="small"
                onClick={() => onEdit(todo)}
                color="primary"
                disabled={todo.completed}
              >
                <EditIcon />
              </IconButton>
            </Tooltip>
            
            <Tooltip title="Delete Todo">
              <IconButton
                size="small"
                onClick={() => onDelete(todo.id)}
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TodoItem;
