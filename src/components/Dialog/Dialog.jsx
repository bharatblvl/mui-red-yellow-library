import React from 'react';
import {
  Dialog as MuiDialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { ThemeProvider } from '../ThemeProvider';

export const RyDialog = ({ 
  open, 
  onClose, 
  title, 
  children, 
  actions, 
  maxWidth = 'sm',
  fullWidth = true,
  ...props 
}) => {
  return (
    <ThemeProvider>
      <MuiDialog
        open={open}
        onClose={onClose}
        maxWidth={maxWidth}
        fullWidth={fullWidth}
        {...props}
      >
        {title && (
          <DialogTitle>
            {title}
            {onClose && (
              <IconButton
                aria-label="close"
                onClick={onClose}
                sx={{
                  position: 'absolute',
                  right: 8,
                  top: 8,
                  color: (theme) => theme.palette.grey[500],
                }}
              >
                <CloseIcon />
              </IconButton>
            )}
          </DialogTitle>
        )}
        <DialogContent>
          {children}
        </DialogContent>
        {actions && (
          <DialogActions>
            {actions}
          </DialogActions>
        )}
      </MuiDialog>
    </ThemeProvider>
  );
};