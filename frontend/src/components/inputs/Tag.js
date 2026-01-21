import React from 'react';
import { Box } from '@mui/material';
import { X } from 'lucide-react';

export const Tag = ({
  label,
  onRemove,
  variant = 'gray',
  disabled = false,
  theme = 'light'
}) => {
  const getTagStyles = () => {
    const baseStyles = {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
      padding: '2px 10px',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: 500,
      lineHeight: '20px',
      transition: 'all 0.2s',
    };

    if (disabled) {
      if (theme === 'dark') {
        return { ...baseStyles, backgroundColor: '#1F2937', border: '1px solid #374151', color: '#9CA3AF' };
      }
      return { ...baseStyles, backgroundColor: '#F8FAFC', border: '1px solid #E4E4E7', color: '#9CA3AF' };
    }

    if (variant === 'primary') {
      if (theme === 'dark') {
        return { ...baseStyles, background: 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)', color: '#FFF' };
      }
      return { ...baseStyles, backgroundColor: '#FEE2E2', border: '1px solid #F5E6E5', color: '#FF1A8C' };
    }

    if (variant === 'danger') {
      if (theme === 'dark') {
        return { ...baseStyles, backgroundColor: '#EF4444', color: '#FFF' };
      }
      return { ...baseStyles, backgroundColor: '#FEF2F2', color: '#DC2626' };
    }

    if (theme === 'dark') {
      return { ...baseStyles, backgroundColor: '#323539', color: '#F9F9F9' };
    }

    return { ...baseStyles, backgroundColor: 'white', color: '#323539' };
  };

  const getIconColor = () => {
    if (disabled) {
      return theme === 'dark' ? '#979AA0' : '#858C95';
    }

    if (variant === 'danger') {
      return theme === 'dark' ? '#FFF' : '#DC2626';
    }

    if (variant === 'primary') {
      return theme === 'dark' ? '#FFF' : '#FF1A8C';
    }

    return theme === 'dark' ? '#F9F9F9' : '#323539';
  };

  return (
    <Box sx={getTagStyles()}>
      <Box component="span">{label}</Box>
      {onRemove && (
        <Box
          component="button"
          onClick={onRemove}
          disabled={disabled}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: disabled ? 'not-allowed' : 'pointer',
            '&:hover:not(:disabled)': { opacity: 0.8 },
          }}
        >
          <X size={12} strokeWidth={1.33} color={getIconColor()} />
        </Box>
      )}
    </Box>
  );
};

export default Tag;
