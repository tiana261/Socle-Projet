import React, { useState } from 'react';
import { Box, Typography, Grid } from '@mui/material';
import { Toggle } from './Toggle';

export const ToggleSection = () => {
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(true);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          Light Theme - Small
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 600 }}>Active</Typography>
              <Toggle theme="light" size="small" state="active" checked={false} />
              <Toggle theme="light" size="small" state="active" checked={true} />
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 600 }}>Focused</Typography>
              <Toggle theme="light" size="small" state="focused" checked={false} />
              <Toggle theme="light" size="small" state="focused" checked={true} />
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 600 }}>Disabled</Typography>
              <Toggle theme="light" size="small" state="disabled" checked={false} />
              <Toggle theme="light" size="small" state="disabled" checked={true} />
            </Box>
          </Grid>
        </Grid>
      </Box>

      <Box>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          Light Theme - Medium
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 600 }}>Active</Typography>
              <Toggle theme="light" size="medium" state="active" checked={false} />
              <Toggle theme="light" size="medium" state="active" checked={true} />
            </Box>
          </Grid>
        </Grid>
      </Box>

      <Box sx={{ p: 2, bgcolor: '#2B2D2F', borderRadius: 1 }}>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600, color: '#fff' }}>
          Dark Theme
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 600, color: '#fff' }}>Active</Typography>
              <Toggle theme="dark" size="small" state="active" checked={false} />
              <Toggle theme="dark" size="small" state="active" checked={true} />
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 600, color: '#fff' }}>Focused</Typography>
              <Toggle theme="dark" size="small" state="focused" checked={false} />
              <Toggle theme="dark" size="small" state="focused" checked={true} />
            </Box>
          </Grid>
        </Grid>
      </Box>

      <Box>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          Interactive Example
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Toggle
            theme="light"
            size="small"
            state="active"
            checked={checked1}
            onChange={() => setChecked1(!checked1)}
          />
          <Typography>Click to toggle</Typography>
        </Box>
      </Box>

      <Box sx={{ p: 2, bgcolor: '#f8f9fa', borderRadius: 1 }}>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          Usage
        </Typography>
        <Box component="pre" sx={{ m: 0, fontSize: 12, fontFamily: 'monospace', overflow: 'auto' }}>
{`import { Toggle } from './components/toggles';

<Toggle
  theme="light" // or "dark"
  size="small" // or "medium"
  state="active" // or "focused", "disabled"
  checked={checked}
  onChange={() => setChecked(!checked)}
/>`}
        </Box>
      </Box>
    </Box>
  );
};

export default ToggleSection;
