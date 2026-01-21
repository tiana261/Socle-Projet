import React, { useState } from 'react';
import { Box, Typography, Grid } from '@mui/material';
import { Checkbox } from './Checkbox';

export const CheckboxSection = () => {
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(true);
  const [checked3, setChecked3] = useState(false);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          Light Theme - Round
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 600 }}>Stroke</Typography>
              <Checkbox theme="light" type="round" style="stroke" state="unchecked" size="medium" />
              <Checkbox theme="light" type="round" style="stroke" state="checked" size="medium" />
              <Checkbox theme="light" type="round" style="stroke" state="disabled" size="medium" />
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 600 }}>Fill</Typography>
              <Checkbox theme="light" type="round" style="fill" state="unchecked" size="medium" />
              <Checkbox theme="light" type="round" style="fill" state="checked" size="medium" />
              <Checkbox theme="light" type="round" style="fill" state="disabled" size="medium" />
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 600 }}>Focused</Typography>
              <Checkbox theme="light" type="round" style="focused" state="unchecked" size="medium" />
              <Checkbox theme="light" type="round" style="focused" state="checked" size="medium" />
            </Box>
          </Grid>
        </Grid>
      </Box>

      <Box>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          Light Theme - Square
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 600 }}>Stroke</Typography>
              <Checkbox theme="light" type="square" style="stroke" state="unchecked" size="medium" />
              <Checkbox theme="light" type="square" style="stroke" state="checked" size="medium" />
            </Box>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 600 }}>Fill</Typography>
              <Checkbox theme="light" type="square" style="fill" state="unchecked" size="medium" />
              <Checkbox theme="light" type="square" style="fill" state="checked" size="medium" />
            </Box>
          </Grid>
        </Grid>
      </Box>

      <Box>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          Interactive Example
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Checkbox
            theme="light"
            type="round"
            style="stroke"
            size="medium"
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
{`import { Checkbox } from './components/checkboxes';

<Checkbox
  theme="light"
  type="round" // or "square", "radio"
  style="stroke" // or "fill", "focused"
  size="medium" // or "small"
  checked={checked}
  onChange={() => setChecked(!checked)}
/>`}
        </Box>
      </Box>
    </Box>
  );
};

export default CheckboxSection;
