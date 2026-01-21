import React from 'react';
import { TableCell, Checkbox } from '@mui/material';

export const SelectableHeader = ({
  checked,
  indeterminate,
  onChange,
  styles,
}) => {
  return (
    <TableCell
      padding="checkbox"
      sx={{
        ...styles.header,
        width: 48,
        minWidth: 48,
      }}
    >
      <Checkbox
        checked={checked}
        indeterminate={indeterminate}
        onChange={(e) => onChange(e.target.checked)}
        sx={{
          color: styles.header.color,
          '&.Mui-checked': {
            color: '#6366f1',
          },
          '&.MuiCheckbox-indeterminate': {
            color: '#6366f1',
          },
        }}
      />
    </TableCell>
  );
};

export const SelectableCell = ({
  checked,
  onChange,
  styles,
}) => {
  return (
    <TableCell
      padding="checkbox"
      sx={{
        ...styles.cell,
        width: 48,
        minWidth: 48,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <Checkbox
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        sx={{
          color: styles.cell.color,
          '&.Mui-checked': {
            color: '#6366f1',
          },
        }}
      />
    </TableCell>
  );
};
