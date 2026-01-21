import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { Checkbox } from './Checkbox';

const styles = ['stroke', 'fill', 'focused'];
const sizes = ['small', 'medium'];
const types = ['round', 'square', 'radio'];

const CheckboxGrid = ({ theme, title }) => {
  const bgColor = theme === 'dark' ? '#181818' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#979AA0' : '#979AA0';

  return (
    <Box sx={{ p: 3, backgroundColor: bgColor, borderRadius: '8px', border: '1px solid #DDDFE4' }}>
      <Typography variant="body2" sx={{ mb: 3, color: theme === 'dark' ? '#E5E7EB' : '#323539', fontWeight: 600 }}>
        {title}
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {/* Header with S and M labels for each type */}
        <Box sx={{ display: 'flex', gap: 8, pl: 8 }}>
          {types.map((type) => (
            <Box key={type} sx={{ display: 'flex', gap: 3 }}>
              {sizes.map((size) => (
                <Typography key={size} variant="caption" sx={{ color: textColor, fontWeight: 500, fontSize: '14px', width: '42px' }}>
                  {size === 'small' ? 'S' : 'M'}
                </Typography>
              ))}
            </Box>
          ))}
        </Box>

        {/* Checked state */}
        <Box>
          {styles.map((style) => (
            <Box key={`checked-${style}`} sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 1.5 }}>
              <Typography variant="caption" sx={{ color: textColor, width: '60px', fontWeight: 500, fontSize: '14px' }}>
                {style.charAt(0).toUpperCase() + style.slice(1)}
              </Typography>
              <Box sx={{ display: 'flex', gap: 8 }}>
                {types.map((type) => (
                  <Box key={type} sx={{ display: 'flex', gap: 2 }}>
                    {sizes.map((size) => (
                      <Box key={size} sx={{ width: '42px', display: 'flex', justifyContent: 'center' }}>
                        <Checkbox theme={theme} type={type} state="checked" style={style} size={size} />
                      </Box>
                    ))}
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>

        {/* Unchecked state */}
        <Box>
          {styles.map((style) => (
            <Box key={`unchecked-${style}`} sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 1.5 }}>
              <Typography variant="caption" sx={{ color: textColor, width: '60px', fontWeight: 500, fontSize: '14px' }}>
                {style.charAt(0).toUpperCase() + style.slice(1)}
              </Typography>
              <Box sx={{ display: 'flex', gap: 8 }}>
                {types.map((type) => (
                  <Box key={type} sx={{ display: 'flex', gap: 2 }}>
                    {sizes.map((size) => (
                      <Box key={size} sx={{ width: '42px', display: 'flex', justifyContent: 'center' }}>
                        <Checkbox theme={theme} type={type} state="unchecked" style={style} size={size} />
                      </Box>
                    ))}
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>

        {/* Disabled state */}
        <Box>
          {styles.map((style) => (
            <Box key={`disabled-${style}`} sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 1.5 }}>
              <Typography variant="caption" sx={{ color: textColor, width: '60px', fontWeight: 500, fontSize: '14px' }}>
                {style.charAt(0).toUpperCase() + style.slice(1)}
              </Typography>
              <Box sx={{ display: 'flex', gap: 8 }}>
                {types.map((type) => (
                  <Box key={type} sx={{ display: 'flex', gap: 2 }}>
                    {sizes.map((size) => (
                      <Box key={size} sx={{ width: '42px', display: 'flex', justifyContent: 'center' }}>
                        <Checkbox theme={theme} type={type} state="disabled" style={style} size={size} />
                      </Box>
                    ))}
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export const CheckboxesSection = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <CheckboxGrid theme="light" title="Light Theme" />
        </Grid>
        <Grid item xs={12}>
          <CheckboxGrid theme="dark" title="Dark Theme" />
        </Grid>
      </Grid>

      <Box sx={{ p: 2, border: '1px solid #DDDFE4', borderRadius: '8px', backgroundColor: '#ffffff' }}>
        <Typography sx={{ color: '#323539', fontSize: '14px', fontWeight: 600, mb: 1 }}>Usage</Typography>
        <Box
          component="pre"
          sx={{ m: 0, p: 2, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto', fontFamily: 'monospace' }}
        >
{`import { Checkbox } from './components/checkboxes';

// Round checkbox (checked, light theme, stroke style, medium size)
<Checkbox 
  theme="light" 
  type="round" 
  state="checked" 
  style="stroke" 
  size="medium" 
/>

// Square checkbox (unchecked, dark theme, fill style, small size)
<Checkbox 
  theme="dark" 
  type="square" 
  state="unchecked" 
  style="fill" 
  size="small" 
/>

// Radio button (checked, light theme, focused style, medium size)
<Checkbox 
  theme="light" 
  type="radio" 
  state="checked" 
  style="focused" 
  size="medium" 
/>

// Controlled checkbox with onChange
<Checkbox 
  theme="light" 
  type="round" 
  checked={isChecked} 
  onChange={setIsChecked} 
  size="medium" 
/>`}
        </Box>
      </Box>
    </Box>
  );
};

export default CheckboxesSection;
