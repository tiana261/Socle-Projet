import React, { useState } from 'react';
import { Box, Typography, IconButton, Chip } from '@mui/material';
import { Edit, Trash2, Eye } from 'lucide-react';
import { StandardTable } from './StandardTable';

const mockData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'active', createdAt: '2024-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'active', createdAt: '2024-02-20' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Editor', status: 'inactive', createdAt: '2024-03-10' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'User', status: 'pending', createdAt: '2024-04-05' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'Admin', status: 'active', createdAt: '2024-05-12' },
];

export const TableSection = () => {
  const [sortBy, setSortBy] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [selectedRows, setSelectedRows] = useState([]);

  const columns = [
    {
      id: 'name',
      label: 'Name',
      sortable: true,
      minWidth: 150,
    },
    {
      id: 'email',
      label: 'Email',
      sortable: true,
      minWidth: 200,
    },
    {
      id: 'role',
      label: 'Role',
      sortable: true,
      width: 120,
    },
    {
      id: 'status',
      label: 'Status',
      sortable: true,
      width: 120,
      render: (value) => {
        const colors = {
          active: 'success',
          inactive: 'default',
          pending: 'warning',
        };
        return (
          <Chip
            label={value}
            color={colors[value]}
            size="small"
          />
        );
      },
    },
    {
      id: 'createdAt',
      label: 'Created At',
      sortable: true,
      width: 120,
    },
  ];

  const handleSort = (columnId) => {
    if (sortBy === columnId) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(columnId);
      setSortDirection('asc');
    }
  };

  const handleSelectRow = (id) => {
    setSelectedRows(prev => 
      prev.includes(id)
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = (checked) => {
    setSelectedRows(checked ? mockData.map(row => row.id) : []);
  };

  const renderActions = (row) => (
    <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
      <IconButton size="small" color="primary">
        <Eye size={16} />
      </IconButton>
      <IconButton size="small" color="primary">
        <Edit size={16} />
      </IconButton>
      <IconButton size="small" color="error">
        <Trash2 size={16} />
      </IconButton>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ 
        p: 3, 
        borderRadius: 2, 
        bgcolor: '#f8f9fa',
        border: '1px solid #e0e0e0'
      }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
          📚 Usage Guide - StandardTable
        </Typography>
        
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          Import:
        </Typography>
        <Box sx={{ 
          p: 2, 
          mb: 2, 
          bgcolor: '#2d2d2d', 
          color: '#f8f8f2',
          borderRadius: 1,
          fontFamily: 'monospace',
          fontSize: '13px',
          overflowX: 'auto'
        }}>
          {`import { StandardTable } from '../components/tables';`}
        </Box>

        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          Main Props:
        </Typography>
        <Box component="ul" sx={{ mb: 2, pl: 3 }}>
          <li><strong>variant</strong>: 'default' | 'compact' - Table style</li>
          <li><strong>density</strong>: 'standard' | 'compact' - Row density</li>
          <li><strong>columns</strong>: Column definitions</li>
          <li><strong>data</strong>: Data to display</li>
          <li><strong>features</strong>: sortable, selectable, hoverable</li>
          <li><strong>loading</strong>: boolean - Loading state</li>
          <li><strong>error</strong>: string - Error message</li>
          <li><strong>actions</strong>: (row) =&gt; ReactNode - Row actions</li>
        </Box>
      </Box>

      <Box>
        <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
          Default Table with Sorting & Selection
        </Typography>
        <StandardTable
          variant="default"
          density="standard"
          columns={columns}
          data={mockData}
          features={{
            sortable: true,
            selectable: true,
            hoverable: true,
          }}
          sortBy={sortBy}
          sortDirection={sortDirection}
          onSort={handleSort}
          selectedRows={selectedRows}
          onSelectRow={handleSelectRow}
          onSelectAll={handleSelectAll}
          actions={renderActions}
        />
      </Box>

      <Box>
        <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
          Compact Table
        </Typography>
        <StandardTable
          variant="compact"
          density="compact"
          columns={columns}
          data={mockData.slice(0, 3)}
          features={{
            sortable: true,
            hoverable: true,
          }}
        />
      </Box>

      <Box>
        <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
          Loading State
        </Typography>
        <StandardTable
          variant="default"
          columns={columns}
          data={[]}
          loading={true}
        />
      </Box>

      <Box>
        <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
          Empty State
        </Typography>
        <StandardTable
          variant="default"
          columns={columns}
          data={[]}
          emptyMessage="No users found. Try adjusting your filters."
        />
      </Box>

      <Box>
        <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
          Error State
        </Typography>
        <StandardTable
          variant="default"
          columns={columns}
          data={[]}
          error="Failed to load data. Please try again."
        />
      </Box>
    </Box>
  );
};

export default TableSection;
