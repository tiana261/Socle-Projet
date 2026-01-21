import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { RadioGroup } from './RadioGroup';

export const RadioGroupSection = () => {
  const [selected1, setSelected1] = useState('option1');
  const [selected2, setSelected2] = useState('option2');

  const options = [
    { label: 'Option 1', value: 'option1' },
    { label: 'Option 2', value: 'option2' },
    { label: 'Option 3', value: 'option3' },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          Outline Variant
        </Typography>
        <RadioGroup
          options={options}
          value={selected1}
          onChange={setSelected1}
          variant="outline"
          size="small"
        />
      </Box>

      <Box>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          Filled Variant
        </Typography>
        <RadioGroup
          options={options}
          value={selected2}
          onChange={setSelected2}
          variant="filled"
          size="small"
        />
      </Box>

      <Box sx={{ p: 2, bgcolor: '#f8f9fa', borderRadius: 1 }}>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          Usage
        </Typography>
        <Box component="pre" sx={{ m: 0, fontSize: 12, fontFamily: 'monospace', overflow: 'auto' }}>
{`import { RadioGroup } from './components/radio';

const options = [
  { label: 'Option 1', value: 'option1' },
  { label: 'Option 2', value: 'option2' },
];

<RadioGroup
  options={options}
  value={selected}
  onChange={setSelected}
  variant="outline" // or "filled"
  size="small"
/>`}
        </Box>
      </Box>
    </Box>
  );
};

export default RadioGroupSection;
