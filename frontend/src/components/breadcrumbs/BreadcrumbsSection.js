import React from 'react';
import { Box, Typography } from '@mui/material';
import { BreadcrumbsNav } from './BreadcrumbsNav';

export const BreadcrumbsSection = () => {
  const items = [
    { label: 'Home', href: '/' },
    { label: 'Modules', href: '/modules' },
    { label: 'New' },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ p: 2, border: '1px solid #DDDFE4', borderRadius: '8px', bgcolor: '#fff' }}>
        <Typography sx={{ fontSize: '14px', fontWeight: 600, mb: 1 }}>Example</Typography>
        <BreadcrumbsNav items={items} />
      </Box>

      <Box sx={{ p: 2, border: '1px solid #DDDFE4', borderRadius: '8px', bgcolor: '#fff' }}>
        <Typography sx={{ fontSize: '14px', fontWeight: 600, mb: 1 }}>Usage</Typography>
        <Box component="pre" sx={{ m: 0, p: 2, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, fontFamily: 'monospace' }}>
{`import { BreadcrumbsNav } from './components/breadcrumbs';

const items = [
  { label: 'Home', href: '/' },
  { label: 'Modules', href: '/modules' },
  { label: 'New' },
];

<BreadcrumbsNav items={items} />`}
        </Box>
      </Box>
    </Box>
  );
};

export default BreadcrumbsSection;
