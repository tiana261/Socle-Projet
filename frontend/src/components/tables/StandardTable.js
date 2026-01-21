import React, { useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import { useTableTheme } from './hooks/useTableTheme';
import { SortableHeader } from './features/SortableHeader';
import { SelectableHeader, SelectableCell } from './features/SelectableColumn';
import { EmptyState, LoadingState, ErrorState } from './features/TableStates';

export const StandardTable = ({
  columns,
  data,
  variant = 'default',
  density = 'standard',
  features = {},
  sortBy,
  sortDirection = 'asc',
  onSort,
  selectedRows = [],
  onSelectRow,
  onSelectAll,
  rowIdField = 'id',
  actions,
  onRowClick,
  pagination,
  loading = false,
  error,
  emptyMessage,
  renderCell,
  containerSx = {},
  tableSx = {},
}) => {
  const { variantStyles, densityStyles, isDark } = useTableTheme(variant, density);

  const styles = useMemo(() => ({
    header: {
      ...variantStyles.header,
      padding: densityStyles.header.padding,
      fontSize: densityStyles.fontSize,
    },
    cell: {
      ...variantStyles.cell,
      padding: densityStyles.cell.padding,
      fontSize: densityStyles.fontSize,
    },
    row: variantStyles.row,
  }), [variantStyles, densityStyles]);

  const isSelectable = features.selectable && onSelectRow && onSelectAll;
  const allSelected = isSelectable && data.length > 0 && selectedRows.length === data.length;
  const someSelected = isSelectable && selectedRows.length > 0 && selectedRows.length < data.length;

  const handleSelectAll = (checked) => {
    if (onSelectAll) {
      onSelectAll(checked);
    }
  };

  const handleSelectRow = (rowId) => {
    if (onSelectRow) {
      onSelectRow(rowId);
    }
  };

  const colSpan = useMemo(() => {
    let count = columns.filter(col => !col.hidden).length;
    if (isSelectable) count += 1;
    if (actions) count += 1;
    return count;
  }, [columns, isSelectable, actions]);

  const visibleColumns = useMemo(() => 
    columns.filter(col => !col.hidden),
    [columns]
  );

  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        ...variantStyles.container,
        ...containerSx,
      }}
    >
      <Table sx={{ ...tableSx }}>
        <TableHead>
          <TableRow>
            {isSelectable && (
              <SelectableHeader
                checked={allSelected}
                indeterminate={someSelected}
                onChange={handleSelectAll}
                styles={styles}
              />
            )}

            {visibleColumns.map((column) => (
              <SortableHeader
                key={column.id}
                column={column}
                sortBy={sortBy}
                sortDirection={sortDirection}
                onSort={features.sortable ? onSort : undefined}
                isDark={isDark}
                styles={styles}
              />
            ))}

            {actions && (
              <TableCell
                align="center"
                sx={{
                  ...styles.header,
                  width: 90,
                  minWidth: 90,
                }}
              >
                Actions
              </TableCell>
            )}
          </TableRow>
        </TableHead>

        <TableBody>
          {loading && <LoadingState colSpan={colSpan} isDark={isDark} />}

          {!loading && error && <ErrorState colSpan={colSpan} error={error} isDark={isDark} />}

          {!loading && !error && data.length === 0 && (
            <EmptyState colSpan={colSpan} message={emptyMessage} isDark={isDark} />
          )}

          {!loading && !error && data.map((row, rowIndex) => {
            const rowId = row[rowIdField] ?? rowIndex;
            const isSelected = selectedRows.includes(rowId);

            return (
              <TableRow
                key={rowId}
                hover={features.hoverable !== false}
                selected={isSelected}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                sx={{
                  ...styles.row,
                  cursor: onRowClick ? 'pointer' : 'default',
                  '&:hover': features.hoverable !== false ? styles.row.hover : undefined,
                  '&.Mui-selected': {
                    backgroundColor: isDark ? '#383D43' : '#eff6ff',
                  },
                  '&.Mui-selected:hover': {
                    backgroundColor: isDark ? '#3F454D' : '#dbeafe',
                  },
                }}
              >
                {isSelectable && (
                  <SelectableCell
                    checked={isSelected}
                    onChange={() => handleSelectRow(rowId)}
                    styles={styles}
                  />
                )}

                {visibleColumns.map((column) => {
                  const value = row[column.id];
                  let cellContent;

                  if (column.render) {
                    cellContent = column.render(value, row);
                  } else if (renderCell) {
                    cellContent = renderCell(column.id, value, row);
                  } else {
                    cellContent = value != null ? String(value) : '';
                  }

                  return (
                    <TableCell
                      key={column.id}
                      align={column.align || 'left'}
                      sx={{
                        ...styles.cell,
                        width: column.width,
                        minWidth: column.minWidth,
                        letterSpacing: '-0.24px',
                        lineHeight: '18px',
                      }}
                    >
                      {cellContent}
                    </TableCell>
                  );
                })}

                {actions && (
                  <TableCell
                    align="center"
                    sx={{
                      ...styles.cell,
                      width: 90,
                      minWidth: 90,
                    }}
                  >
                    {actions(row)}
                  </TableCell>
                )}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default StandardTable;
