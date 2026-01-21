import { Box } from '@mui/material';
import ColorSwatch from './ColorSwatch';

export default function ColorRow({ colors }) {
  return (
    <Box className="color-row" sx={{ display: 'flex' }}>
      {colors.map((color, index) => (
        <ColorSwatch
          key={color.label}
          color={`#${color.hexCode}`}
          label={color.label}
          hexCode={color.hexCode}
          isFirst={index === 0}
          isLast={index === colors.length - 1}
        />
      ))}
    </Box>
  );
}
