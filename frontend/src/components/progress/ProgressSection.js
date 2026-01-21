import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { ProgressBar } from './ProgressBar';
import { ProgressCircle } from './ProgressCircle';
import { ProgressSemicircle } from './ProgressSemicircle';

export const ProgressSection = () => {
  const percentages = [25, 50, 75, 100];
  const labelPositions = ['off', 'right', 'top', 'bottom'];
  const circleSizes = ['xxSmall', 'xSmall', 'Small', 'Medium', 'Large', 'xLarge', 'xxLarge'];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        Progress Bar
      </Typography>

      {labelPositions.map((position) => (
        <Box key={position} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="subtitle2" sx={{ color: '#858C95', textTransform: 'capitalize' }}>
            Label Position: {position}
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ display: 'block', mb: 1 }}>Light Theme</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {percentages.map((pct) => (
                  <ProgressBar
                    key={pct}
                    percentage={pct}
                    theme="light"
                    labelPosition={position}
                    width={320}
                  />
                ))}
              </Box>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography variant="caption" sx={{ display: 'block', mb: 1 }}>Dark Theme</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2, bgcolor: '#181818', borderRadius: 1 }}>
                {percentages.map((pct) => (
                  <ProgressBar
                    key={pct}
                    percentage={pct}
                    theme="dark"
                    labelPosition={position}
                    width={320}
                  />
                ))}
              </Box>
            </Grid>
          </Grid>
        </Box>
      ))}

      <Typography variant="h6" sx={{ fontWeight: 600, mt: 4 }}>
        Progress Circle
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="caption" sx={{ display: 'block', mb: 2 }}>Light Theme</Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
            {circleSizes.map((size) => (
              <ProgressCircle
                key={size}
                percentage={75}
                size={size}
                theme="light"
                showLabel={true}
                label="Label"
              />
            ))}
          </Box>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Typography variant="caption" sx={{ display: 'block', mb: 2 }}>Dark Theme</Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center', p: 2, bgcolor: '#181818', borderRadius: 1 }}>
            {circleSizes.map((size) => (
              <ProgressCircle
                key={size}
                percentage={75}
                size={size}
                theme="dark"
                showLabel={true}
                label="Label"
              />
            ))}
          </Box>
        </Grid>
      </Grid>

      <Box sx={{ mt: 2 }}>
        <Typography variant="subtitle2" sx={{ mb: 2 }}>Different Percentages</Typography>
        <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
          {[0, 25, 50, 75, 100].map((pct) => (
            <ProgressCircle
              key={pct}
              percentage={pct}
              size="Medium"
              theme="light"
              showLabel={true}
              label={`${pct}%`}
            />
          ))}
        </Box>
      </Box>

      <Typography variant="h6" sx={{ fontWeight: 600, mt: 4 }}>
        Progress Semicircle
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="caption" sx={{ display: 'block', mb: 2 }}>Light Theme</Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'flex-end' }}>
            {['Small', 'Medium', 'Large', 'xLarge'].map((size) => (
              <ProgressSemicircle
                key={size}
                percentage={65}
                size={size}
                theme="light"
                showLabel={true}
                label="Upload"
              />
            ))}
          </Box>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Typography variant="caption" sx={{ display: 'block', mb: 2 }}>Dark Theme</Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'flex-end', p: 2, bgcolor: '#181818', borderRadius: 1 }}>
            {['Small', 'Medium', 'Large', 'xLarge'].map((size) => (
              <ProgressSemicircle
                key={size}
                percentage={65}
                size={size}
                theme="dark"
                showLabel={true}
                label="Upload"
              />
            ))}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProgressSection;
