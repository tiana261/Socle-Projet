import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { Pagination } from './Pagination';

export const PaginationSection = () => {
  const [page, setPage] = useState(1);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ p: 2, border: '1px solid #DDDFE4', borderRadius: '8px', bgcolor: '#fff' }}>
        <Typography sx={{ fontSize: '14px', fontWeight: 600, mb: 1 }}>Example</Typography>
        <Pagination currentPage={page} totalPages={25} onPageChange={setPage} />
      </Box>

      <Box sx={{ p: 2, border: '1px solid #DDDFE4', borderRadius: '8px', bgcolor: '#fff' }}>
        <Typography sx={{ fontSize: '14px', fontWeight: 600, mb: 1 }}>Usage</Typography>
        <Box component="pre" sx={{ m: 0, p: 2, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, fontFamily: 'monospace' }}>
{`import { Pagination } from './components/pagination';

const [page, setPage] = useState(1);

<Pagination
  currentPage={page}
  totalPages={25}
  onPageChange={setPage}
/>`}
        </Box>
      </Box>
    </Box>
  );
};

export default PaginationSection;
