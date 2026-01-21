import { Box, Typography } from '@mui/material';
import { Label } from '../ui/Label';

export const LabelsSection = () => {
  const colors = ['gray', 'primary', 'success', 'warning', 'danger', 'purple'];
  const colorLabels = {
    gray: 'Gray',
    primary: 'Primary',
    success: 'Success',
    warning: 'Warning',
    danger: 'Error',
    purple: 'Blue'
  };

  const types = [
    { key: 'xClose', label: 'X Close' },
    { key: 'leadIcon', label: 'Lead Icon' },
    { key: 'dot', label: 'Dot' },
    { key: 'label', label: 'Label' }
  ];

  const renderTypeColumnContent = (type, theme) => (
    <>
      <Box sx={{ display: 'flex', gap: 2, mb: 1.5 }}>
        <Box sx={{ width: '60px' }}></Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Typography sx={{ color: '#979AA0', fontFamily: 'Inter', fontSize: '10.5px', fontWeight: 500, lineHeight: '15px', letterSpacing: '-0.075px', width: '60px' }}>S</Typography>
          <Typography sx={{ color: '#979AA0', fontFamily: 'Inter', fontSize: '10.5px', fontWeight: 500, lineHeight: '15px', letterSpacing: '-0.075px', width: '60px' }}>M</Typography>
        </Box>
      </Box>
      {colors.map((color) => (
        <Box key={color} sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}>
          <Box sx={{ width: '60px' }}>
            <Typography sx={{ color: '#979AA0', fontFamily: 'Inter', fontSize: '10.5px', fontWeight: 500, lineHeight: '15px', letterSpacing: '-0.075px' }}>{colorLabels[color]}</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Box sx={{ width: '60px' }}>
              <Label theme={theme} type={type.key} size="small" color={color} roundness="full">Label</Label>
            </Box>
            <Box sx={{ width: '60px' }}>
              <Label theme={theme} type={type.key} size="medium" color={color} roundness="round">Label</Label>
            </Box>
          </Box>
        </Box>
      ))}
    </>
  );

  const codeForType = (typeKey) => (
    `import { Label } from '../components/ui/Label';

// Auto theme: omit the 'theme' prop (uses MUI theme mode)
// Gray
<Label type="${typeKey}" size="small" color="gray" roundness="full">Label</Label>
<Label type="${typeKey}" size="medium" color="gray" roundness="round">Label</Label>
// Primary
<Label type="${typeKey}" size="small" color="primary" roundness="full">Label</Label>
<Label type="${typeKey}" size="medium" color="primary" roundness="round">Label</Label>
// Success
<Label type="${typeKey}" size="small" color="success" roundness="full">Label</Label>
<Label type="${typeKey}" size="medium" color="success" roundness="round">Label</Label>
// Warning
<Label type="${typeKey}" size="small" color="warning" roundness="full">Label</Label>
<Label type="${typeKey}" size="medium" color="warning" roundness="round">Label</Label>
// Error
<Label type="${typeKey}" size="small" color="danger" roundness="full">Label</Label>
<Label type="${typeKey}" size="medium" color="danger" roundness="round">Label</Label>
// Blue
<Label type="${typeKey}" size="small" color="purple" roundness="full">Label</Label>
<Label type="${typeKey}" size="medium" color="purple" roundness="round">Label</Label>`
  );

  const renderTypePair = (type) => (
    <Box key={type.key} sx={{ mb: 6 }}>
      <Typography sx={{ color: '#979AA0', fontFamily: 'Inter', fontSize: '14px', fontWeight: 500, mb: 2 }}>{type.label}</Typography>
      <Box sx={{ display: 'flex', gap: 3 }}>
        <Box sx={{ flex: 1, bgcolor: 'white', p: 3, borderRadius: '8px' }}>
          <Typography sx={{ color: '#2B2D2F', fontFamily: 'Inter', fontSize: '20px', fontWeight: 600, mb: 2 }}>Light</Typography>
          {renderTypeColumnContent(type, 'light')}
        </Box>
        <Box sx={{ flex: 1, bgcolor: '#323539', p: 3, borderRadius: '8px' }}>
          <Typography sx={{ color: '#F9F9F9', fontFamily: 'Inter', fontSize: '20px', fontWeight: 600, mb: 2 }}>Dark</Typography>
          {renderTypeColumnContent(type, 'dark')}
        </Box>
        <Box sx={{ width: '360px', bgcolor: 'white', p: 3, borderRadius: '8px' }}>
          <Typography sx={{ color: '#2B2D2F', fontFamily: 'Inter', fontSize: '20px', fontWeight: 600, mb: 2 }}>Code</Typography>
          <Box component="pre" sx={{ m: 0, p: 1, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto', whiteSpace: 'pre-wrap' }}>
            {codeForType(type.key)}
          </Box>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      {types.map((type) => renderTypePair(type))}

      <Box sx={{ mt: 3, p: 2, border: '1px solid #DDDFE4', borderRadius: '8px', bgcolor: 'white' }}>
        <Typography sx={{ color: '#979AA0', fontFamily: 'Inter', fontSize: '14px', fontWeight: 500, mb: 1 }}>Example</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
          <Label type="dot" size="small" color="primary" roundness="full">Label</Label>
          <Label type="dot" size="medium" color="primary" roundness="round">Label</Label>
        </Box>
        <Box component="pre" sx={{ m: 0, p: 1, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto' }}>
{`// Primary
<Label type="dot" size="small" color="primary" roundness="full">Label</Label>
<Label type="dot" size="medium" color="primary" roundness="round">Label</Label>`}
        </Box>
      </Box>

      <Box sx={{ mt: 3, p: 2, border: '1px solid #DDDFE4', borderRadius: '8px', bgcolor: 'white' }}>
        <Typography sx={{ color: '#979AA0', fontFamily: 'Inter', fontSize: '14px', fontWeight: 500, mb: 1 }}>Usage notes</Typography>
        <Box component="pre" sx={{ m: 0, p: 1, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto' }}>
{`import { Label } from '../components/ui/Label';

// Auto theme: omit the 'theme' prop (uses MUI theme mode)
<Label type="label" size="small" color="gray" roundness="full">Label</Label>
<Label type="leadIcon" size="small" color="primary" />
<Label type="dot" size="small" color="success">Label</Label>
<Label type="xClose" size="small" color="danger" onClose={() => { /* handle */ }} />`}
        </Box>
      </Box>
    </Box>
  );
};
