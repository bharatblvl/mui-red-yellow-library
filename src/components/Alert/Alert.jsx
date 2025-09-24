import React from 'react';
import { Alert as MuiAlert, AlertTitle, Snackbar } from '@mui/material';
import { ThemeProvider } from '../ThemeProvider';

export const RyAlert = ({ 
  open = true,
  onClose,
  severity = 'info', 
  title, 
  children,
  autoHideDuration,
  ...props 
}) => {
  return (
    <ThemeProvider>
      {autoHideDuration && onClose ? (
        <Snackbar
          open={open}
          autoHideDuration={autoHideDuration}
          onClose={onClose}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <MuiAlert severity={severity} onClose={onClose} {...props}>
            {title && <AlertTitle>{title}</AlertTitle>}
            {children}
          </MuiAlert>
        </Snackbar>
      ) : (
        <MuiAlert severity={severity} {...props}>
          {title && <AlertTitle>{title}</AlertTitle>}
          {children}
        </MuiAlert>
      )}
    </ThemeProvider>
  );
};