import { useTheme } from '@mui/material';
import { useMemo } from 'react';

export const useTableTheme = (variant = 'default', density = 'standard') => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const variantStyles = useMemo(() => {
    const baseStyles = {
      container: {
        border: isDark ? '1px solid #383D43' : '1px solid #E5E5E7',
        borderRadius: '8px',
        backgroundColor: isDark ? '#323539' : '#FFFFFF',
      },
      header: {
        backgroundColor: isDark ? '#2B2D2F' : '#E5E5E7',
        color: isDark ? '#f3f4f6' : '#323539',
        fontWeight: 700,
        fontSize: '12px',
        borderBottom: isDark ? '1px solid #383D43' : 'none',
      },
      row: {
        backgroundColor: isDark ? '#323539' : '#FFFFFF',
        color: isDark ? '#f3f4f6' : 'rgba(0,0,0,0.5)',
        borderBottom: isDark ? '1px solid #383D43' : '1px solid rgba(0,0,0,0.10)',
        hover: {
          backgroundColor: isDark ? '#383D43' : '#f9fafb',
        },
      },
      cell: {
        padding: '12px 16px',
        fontSize: '12px',
        color: isDark ? '#d1d5db' : 'rgba(0,0,0,0.5)',
        backgroundColor: isDark ? '#323539' : '#FFFFFF',
      },
    };

    switch (variant) {
      case 'compact':
        return {
          ...baseStyles,
          cell: {
            ...baseStyles.cell,
            padding: '8px 12px',
            fontSize: '12px',
          },
        };

      case 'comfortable':
        return {
          ...baseStyles,
          cell: {
            ...baseStyles.cell,
            padding: '16px 20px',
            fontSize: '14px',
          },
        };

      default:
        return baseStyles;
    }
  }, [variant, isDark]);

  const densityStyles = useMemo(() => {
    switch (density) {
      case 'compact':
        return {
          header: { padding: '8px 12px' },
          cell: { padding: '6px 12px' },
          fontSize: '12px',
        };

      case 'comfortable':
        return {
          header: { padding: '16px 20px' },
          cell: { padding: '14px 20px' },
          fontSize: '14px',
        };

      default:
        return {
          header: { padding: '12px 16px' },
          cell: { padding: '12px 16px' },
          fontSize: '13px',
        };
    }
  }, [density]);

  return {
    variantStyles,
    densityStyles,
    isDark,
  };
};

export default useTableTheme;
