import React from 'react';
import { TableRow, TableCell, Typography, CircularProgress, Box } from '@mui/material';
import { AlertCircle } from 'lucide-react';

export const EmptyState = ({ colSpan, message, isDark }) => {
  return (
    <TableRow>
      <TableCell colSpan={colSpan} align="center" sx={{ py: 8 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <AlertCircle size={48} color={isDark ? '#6b7280' : '#9ca3af'} />
          <Typography
            variant="body2"
            sx={{
              color: isDark ? '#9ca3af' : '#6b7280',
              fontSize: '14px',
            }}
          >
            {message || 'No data available'}
          </Typography>
        </Box>
      </TableCell>
    </TableRow>
  );
};

export const LoadingState = ({ colSpan, isDark }) => {
  return (
    <TableRow>
      <TableCell colSpan={colSpan} align="center" sx={{ py: 8 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <CircularProgress size={40} sx={{ color: '#6366f1' }} />
          <Typography
            variant="body2"
            sx={{
              color: isDark ? '#9ca3af' : '#6b7280',
              fontSize: '14px',
            }}
          >
            Loading...
          </Typography>
        </Box>
      </TableCell>
    </TableRow>
  );
};

export const ErrorState = ({ colSpan, error, isDark }) => {
  return (
    <TableRow>
      <TableCell colSpan={colSpan} align="center" sx={{ py: 8 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <AlertCircle size={48} color="#ef4444" />
          <Typography
            variant="body2"
            sx={{
              color: '#ef4444',
              fontSize: '14px',
            }}
          >
            {error}
          </Typography>
        </Box>
      </TableCell>
    </TableRow>
  );
};
