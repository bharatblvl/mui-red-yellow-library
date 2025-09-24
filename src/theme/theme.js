import { createTheme } from '@mui/material/styles';

export const redYellowTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#d32f2f', // Red
      light: '#ff6659',
      dark: '#9a0007',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#fbc02d', // Yellow
      light: '#fff263',
      dark: '#c49000',
      contrastText: '#000000',
    },
    error: {
      main: '#f44336',
      light: '#e57373',
      dark: '#d32f2f',
    },
    warning: {
      main: '#ff9800',
      light: '#ffb74d',
      dark: '#f57c00',
    },
    info: {
      main: '#2196f3',
      light: '#64b5f6',
      dark: '#1976d2',
    },
    success: {
      main: '#4caf50',
      light: '#81c784',
      dark: '#388e3c',
    },
    background: {
      default: '#fafafa',
      paper: '#ffffff',
    },
    text: {
      primary: 'rgba(0, 0, 0, 0.87)',
      secondary: 'rgba(0, 0, 0, 0.6)',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 500,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 500,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 500,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 500,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          fontWeight: 500,
        },
        containedPrimary: {
          background: 'linear-gradient(45deg, #d32f2f 30%, #ff5722 90%)',
          boxShadow: '0 3px 5px 2px rgba(211, 47, 47, .3)',
          '&:hover': {
            background: 'linear-gradient(45deg, #b71c1c 30%, #e64a19 90%)',
          },
        },
        containedSecondary: {
          background: 'linear-gradient(45deg, #fbc02d 30%, #ffeb3b 90%)',
          boxShadow: '0 3px 5px 2px rgba(251, 192, 45, .3)',
          color: '#000',
          '&:hover': {
            background: 'linear-gradient(45deg, #f57f17 30%, #fdd835 90%)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            '&:hover fieldset': {
              borderColor: '#d32f2f',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#d32f2f',
              borderWidth: 2,
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
        colorPrimary: {
          background: 'linear-gradient(45deg, #d32f2f 30%, #ff5722 90%)',
          color: '#fff',
        },
        colorSecondary: {
          background: 'linear-gradient(45deg, #fbc02d 30%, #ffeb3b 90%)',
          color: '#000',
        },
      },
    },
  },
});