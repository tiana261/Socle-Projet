import React from 'react';
import { Box, Typography } from '@mui/material';
import { FreezeBlock } from './FreezeBlock';

export const FreezeBlockSection = () => {
  const sampleItems = [
    {
      pageName: 'Page_name',
      lastModified: 'Last modified: Jun 18, 2025',
      status: 'frozen',
      checked: true,
    },
    {
      pageName: 'Page_name',
      lastModified: 'Last modified: Jun 18, 2025',
      status: 'toBeFrozen',
      checked: false,
    },
    {
      pageName: 'Page_name',
      lastModified: 'Last modified: Jun 18, 2025',
      status: 'frozen',
      checked: true,
    },
    {
      pageName: 'Page_name',
      lastModified: 'Last modified: Jun 18, 2025',
      status: 'unfrozen',
      checked: false,
    },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ backgroundColor: '#ffffff', border: '1px solid #DDDFE4', borderRadius: 1 }}>
        <FreezeBlock
          visitName="Visit_name"
          frozenCount={2}
          totalCount={4}
          items={sampleItems}
          checked={true}
          defaultOpen={false}
        />
      </Box>

      <Box sx={{ backgroundColor: '#ffffff', border: '1px solid #DDDFE4', borderRadius: 1 }}>
        <FreezeBlock
          visitName="Visit_name"
          frozenCount={2}
          totalCount={4}
          items={sampleItems}
          checked={true}
          defaultOpen={true}
        />
      </Box>

      <Box sx={{ p: 2, border: '1px solid #DDDFE4', borderRadius: '8px', backgroundColor: '#ffffff' }}>
        <Typography sx={{ color: '#323539', fontSize: '14px', fontWeight: 600, mb: 1 }}>Usage</Typography>
        <Box component="pre" sx={{ m: 0, p: 2, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto', fontFamily: 'monospace' }}>
{`import { FreezeBlock } from '../components/freezeblock';

const items = [
  { pageName: 'Page_name', lastModified: 'Last modified: Jun 18, 2025', status: 'frozen', checked: true },
  { pageName: 'Page_name', lastModified: 'Last modified: Jun 18, 2025', status: 'toBeFrozen', checked: false },
];

<FreezeBlock
  visitName="Visit_name"
  frozenCount={2}
  totalCount={4}
  items={items}
  checked={true}
  defaultOpen={false}
/>`}
        </Box>
      </Box>
    </Box>
  );
};

export default FreezeBlockSection;
