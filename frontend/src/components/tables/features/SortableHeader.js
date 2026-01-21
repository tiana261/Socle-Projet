import React from 'react';
import { Box, TableCell } from '@mui/material';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';

export const SortableHeader = ({
  column,
  sortBy,
  sortDirection,
  onSort,
  isDark,
  styles,
}) => {
  const isActive = sortBy === column.id;
  const isSortable = column.sortable !== false && onSort;

  const getSortIcon = () => {
    if (!isActive) {
      return <ChevronsUpDown size={16} color={isDark ? '#9ca3af' : '#9ca3af'} />;
    }
    return sortDirection === 'asc' 
      ? <ChevronUp size={16} color={isDark ? '#f3f4f6' : '#374151'} />
      : <ChevronDown size={16} color={isDark ? '#f3f4f6' : '#374151'} />;
  };

  const handleClick = () => {
    if (isSortable) {
      onSort(column.id);
    }
  };

  return (
    <TableCell
      align={column.align || 'left'}
      sx={{
        ...styles.header,
        width: column.width,
        minWidth: column.minWidth,
        cursor: isSortable ? 'pointer' : 'default',
        userSelect: 'none',
        letterSpacing: '-0.24px',
        lineHeight: '16px',
        borderRight: isDark ? '1px solid #383D43' : '1px solid rgba(0,0,0,0.06)',
        '&:last-child': {
          borderRight: 'none',
        },
        '&:hover': isSortable ? {
          backgroundColor: isDark ? '#383D43' : '#dcdcdc',
        } : undefined,
      }}
    >
      <Box
        onClick={handleClick}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        <span>{column.label}</span>
        {isSortable && getSortIcon()}
      </Box>
    </TableCell>
  );
};

export default SortableHeader;
