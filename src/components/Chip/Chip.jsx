import React from 'react';
import { Chip as MuiChip } from '@mui/material';
import { ThemeProvider } from '../ThemeProvider';

export const RyChip = ({ ...props }) => {
  return (
    <ThemeProvider>
      <MuiChip {...props} />
    </ThemeProvider>
  );
};