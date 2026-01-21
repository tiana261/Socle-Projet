import React from 'react';
import { Box } from '@mui/material';

const sizeMap = {
  xxSmall: { size: 48, fontSize: 13, labelSize: 0, strokeWidth: 3.6 },
  xSmall: { size: 90, fontSize: 20, labelSize: 0, strokeWidth: 6.75 },
  Small: { size: 120, fontSize: 22, labelSize: 14, strokeWidth: 9 },
  Medium: { size: 160, fontSize: 22, labelSize: 14, strokeWidth: 12 },
  Large: { size: 200, fontSize: 28, labelSize: 14, strokeWidth: 15 },
  xLarge: { size: 240, fontSize: 36, labelSize: 15, strokeWidth: 18 },
  xxLarge: { size: 280, fontSize: 40, labelSize: 15, strokeWidth: 21 },
};

export const ProgressCircle = ({ 
  percentage, 
  size = 'Medium', 
  theme = 'light',
  showLabel = true,
  label = 'Label'
}) => {
  const { size: diameter, fontSize, labelSize, strokeWidth } = sizeMap[size];
  const radius = (diameter - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const center = diameter / 2;

  const textColor = theme === 'light' ? '#323539' : '#F9F9F9';
  const labelColor = theme === 'light' ? '#858C95' : '#979AA0';
  const backgroundColor = theme === 'light' ? '#F8F9FB' : '#252525';
  const borderColor = theme === 'light' ? '#E5E5E7' : '#323539';
  const progressColor = '#596574';

  const getLetterSpacing = () => {
    if (size === 'xxSmall' || size === 'xSmall') return '-0.1px';
    if (size === 'Small' || size === 'Medium') return '-0.01em';
    return '-0.02em';
  };

  return (
    <Box 
      sx={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: diameter,
        height: diameter,
        position: 'relative',
      }}
    >
      <svg width={diameter} height={diameter} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill={backgroundColor}
          stroke={borderColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={progressColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.3s ease' }}
        />
      </svg>
      <Box 
        sx={{
          position: 'absolute',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: diameter,
          height: diameter,
          top: 0,
          left: 0,
        }}
      >
        <Box
          component="span"
          sx={{
            fontFamily: 'Inter',
            fontWeight: 600,
            fontSize: `${fontSize}px`,
            color: textColor,
            letterSpacing: getLetterSpacing(),
            lineHeight: 1.2,
          }}
        >
          {percentage}%
        </Box>
        {showLabel && labelSize > 0 && (
          <Box
            component="span"
            sx={{
              fontFamily: 'Inter',
              fontWeight: 500,
              fontSize: `${labelSize}px`,
              color: labelColor,
              marginTop: size === 'xxLarge' || size === 'xLarge' ? '4px' : '2px',
            }}
          >
            {label}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ProgressCircle;
