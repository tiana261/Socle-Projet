import React from 'react';
import { Box, Typography } from '@mui/material';

// Simple test component
export const InputFieldsSection = () => {
  return (
    <Box sx={{ p: 2, bgcolor: '#f0f0f0', borderRadius: 1 }}>
      <Typography variant="h6">Input Fields Section - TEST RENDER</Typography>
      <Typography>If you see this, the component is rendering correctly.</Typography>
    </Box>
  );
};

export default InputFieldsSection;
