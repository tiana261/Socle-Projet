import React from 'react';
import { Box } from '@mui/material';

const sizeMap = {
  Small: { diameter: 160, fontSize: 20, labelSize: 14, strokeWidth: 12, textY: 28, labelY: 48 },
  Medium: { diameter: 200, fontSize: 28, labelSize: 14, strokeWidth: 15, textY: 38, labelY: 58 },
  Large: { diameter: 240, fontSize: 36, labelSize: 15, strokeWidth: 18, textY: 44, labelY: 66 },
  xLarge: { diameter: 280, fontSize: 40, labelSize: 15, strokeWidth: 21, textY: 48, labelY: 70 },
};

export const ProgressSemicircle = ({ 
  percentage, 
  size = 'Large', 
  theme = 'light',
  showLabel = true,
  label = 'Label'
}) => {
  const { diameter, fontSize, labelSize, strokeWidth, textY, labelY } = sizeMap[size];
  const radius = (diameter - strokeWidth) / 2;
  const circumference = Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  
  const textColor = theme === 'light' ? '#323539' : '#F9F9F9';
  const labelColor = theme === 'light' ? '#858C95' : '#979AA0';
  const backgroundColor = theme === 'light' ? '#F8F9FB' : '#252525';
  const borderColor = theme === 'light' ? '#E5E5E7' : '#323539';
  const progressColor = '#596574';

  const paddingX = size === 'Large' ? 26 : size === 'xLarge' ? 32 : size === 'Medium' ? 26 : 12;
  const height = diameter / 2 + textY + labelY + 10;

  return (
    <Box 
      sx={{ 
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        width: diameter,
        height: height,
        paddingLeft: `${paddingX}px`,
        paddingRight: `${paddingX}px`,
      }}
    >
      <Box sx={{ position: 'relative', width: diameter, height: diameter / 2 }}>
        <svg 
          width={diameter} 
          height={diameter / 2}
          viewBox={`0 0 ${diameter} ${diameter / 2}`}
          style={{ position: 'absolute', bottom: 0 }}
        >
          <path
            d={`M ${strokeWidth / 2} ${diameter / 2} A ${radius} ${radius} 0 0 1 ${diameter - strokeWidth / 2} ${diameter / 2}`}
            fill={backgroundColor}
            stroke={borderColor}
            strokeWidth={strokeWidth}
          />
          <path
            d={`M ${strokeWidth / 2} ${diameter / 2} A ${radius} ${radius} 0 0 1 ${diameter - strokeWidth / 2} ${diameter / 2}`}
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
            left: '50%',
            transform: 'translateX(-50%)',
            bottom: 0,
          }}
        >
          <Box
            component="span"
            sx={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 600,
              fontSize: `${fontSize}px`,
              color: textColor,
              letterSpacing: size === 'Small' ? '-0.2px' : size === 'Medium' ? '-0.42px' : size === 'Large' ? '-0.72px' : '-0.8px',
              lineHeight: size === 'Small' ? '28px' : size === 'Medium' ? '38px' : size === 'Large' ? '44px' : '48px',
            }}
          >
            {percentage}%
          </Box>
          {showLabel && (
            <Box
              component="span"
              sx={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
                fontSize: `${labelSize}px`,
                color: labelColor,
                letterSpacing: labelSize === 14 ? '-0.1px' : '0em',
                lineHeight: labelSize === 14 ? '20px' : '22px',
              }}
            >
              {label}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default ProgressSemicircle;
