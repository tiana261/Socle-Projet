import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { Tab } from './Tab';
import { ColorTokens } from '../../theme/colors';

const TabGroup = ({ mode, type, title, showIcons = false }) => {
  const [activeTab, setActiveTab] = React.useState(1);
  
  const bgColor = mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF';
  
  return (
    <Box sx={{
      p: 2,
      border: '1px dashed #DDDFE4',
      borderRadius: '8px',
      backgroundColor: bgColor,
    }}>
      <Typography variant="body2" sx={{ mb: 2, color: mode === 'dark' ? '#E5E7EB' : '#323539' }}>
        {title}
      </Typography>
      <Box sx={{ display: 'inline-flex', gap: 0 }}>
        {[0, 1, 2].map((index) => (
          <Tab
            key={index}
            label={`Tab ${index + 1}`}
            theme={mode}
            type={type}
            state={activeTab === index ? 'current' : 'default'}
            showIcon={showIcons}
            onClick={() => setActiveTab(index)}
          />
        ))}
      </Box>
    </Box>
  );
};

const TabGroupWithBadge = ({ mode, type, title, showIcons = false }) => {
  const [activeTab, setActiveTab] = React.useState(1);
  
  const bgColor = mode === 'dark' ? ColorTokens.gray['900'] : '#FFFFFF';
  
  return (
    <Box sx={{
      p: 2,
      border: '1px dashed #DDDFE4',
      borderRadius: '8px',
      backgroundColor: bgColor,
    }}>
      <Typography variant="body2" sx={{ mb: 2, color: mode === 'dark' ? '#E5E7EB' : '#323539' }}>
        {title}
      </Typography>
      <Box sx={{ display: 'inline-flex', gap: 0 }}>
        {[0, 1, 2].map((index) => (
          <Tab
            key={index}
            label="Tab Text"
            theme={mode}
            type={type}
            state={activeTab === index ? 'current' : 'default'}
            showIcon={showIcons}
            showBadge={true}
            badgeNumber={9}
            onClick={() => setActiveTab(index)}
          />
        ))}
      </Box>
    </Box>
  );
};

export const TabsSection = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Typography variant="subtitle2">Tabs - Underline</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <TabGroup mode="light" type="underline" title="Light - Underline" />
        </Grid>
        <Grid item xs={12} md={6}>
          <TabGroup mode="dark" type="underline" title="Dark - Underline" />
        </Grid>
      </Grid>
      
      <Typography variant="subtitle2">Tabs - Underline with Icons</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <TabGroup mode="light" type="underline" title="Light - Underline with Icons" showIcons />
        </Grid>
        <Grid item xs={12} md={6}>
          <TabGroup mode="dark" type="underline" title="Dark - Underline with Icons" showIcons />
        </Grid>
      </Grid>

      <Typography variant="subtitle2">Tabs - Underline Fill</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <TabGroup mode="light" type="underlineFill" title="Light - Underline Fill" />
        </Grid>
        <Grid item xs={12} md={6}>
          <TabGroup mode="dark" type="underlineFill" title="Dark - Underline Fill" />
        </Grid>
      </Grid>

      <Typography variant="subtitle2">Tabs - Fill</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <TabGroup mode="light" type="fill" title="Light - Fill" />
        </Grid>
        <Grid item xs={12} md={6}>
          <TabGroup mode="dark" type="fill" title="Dark - Fill" />
        </Grid>
      </Grid>

      <Typography variant="subtitle2">Tabs with Badges</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <TabGroupWithBadge mode="light" type="underline" title="Light - With Badges" />
        </Grid>
        <Grid item xs={12} md={6}>
          <TabGroupWithBadge mode="dark" type="underline" title="Dark - With Badges" />
        </Grid>
      </Grid>
    </Box>
  );
};

export default TabsSection;
