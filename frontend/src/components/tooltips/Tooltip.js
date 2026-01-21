import React from 'react';
import { Box } from '@mui/material';

export const Tooltip = ({
  theme = 'light',
  direction = 'top',
  showDescription = false,
  header = 'Tooltip',
  description = 'Lorem ipsum dolor sit amet',
}) => {
  const isLight = theme === 'light';
  const hasDescription = showDescription;

  const bgColor = isLight ? '#FFF' : '#252525';
  const strokeColor = isLight ? '#E5E5E7' : '#323539';
  const headerColor = isLight ? '#323539' : '#F9F9F9';
  const descriptionColor = isLight ? '#858C95' : '#979AA0';

  const boxShadow = isLight 
    ? '0px 1px 2px 0px rgba(16, 24, 40, 0.04)' 
    : '0px 1px 3px 0px rgba(16, 24, 40, 0.10), 0px 1px 2px 0px rgba(16, 24, 40, 0.10)';

  const getArrowStyles = () => {
    const baseArrow = {
      content: '""',
      position: 'absolute',
      width: 0,
      height: 0,
    };

    switch (direction) {
      case 'top':
        return {
          ...baseArrow,
          bottom: '-5px',
          left: '50%',
          transform: 'translateX(-50%)',
          borderLeft: '5px solid transparent',
          borderRight: '5px solid transparent',
          borderTop: `5px solid ${bgColor}`,
          filter: `drop-shadow(0px 1px 0px ${strokeColor})`,
        };
      case 'bottom':
        return {
          ...baseArrow,
          top: '-5px',
          left: '50%',
          transform: 'translateX(-50%)',
          borderLeft: '5px solid transparent',
          borderRight: '5px solid transparent',
          borderBottom: `5px solid ${bgColor}`,
          filter: `drop-shadow(0px -1px 0px ${strokeColor})`,
        };
      case 'left':
        return {
          ...baseArrow,
          right: '-5px',
          top: '50%',
          transform: 'translateY(-50%)',
          borderTop: '5px solid transparent',
          borderBottom: '5px solid transparent',
          borderLeft: `5px solid ${bgColor}`,
          filter: `drop-shadow(1px 0px 0px ${strokeColor})`,
        };
      case 'right':
        return {
          ...baseArrow,
          left: '-5px',
          top: '50%',
          transform: 'translateY(-50%)',
          borderTop: '5px solid transparent',
          borderBottom: '5px solid transparent',
          borderRight: `5px solid ${bgColor}`,
          filter: `drop-shadow(-1px 0px 0px ${strokeColor})`,
        };
      default:
        return baseArrow;
    }
  };

  return (
    <Box
      sx={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0px',
        padding: '8px 12px',
        borderRadius: '6px',
        background: bgColor,
        border: `1px solid ${strokeColor}`,
        boxShadow: boxShadow,
        minWidth: hasDescription ? '204px' : 'auto',
        maxWidth: hasDescription ? '300px' : 'auto',
        position: 'relative',
        '&::before': getArrowStyles(),
      }}
    >
      <Box
        sx={{
          color: headerColor,
          textAlign: 'center',
          fontFamily: 'Inter',
          fontSize: '11px',
          fontWeight: 600,
          lineHeight: '15px',
          letterSpacing: '-0.01px',
        }}
      >
        {header}
      </Box>
      {hasDescription && (
        <Box
          sx={{
            color: descriptionColor,
            textAlign: 'center',
            fontFamily: 'Inter',
            fontSize: '10px',
            fontWeight: 500,
            lineHeight: '14px',
            letterSpacing: '-0.01px',
          }}
        >
          {description}
        </Box>
      )}
    </Box>
  );
};

export default Tooltip;
