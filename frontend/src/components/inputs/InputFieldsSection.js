import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import { InputField } from './InputField';
import { InputTag } from './InputTag';
import { InputDropdown } from './InputDropdown';

const states = [
  { key: 'placeholder', label: 'Placeholder' },
  { key: 'filled', label: 'Filled' },
  { key: 'focus', label: 'Focus' },
  { key: 'disabled', label: 'Disabled' }
];

const sizes = ['small', 'medium'];

const TypeColumn = ({ theme, title, type, destructive = false }) => {
  const bgColor = theme === 'dark' ? '#323539' : '#FFFFFF';
  const textColor = theme === 'dark' ? '#F9F9F9' : '#323539';

  const renderInput = (size, state) => {
    const commonProps = {
      size,
      state,
      theme,
      error: destructive,
      hintText: destructive && (state === 'filled' || state === 'focus')
        ? (state === 'focus' ? "Text doesn't fit requirements!" : 'Error')
        : 'Hint text'
    };

    if (type === 'default') {
      return (
        <InputField
          {...commonProps}
          value={state === 'filled' || state === 'focus' ? (size === 'small' ? 'Lookscout' : 'Input text') : ''}
          placeholder={state === 'focus' ? 'Input|' : 'Input text'}
        />
      );
    }

    if (type === 'tag') {
      return (
        <InputTag
          {...commonProps}
          value={state === 'focus' ? 'Input|' : ''}
          placeholder={state === 'focus' ? 'Input|' : 'Input text'}
          onTagRemove={(index) => console.log('Remove tag', index)}
        />
      );
    }

    if (type === 'dropdown') {
      return (
        <InputDropdown
          {...commonProps}
          value={state === 'filled' || state === 'focus'
            ? (state === 'focus' ? 'Input|' : (size === 'small' ? 'Lookscout' : 'Input text'))
            : ''
          }
          placeholder={state === 'focus' ? 'Input|' : 'Input text'}
        />
      );
    }

    return null;
  };

  return (
    <Box sx={{ p: 2, borderRadius: '8px', backgroundColor: bgColor }}>
      <Typography variant="body2" sx={{ mb: 2, color: textColor, fontWeight: 600 }}>
        {title}
      </Typography>

      <Grid container spacing={2}>
        {states.map(({ key: stateKey, label: stateLabel }) => (
          <Grid item xs={12} key={stateKey}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
              <Box sx={{ width: 90, pt: 2 }}>
                <Typography variant="caption" sx={{ color: '#979AA0', fontSize: '10.5px' }}>
                  {stateLabel}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, flex: 1 }}>
                {sizes.map((size) => (
                  <Box key={size} sx={{ flex: 1 }}>
                    {renderInput(size, stateKey)}
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

const InputFieldsSection = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box>
        <Typography variant="subtitle2" sx={{ mb: 2 }}>Light Theme</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TypeColumn theme="light" title="Default" type="default" />
          </Grid>
          <Grid item xs={12}>
            <TypeColumn theme="light" title="Tag" type="tag" />
          </Grid>
          <Grid item xs={12}>
            <TypeColumn theme="light" title="Trailing Dropdown" type="dropdown" />
          </Grid>
        </Grid>
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 2 }}>Light Theme - Destructive</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TypeColumn theme="light" title="Default" type="default" destructive />
          </Grid>
          <Grid item xs={12}>
            <TypeColumn theme="light" title="Tag" type="tag" destructive />
          </Grid>
          <Grid item xs={12}>
            <TypeColumn theme="light" title="Trailing Dropdown" type="dropdown" destructive />
          </Grid>
        </Grid>
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 2 }}>Dark Theme</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TypeColumn theme="dark" title="Default" type="default" />
          </Grid>
          <Grid item xs={12}>
            <TypeColumn theme="dark" title="Tag" type="tag" />
          </Grid>
          <Grid item xs={12}>
            <TypeColumn theme="dark" title="Trailing Dropdown" type="dropdown" />
          </Grid>
        </Grid>
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 2 }}>Dark Theme - Destructive</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TypeColumn theme="dark" title="Default" type="default" destructive />
          </Grid>
          <Grid item xs={12}>
            <TypeColumn theme="dark" title="Tag" type="tag" destructive />
          </Grid>
          <Grid item xs={12}>
            <TypeColumn theme="dark" title="Trailing Dropdown" type="dropdown" destructive />
          </Grid>
        </Grid>
      </Box>

      <Box sx={{ p: 2, border: '1px dashed #DDDFE4', borderRadius: '8px', bgcolor: '#fff' }}>
        <Typography variant="subtitle2" sx={{ mb: 2 }}>Usage</Typography>
        <Box component="pre" sx={{ m: 0, p: 2, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, fontFamily: 'monospace', overflow: 'auto' }}>
{`import { InputField, InputTag, InputDropdown } from '../components/inputs';

// Default input
<InputField 
  label="Label"
  placeholder="Input text"
  hintText="Hint text"
  size="small"
  theme="light"
/>

// Input with tags
<InputTag 
  label="Label"
  tags={['Label', 'Label']}
  placeholder="Input text"
  size="medium"
  theme="light"
/>

// Input with dropdown
<InputDropdown 
  label="Label"
  placeholder="Input text"
  dropdownValue="EUR"
  size="small"
  theme="light"
/>`}
        </Box>
      </Box>
    </Box>
  );
};

export { InputFieldsSection };
export default InputFieldsSection;
