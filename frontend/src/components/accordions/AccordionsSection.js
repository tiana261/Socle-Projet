import React from 'react';
import { Box, Typography } from '@mui/material';
import { Accordion } from './Accordion';
import { Settings } from 'lucide-react';

export const AccordionsSection = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Box>
        <Typography variant="subtitle2" sx={{ mb: 2, color: '#323539' }}>
          Light Theme - Box Type (Closed)
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Accordion
            title="Accordion title"
            theme="light"
            type="box"
            defaultOpen={false}
          />
          
          <Accordion
            title="Accordion title"
            theme="light"
            type="box"
            defaultOpen={false}
            leftIcon={<Settings size={16} strokeWidth={1.5} />}
            leftIconColor="#10b981"
            label={{
              text: 'DCF_Status',
              color: '#C8322B',
              bgColor: '#FFEFEE',
              dotColor: '#C8322B',
            }}
          />
        </Box>
      </Box>

      <Box sx={{ p: 2, bgcolor: '#1F2937', borderRadius: 1 }}>
        <Typography variant="subtitle2" sx={{ mb: 2, color: '#F9F9F9' }}>
          Dark Theme - Box Type (Closed)
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Accordion
            title="Accordion title"
            theme="dark"
            type="box"
            defaultOpen={false}
          />
        </Box>
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 2, color: '#323539' }}>
          Light Theme - Underlined Type (Closed)
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Accordion
            title="Accordion title"
            theme="light"
            type="underlined"
            defaultOpen={false}
          />
        </Box>
      </Box>

      <Box sx={{ p: 2, bgcolor: '#1F2937', borderRadius: 1 }}>
        <Typography variant="subtitle2" sx={{ mb: 2, color: '#F9F9F9' }}>
          Dark Theme - Underlined Type (Closed)
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Accordion
            title="Accordion title"
            theme="dark"
            type="underlined"
            defaultOpen={false}
          />
        </Box>
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 2, color: '#323539' }}>
          Light Theme - Box Type (Open with Content)
        </Typography>
        <Accordion
          title="Accordion title"
          theme="light"
          type="box"
          defaultOpen={true}
          label={{
            text: 'DCF_Status',
            color: '#C8322B',
            bgColor: '#FFEFEE',
            dotColor: '#C8322B',
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Box sx={{ display: 'flex', gap: 2, px: 1.5, py: 0.5 }}>
              <Typography sx={{ width: 160, color: '#858C95', fontFamily: 'Inter', fontSize: '12px' }}>
                Creation date
              </Typography>
              <Typography sx={{ color: '#323539', fontFamily: 'Inter', fontSize: '12px' }}>
                Date
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, px: 1.5, py: 0.5 }}>
              <Typography sx={{ width: 160, color: '#858C95', fontFamily: 'Inter', fontSize: '12px' }}>
                Status
              </Typography>
              <Typography sx={{ color: '#323539', fontFamily: 'Inter', fontSize: '12px' }}>
                Active
              </Typography>
            </Box>
          </Box>
        </Accordion>
      </Box>
    </Box>
  );
};

export default AccordionsSection;
