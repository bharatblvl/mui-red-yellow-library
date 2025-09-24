import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  TableSortLabel,
} from '@mui/material';
import { ThemeProvider } from '../ThemeProvider';

export const RyDataGrid = ({ 
  columns = [], 
  rows = [], 
  page = 0,
  rowsPerPage = 10,
  onPageChange,
  onRowsPerPageChange,
  sortable = false,
  ...props 
}) => {
  return (
    <ThemeProvider>
      <TableContainer component={Paper} {...props}>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.field}>
                  {sortable ? (
                    <TableSortLabel>
                      {column.headerName}
                    </TableSortLabel>
                  ) : (
                    column.headerName
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, index) => (
              <TableRow key={index}>
                {columns.map((column) => (
                  <TableCell key={column.field}>
                    {row[column.field]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {onPageChange && (
          <TablePagination
            component="div"
            count={rows.length}
            page={page}
            onPageChange={onPageChange}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={onRowsPerPageChange}
          />
        )}
      </TableContainer>
    </ThemeProvider>
  );
};