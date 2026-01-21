import { Box, Typography } from '@mui/material';

const shadowItems = [
  { label: 'Hover', boxShadow: '0 2px 4px -2px rgba(16, 24, 40, 0.05), 0 4px 6px -1px rgba(16, 24, 40, 0.03)' },
  { label: 'XSM', boxShadow: '0 1px 2px 0 rgba(16, 24, 40, 0.04)' },
  { label: 'SM', boxShadow: '0 1px 2px -1px rgba(16, 24, 40, 0.10), 0 1px 3px 0 rgba(16, 24, 40, 0.10)' },
  { label: 'MD', boxShadow: '0 2px 4px -2px rgba(16, 24, 40, 0.10), 0 4px 6px -1px rgba(16, 24, 40, 0.10)' },
  { label: 'LG', boxShadow: '0 4px 6px -4px rgba(16, 24, 40, 0.10), 0 10px 15px -3px rgba(16, 24, 40, 0.10)' },
  { label: 'XL', boxShadow: '0 8px 10px -6px rgba(16, 24, 40, 0.10), 0 20px 25px -5px rgba(16, 24, 40, 0.10)' },
  { label: '2XL', boxShadow: '0 25px 50px -12px rgba(16, 24, 40, 0.25)' },
];

const focusedItems = [
  { label: 'Primary', borderColor: '#3C83EE', boxShadow: '0 0 0 3px #B2D5FF' },
  { label: 'Error', borderColor: '#E33B32', boxShadow: '0 0 0 3px #FDDDDC' },
  { label: 'Warning', borderColor: '#EEA23E', boxShadow: '0 0 0 3px #FFE4C0' },
  { label: 'Success', borderColor: '#2EBF43', boxShadow: '0 0 0 3px #B1EEB9' },
  { label: 'Dark Gray', borderColor: '#252525', boxShadow: '0 0 0 3px #454D56' },
  { label: 'Light Gray', borderColor: '#EAEBF0', boxShadow: '0 0 0 3px #EFF1F3' },
];

const borderRadiusItems = [
  { label: 'XS', value: '4px', borderRadius: '4px' },
  { label: 'S', value: '6px', borderRadius: '6px' },
  { label: 'M', value: '8px', borderRadius: '8px' },
  { label: 'L', value: '12px', borderRadius: '12px' },
  { label: 'XL', value: '14px', borderRadius: '14px' },
  { label: 'Full', value: '100px', borderRadius: '100px' },
];

export default function EffectStylesPalette() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, p: 3, bgcolor: '#FFF', borderRadius: 2 }}>
      <Typography variant="h4" sx={{ fontWeight: 600, color: '#323539' }}>
        Effect Styles
      </Typography>

      <Box>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, color: '#323539' }}>
          Shadows
        </Typography>
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          {shadowItems.map((item) => (
            <Box
              key={item.label}
              sx={{
                display: 'flex',
                width: '200px',
                height: '200px',
                p: 3,
                flexDirection: 'column',
                gap: 2,
                borderRadius: 2,
                border: '1px solid #EAEBF0',
                bgcolor: '#FAFBFC',
              }}
            >
              <Typography variant="h6" sx={{ color: '#858C95' }}>
                {item.label}
              </Typography>
              <Box
                sx={{
                  flex: 1,
                  borderRadius: 1,
                  bgcolor: '#FFF',
                  boxShadow: item.boxShadow,
                }}
              />
            </Box>
          ))}
        </Box>
      </Box>

      <Box>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, color: '#323539' }}>
          Focused Styles
        </Typography>
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          {focusedItems.map((item) => (
            <Box
              key={item.label}
              sx={{
                display: 'flex',
                width: '200px',
                height: '200px',
                p: 3,
                flexDirection: 'column',
                gap: 2,
                borderRadius: 2,
                border: '1px solid #EAEBF0',
                bgcolor: '#FAFBFC',
              }}
            >
              <Typography variant="h6" sx={{ color: '#858C95' }}>
                {item.label}
              </Typography>
              <Box
                sx={{
                  flex: 1,
                  borderRadius: 1,
                  border: `1px solid ${item.borderColor}`,
                  bgcolor: '#FFF',
                  boxShadow: item.boxShadow,
                }}
              />
            </Box>
          ))}
        </Box>
      </Box>

      <Box>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, color: '#323539' }}>
          Border Radius
        </Typography>
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          {borderRadiusItems.map((item) => (
            <Box
              key={item.label}
              sx={{
                display: 'flex',
                width: '200px',
                height: '200px',
                p: 3,
                flexDirection: 'column',
                gap: 2,
                borderRadius: 2,
                border: '1px solid #EAEBF0',
                bgcolor: '#FAFBFC',
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6" sx={{ color: '#858C95' }}>
                  {item.label}
                </Typography>
                <Typography variant="body2" sx={{ color: '#858C95' }}>
                  {item.value}
                </Typography>
              </Box>
              <Box
                sx={{
                  flex: 1,
                  borderRadius: item.borderRadius,
                  border: '1px solid #EAEBF0',
                  bgcolor: '#FFF',
                  boxShadow: '0 0 0 3px #EFF1F3',
                }}
              />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
