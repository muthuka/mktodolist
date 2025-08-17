import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import App from './App';

const theme = createTheme({
  palette: {
    primary: {
      main: '#ff9800', // Orange
      light: '#ffb74d',
      dark: '#f57c00',
      contrastText: '#fff',
    },
    secondary: {
      main: '#ff5722', // Deep Orange
      light: '#ff8a50',
      dark: '#d84315',
      contrastText: '#fff',
    },
    background: {
      default: '#fff8e1', // Light orange background
      paper: '#ffffff',
    },
    text: {
      primary: '#424242',
      secondary: '#757575',
    },
    action: {
      hover: '#ffecb3',
      selected: '#ffe0b2',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(45deg, #ff9800 30%, #ff5722 90%)',
        },
      },
    },
    MuiFab: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(45deg, #ff9800 30%, #ff5722 90%)',
          '&:hover': {
            background: 'linear-gradient(45deg, #f57c00 30%, #d84315 90%)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #ffe0b2',
          '&:hover': {
            border: '1px solid #ffb74d',
            boxShadow: '0 4px 8px rgba(255, 152, 0, 0.2)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          '&.MuiChip-colorPrimary': {
            backgroundColor: '#ff9800',
            color: '#fff',
          },
          '&.MuiChip-colorSecondary': {
            backgroundColor: '#ff5722',
            color: '#fff',
          },
        },
      },
    },
  },
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
