import { Box, Typography } from '@mui/material';

export default function GradientSwatch({ 
  gradient, 
  startNumber, 
  startHex, 
  degree, 
  endNumber, 
  endHex 
}) {
  return (
    <Box 
      className="gradient-swatch" 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'flex-start', 
        gap: '16px', 
        flex: '1 0 0' 
      }}
    >
      <Box
        className="gradient-swatch__preview"
        sx={{
          height: '144px',
          alignSelf: 'stretch',
          borderRadius: '6px',
          background: gradient,
        }}
      />
      <Box 
        sx={{ 
          display: 'flex', 
          paddingBottom: '16px', 
          justifyContent: 'center', 
          alignItems: 'flex-end', 
          gap: '16px', 
          alignSelf: 'stretch' 
        }}
      >
        <Box 
          className="gradient-swatch__start" 
          sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'flex-start', 
            gap: startNumber ? '8px' : '-6px', 
            flex: '1 0 0' 
          }}
        >
          {startNumber && (
            <Typography
              sx={{
                width: '71.79px',
                color: '#323539',
                fontFamily: 'Inter',
                fontSize: '18px',
                fontWeight: 600,
                lineHeight: '28px',
                letterSpacing: '-0.1px',
              }}
            >
              {startNumber}
            </Typography>
          )}
          <Box sx={{ display: 'flex', alignItems: 'flex-end', flex: startNumber ? '1 0 0' : 'unset', alignSelf: 'stretch' }}>
            <Typography
              sx={{
                width: '12px',
                color: '#858C95',
                textAlign: 'right',
                fontFamily: 'Inter',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: '26px',
                letterSpacing: '-0.1px',
              }}
            >
              #
            </Typography>
            <Typography
              sx={{
                color: '#858C95',
                textAlign: 'right',
                fontFamily: 'Inter',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: '26px',
                letterSpacing: '-0.1px',
              }}
            >
              {startHex}
            </Typography>
          </Box>
        </Box>
        
        <Typography
          className="gradient-swatch__degree"
          sx={{
            color: '#858C95',
            textAlign: 'center',
            fontFamily: 'Inter',
            fontSize: '18px',
            fontWeight: 400,
            lineHeight: '26px',
            letterSpacing: '-0.1px',
          }}
        >
          {degree}
        </Typography>
        
        <Box 
          className="gradient-swatch__end" 
          sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'flex-end', 
            gap: endNumber ? '8px' : '-6px', 
            flex: '1 0 0' 
          }}
        >
          {endNumber && (
            <Typography
              sx={{
                width: '71.79px',
                color: '#323539',
                textAlign: 'right',
                fontFamily: 'Inter',
                fontSize: '18px',
                fontWeight: 600,
                lineHeight: '28px',
                letterSpacing: '-0.1px',
              }}
            >
              {endNumber}
            </Typography>
          )}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', flex: endNumber ? '1 0 0' : 'unset', alignSelf: 'stretch' }}>
            <Typography
              sx={{
                width: '12px',
                color: '#858C95',
                textAlign: 'right',
                fontFamily: 'Inter',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: '26px',
                letterSpacing: '-0.1px',
              }}
            >
              #
            </Typography>
            <Typography
              sx={{
                color: '#858C95',
                textAlign: 'right',
                fontFamily: 'Inter',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: '26px',
                letterSpacing: '-0.1px',
              }}
            >
              {endHex}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
