import React from 'react';
import { Box, Typography } from '@mui/material';
import { Tooltip } from './Tooltip';

const TooltipGrid = ({ theme, title }) => {
  const bgColor = theme === 'dark' ? '#181818' : '#FFFFFF';
  const labelColor = '#979AA0';

  const directions = ['top', 'bottom', 'left', 'right'];

  return (
    <Box sx={{ p: 4, backgroundColor: bgColor, borderRadius: '8px', border: '1px solid #DDDFE4' }}>
      <Typography variant="body2" sx={{ mb: 3, color: theme === 'dark' ? '#E5E7EB' : '#323539', fontWeight: 600 }}>
        {title}
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Box sx={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {directions.map((direction) => (
            <Box key={direction} sx={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: '220px' }}>
              <Typography 
                variant="caption" 
                sx={{ 
                  color: labelColor, 
                  fontWeight: 500, 
                  fontSize: '14px',
                  textTransform: 'capitalize',
                  textAlign: 'center'
                }}
              >
                {direction}
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: labelColor, 
                      fontWeight: 500, 
                      fontSize: '14px',
                      mb: 1
                    }}
                  >
                    No Description
                  </Typography>
                  <Tooltip 
                    theme={theme} 
                    direction={direction} 
                    showDescription={false}
                    header="Tooltip"
                  />
                </Box>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center' }}>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: labelColor, 
                      fontWeight: 500, 
                      fontSize: '14px',
                      mb: 1
                    }}
                  >
                    With Description
                  </Typography>
                  <Tooltip 
                    theme={theme} 
                    direction={direction} 
                    showDescription={true}
                    header="Tooltip"
                    description="Lorem ipsum dolor sit amet"
                  />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export const TooltipsSection = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <TooltipGrid theme="light" title="Light Theme" />
      <TooltipGrid theme="dark" title="Dark Theme" />

      <Box sx={{ p: 4, border: '1px solid #DDDFE4', borderRadius: '8px', backgroundColor: '#ffffff' }}>
        <Typography sx={{ color: '#323539', fontSize: '16px', fontWeight: 600, mb: 3 }}>
          Usage Example
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 4, mb: 3 }}>
          <Tooltip header="Information" direction="top" />
          <Tooltip header="Help" direction="bottom" showDescription description="Click here for help" />
        </Box>

        <Box component="pre" sx={{ m: 0, p: 2, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto', fontFamily: 'monospace' }}>
{`import { Tooltip } from '../components/tooltips';

// Simple tooltip
<Tooltip header="Information" direction="top" />

// With description
<Tooltip 
  header="Help" 
  direction="bottom" 
  showDescription 
  description="Click here for help" 
/>`}
        </Box>
      </Box>
    </Box>
  );
};

export default TooltipsSection;
