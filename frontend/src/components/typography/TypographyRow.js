import { Box, Typography } from '@mui/material';

const Divider = () => (
  <svg width="1" height="15" viewBox="0 0 1 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0.5 0.5L0.499999 14.5" stroke="#979AA0" strokeLinecap="round"/>
  </svg>
);

export default function TypographyRow({
  name,
  weight,
  size,
  lineHeight,
  letterSpacing,
  fontFamily = 'Apax',
  fontSize,
  fontWeight,
  lineHeightValue,
  letterSpacingValue,
}) {
  return (
    <Box
      sx={{
        display: 'flex',
        paddingBottom: '24px',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        alignSelf: 'stretch',
        borderBottom: '1px solid #EAEBF0',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: '72px' }}>
        <Typography
          sx={{
            color: '#323539',
            fontFamily,
            fontSize: `${fontSize}px`,
            fontWeight,
            lineHeight: lineHeightValue,
            letterSpacing: letterSpacingValue,
          }}
        >
          {name}
        </Typography>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
          <Typography
            sx={{
              color: '#858C95',
              fontFamily: 'Inter',
              fontSize: '16px',
              fontWeight: 500,
              lineHeight: '20px',
              letterSpacing: '-0.1px',
            }}
          >
            Weight:
          </Typography>
          <Typography
            sx={{
              color: '#323539',
              fontFamily: 'Inter',
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: '24px',
              letterSpacing: '-0.1px',
            }}
          >
            {weight}
          </Typography>
        </Box>
        <Divider />
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: '4px' }}>
          <Typography
            sx={{
              color: '#858C95',
              fontFamily: 'Inter',
              fontSize: '16px',
              fontWeight: 500,
              lineHeight: '20px',
              letterSpacing: '-0.1px',
            }}
          >
            Size:
          </Typography>
          <Typography
            sx={{
              color: '#323539',
              fontFamily: 'Inter',
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: '24px',
              letterSpacing: '-0.1px',
            }}
          >
            {size}
          </Typography>
        </Box>
        <Divider />
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: '4px' }}>
          <Typography
            sx={{
              color: '#858C95',
              fontFamily: 'Inter',
              fontSize: '16px',
              fontWeight: 500,
              lineHeight: '20px',
              letterSpacing: '-0.1px',
            }}
          >
            Line Height:
          </Typography>
          <Typography
            sx={{
              color: '#323539',
              fontFamily: 'Inter',
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: '24px',
              letterSpacing: '-0.1px',
            }}
          >
            {lineHeight}
          </Typography>
        </Box>
        <Divider />
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: '4px' }}>
          <Typography
            sx={{
              color: '#858C95',
              fontFamily: 'Inter',
              fontSize: '16px',
              fontWeight: 500,
              lineHeight: '20px',
              letterSpacing: '-0.1px',
            }}
          >
            Letter Spacing:
          </Typography>
          <Typography
            sx={{
              color: '#323539',
              fontFamily: 'Inter',
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: '24px',
              letterSpacing: '-0.1px',
            }}
          >
            {letterSpacing}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
