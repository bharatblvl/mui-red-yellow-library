import React from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { redYellowTheme } from '../../theme/theme';

export const ThemeProvider = ({ children }) => {
  return (
    <MuiThemeProvider theme={redYellowTheme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
};