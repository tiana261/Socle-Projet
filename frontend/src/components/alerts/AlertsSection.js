import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { Alert } from './Alert';

export const AlertsSection = () => {
  const variants = ['info', 'warning', 'error', 'success'];
  const types = ['white', 'color'];
  const themes = ['light', 'dark'];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        Alerts - All Variants
      </Typography>

      {types.map((type) => (
        <Box key={type} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 500, textTransform: 'capitalize' }}>
            {type === 'white' ? 'White Background' : 'Colored Background'}
          </Typography>
          
          {themes.map((theme) => (
            <Box key={theme} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography variant="subtitle2" sx={{ color: '#858C95', textTransform: 'capitalize' }}>
                {theme} Theme
              </Typography>
              
              <Grid container spacing={2}>
                {variants.map((variant) => (
                  <Grid item xs={12} md={6} key={variant}>
                    <Alert
                      type={type}
                      variant={variant}
                      theme={theme}
                      size="desktop"
                      title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} Alert`}
                      message="This is a sample alert message to demonstrate the component."
                      onClose={() => console.log(`${variant} alert closed`)}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          ))}
        </Box>
      ))}

      <Box sx={{ mt: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 500, mb: 2 }}>
          Mobile Size
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          {variants.map((variant) => (
            <Alert
              key={variant}
              variant={variant}
              type="white"
              theme="light"
              size="mobile"
              title={variant.charAt(0).toUpperCase() + variant.slice(1)}
              message="Mobile alert"
              onClose={() => {}}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default AlertsSection;
