import React from 'react';
import { Card as MuiCard } from '@mui/material';
import { ThemeProvider } from '../ThemeProvider';

export const RyCard = ({ children, ...props }) => {
  return (
    <ThemeProvider>
      <MuiCard {...props}>{children}</MuiCard>
    </ThemeProvider>
  );
};