import { Box, Typography } from '@mui/material';
import ColorRow from './ColorRow';

export default function ColorSection({ title, colors }) {
  return (
    <Box className="color-section" sx={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <Typography
        className="color-section__title"
        sx={{
          color: '#323539',
          fontFamily: 'Inter',
          fontSize: '22px',
          fontWeight: 600,
          lineHeight: '29px',
          letterSpacing: '-0.33px',
        }}
      >
        {title}
      </Typography>
      <ColorRow colors={colors} />
    </Box>
  );
}
