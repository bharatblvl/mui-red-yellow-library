import React from 'react';
import {
  FormControl,
  InputLabel,
  Select as MuiSelect,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { ThemeProvider } from '../ThemeProvider';

export const RySelect = ({ 
  label, 
  value, 
  onChange, 
  options = [], 
  helperText, 
  error = false,
  fullWidth = true,
  ...props 
}) => {
  return (
    <ThemeProvider>
      <FormControl fullWidth={fullWidth} error={error}>
        {label && <InputLabel>{label}</InputLabel>}
        <MuiSelect
          value={value}
          onChange={onChange}
          label={label}
          {...props}
        >
          {options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </MuiSelect>
        {helperText && <FormHelperText>{helperText}</FormHelperText>}
      </FormControl>
    </ThemeProvider>
  );
};