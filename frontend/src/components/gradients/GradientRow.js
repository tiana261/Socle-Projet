import { Box } from '@mui/material';
import GradientSwatch from './GradientSwatch';

export default function GradientRow({ gradients }) {
  return (
    <Box 
      className="gradient-row" 
      sx={{ 
        display: 'flex', 
        alignItems: 'flex-start', 
        gap: '48px', 
        alignSelf: 'stretch' 
      }}
    >
      {gradients.map((gradient, index) => (
        <GradientSwatch
          key={index}
          gradient={gradient.gradient}
          startNumber={gradient.startNumber}
          startHex={gradient.startHex}
          degree={gradient.degree}
          endNumber={gradient.endNumber}
          endHex={gradient.endHex}
        />
      ))}
    </Box>
  );
}
