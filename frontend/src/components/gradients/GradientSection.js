import { Box, Typography } from '@mui/material';
import GradientRow from './GradientRow';

export default function GradientSection({ title, gradients }) {
  return (
    <Box 
      className="gradient-section" 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'flex-start', 
        gap: '64px', 
        alignSelf: 'stretch' 
      }}
    >
      <Typography
        className="gradient-section__title"
        sx={{
          color: '#323539',
          fontFamily: 'Inter',
          fontSize: '32px',
          fontWeight: 600,
          lineHeight: '42px',
          letterSpacing: '-0.32px',
        }}
      >
        {title}
      </Typography>
      {gradients.map((row, index) => (
        <GradientRow key={index} gradients={row} />
      ))}
    </Box>
  );
}
