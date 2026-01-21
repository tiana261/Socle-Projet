import { Box, Typography } from '@mui/material';

export default function ColorSwatch({ color, label, hexCode, isFirst, isLast }) {
  const borderRadius = isFirst ? '3.5px 0 0 3.5px' : isLast ? '0 4px 4px 0' : '0';

  return (
    <Box className="color-swatch" sx={{ display: 'flex', width: '141px', flexDirection: 'column', gap: '11px' }}>
      <Box
        className="color-swatch__color"
        sx={{
          height: '99px',
          width: '100%',
          backgroundColor: color,
          borderRadius,
        }}
      />
      <Box className="color-swatch__info" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5.5px', paddingBottom: '11px' }}>
        <Typography
          className="color-swatch__label"
          sx={{
            color: '#323539',
            fontFamily: 'Inter',
            fontSize: '12px',
            fontWeight: 600,
            lineHeight: '19px',
            letterSpacing: '-0.12px',
          }}
        >
          {label}
        </Typography>
        <Box className="color-swatch__hex" sx={{ display: 'flex', height: '14.5px' }}>
          <Typography
            sx={{
              color: '#858C95',
              fontFamily: 'Inter',
              fontSize: '12px',
              fontWeight: 400,
              lineHeight: '18px',
              letterSpacing: '-0.12px',
            }}
          >
            #
          </Typography>
          <Typography
            sx={{
              color: '#858C95',
              fontFamily: 'Inter',
              fontSize: '12px',
              fontWeight: 400,
              lineHeight: '18px',
              letterSpacing: '-0.12px',
            }}
          >
            {hexCode}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
