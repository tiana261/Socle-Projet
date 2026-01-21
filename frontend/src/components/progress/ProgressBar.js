import React from 'react';
import { Box } from '@mui/material';

export const ProgressBar = ({ 
  percentage, 
  theme = 'light',
  labelPosition = 'right',
  width = 320
}) => {
  const backgroundColor = theme === 'light' ? '#ECF4FC' : '#2B2D2F';
  const textColor = theme === 'light' ? '#323539' : '#F9F9F9';
  const progressWidth = Math.max(8, (percentage / 100) * width);

  const label = (
    <Box
      component="span"
      sx={{
        fontFamily: 'Inter',
        fontWeight: 500,
        fontSize: '14px',
        color: textColor,
        letterSpacing: '-0.1px',
        lineHeight: '20px',
        whiteSpace: 'nowrap',
      }}
    >
      {percentage}%
    </Box>
  );

  const tooltip = (
    <Box 
      sx={{
        position: 'absolute',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        left: progressWidth - 4,
        transform: 'translateX(-50%)',
        ...(labelPosition === 'top' ? { bottom: '24px' } : { top: '24px' }),
      }}
    >
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8px 12px',
          background: theme === 'light' ? '#FFF' : '#181818',
          border: `1px solid ${theme === 'light' ? '#E5E5E7' : '#323539'}`,
          borderRadius: '6px',
          boxShadow: theme === 'light' 
            ? '0 1px 2px rgba(16, 24, 40, 0.04)' 
            : '0 1px 3px rgba(16, 24, 40, 0.10), 0 1px 2px rgba(16, 24, 40, 0.10)',
        }}
      >
        <Box
          component="span"
          sx={{
            fontFamily: 'Inter',
            fontWeight: 600,
            fontSize: '15px',
            color: textColor,
            lineHeight: '22px',
          }}
        >
          {percentage}%
        </Box>
        <Box
          sx={{
            position: 'absolute',
            width: 0,
            height: 0,
            borderLeft: '5px solid transparent',
            borderRight: '5px solid transparent',
            ...(labelPosition === 'top' 
              ? {
                  bottom: '-5px',
                  borderTop: `5px solid ${theme === 'light' ? '#E5E5E7' : '#323539'}`,
                }
              : {
                  top: '-5px',
                  borderBottom: `5px solid ${theme === 'light' ? '#E5E5E7' : '#323539'}`,
                }),
          }}
        />
      </Box>
    </Box>
  );

  if (labelPosition === 'off') {
    return (
      <Box sx={{ position: 'relative', width, height: 8 }}>
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            borderRadius: '128px',
            background: backgroundColor,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: progressWidth,
            height: 8,
            borderRadius: '128px',
            background: 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)',
            transition: 'width 0.3s ease',
          }}
        />
      </Box>
    );
  }

  if (labelPosition === 'right') {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: 'auto' }}>
        <Box sx={{ position: 'relative', width, height: 8, flex: '0 0 auto' }}>
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              borderRadius: '128px',
              background: backgroundColor,
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: progressWidth,
              height: 8,
              borderRadius: '128px',
              background: 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)',
              transition: 'width 0.3s ease',
            }}
          />
        </Box>
        {label}
      </Box>
    );
  }

  return (
    <Box sx={{ position: 'relative', width, height: 70 }}>
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          right: 0,
          ...(labelPosition === 'top' ? { bottom: 0 } : { top: 0 }),
          height: 8,
          borderRadius: '128px',
          background: backgroundColor,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          left: 0,
          ...(labelPosition === 'top' ? { bottom: 0 } : { top: 0 }),
          width: progressWidth,
          height: 8,
          borderRadius: '128px',
          background: 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)',
          transition: 'width 0.3s ease',
        }}
      />
      {tooltip}
    </Box>
  );
};

export default ProgressBar;
