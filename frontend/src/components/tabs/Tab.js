import React from 'react';
import { Box } from '@mui/material';

const PlaceholderIcon = ({ theme, state }) => {
  const id = React.useMemo(() => `gradient-${Math.random().toString(36).substr(2, 9)}`, []);
  const strokeColor = state === 'current'
    ? `url(#${id})`
    : theme === 'light' ? '#858C95' : '#979AA0';

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={id} x1="2.22656" y1="8" x2="13.7736" y2="8" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF4946"/>
          <stop offset="1" stopColor="#FF1A8C"/>
        </linearGradient>
      </defs>
      <path
        d="M7.00007 1.91069L3.22656 4.08932C2.60776 4.44658 2.22656 5.10684 2.22656 5.82137V10.1786C2.22656 10.8932 2.60776 11.5534 3.22656 11.9107L7.00007 14.0893C7.61887 14.4466 8.38126 14.4466 9.00007 14.0893L12.7736 11.9107C13.3924 11.5534 13.7736 10.8932 13.7736 10.1786V5.82137C13.7736 5.10684 13.3924 4.44658 12.7736 4.08932L9.00006 1.91069C8.38126 1.55342 7.61887 1.55342 7.00007 1.91069Z"
        stroke={strokeColor}
        strokeWidth="2"
      />
    </svg>
  );
};

const NotificationCounter = ({ theme, state, number }) => {
  const isActive = state === 'current';
  
  const bgColor = isActive 
    ? '#FF4946'
    : theme === 'light' ? '#F8F9FB' : '#252525';
  
  const borderColor = isActive
    ? '#FF4946'
    : theme === 'light' ? '#E5E5E7' : '#323539';
  
  const textColor = isActive 
    ? '#FFF'
    : theme === 'light' ? '#323539' : '#F9F9F9';
  
  return (
    <Box
      sx={{
        display: 'flex',
        minWidth: '18px',
        height: '18px',
        px: '6px',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '20px',
        border: `1px solid ${borderColor}`,
        background: bgColor,
      }}
    >
      <Box
        component="span"
        sx={{
          color: textColor,
          textAlign: 'center',
          fontFamily: 'Inter',
          fontSize: '13px',
          fontWeight: 600,
          lineHeight: '18px',
          letterSpacing: '-0.1px',
        }}
      >
        {number}
      </Box>
    </Box>
  );
};

export const Tab = ({
  label,
  theme = 'light',
  type = 'underline',
  state = 'default',
  showIcon = false,
  customIcon: CustomIcon,
  showBadge = false,
  badgeNumber = 0,
  onClick,
}) => {
  const isCurrent = state === 'current';
  const isHover = state === 'hover';
  const isDark = theme === 'dark';

  const getTextColor = () => {
    if (isCurrent) return 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)';
    if (isHover) return isDark ? '#F9F9F9' : '#323539';
    return isDark ? '#979AA0' : '#858C95';
  };

  const getBgColor = () => {
    if (type === 'fill' || type === 'underlineFill') {
      if (isCurrent) return isDark ? '#252525' : '#F8F9FB';
      if (isHover) return isDark ? '#2B2D2F' : '#FFF';
      return 'transparent';
    }
    return 'transparent';
  };

  const getBorderBottom = () => {
    if (type === 'underline' || type === 'underlineFill') {
      if (isCurrent) return '2px solid #FF4946';
      return '2px solid transparent';
    }
    return 'none';
  };

  const textColor = getTextColor();
  const isGradient = isCurrent;

  return (
    <Box
      onClick={onClick}
      sx={{
        display: 'inline-flex',
        padding: '8px 12px',
        alignItems: 'center',
        gap: '6px',
        cursor: 'pointer',
        background: getBgColor(),
        borderBottom: getBorderBottom(),
        borderRadius: type === 'fill' ? '6px' : 0,
        transition: 'all 0.2s ease',
        '&:hover': {
          background: type === 'fill' || type === 'underlineFill' 
            ? (isDark ? '#2B2D2F' : '#FFF')
            : 'transparent',
        },
      }}
    >
      {showIcon && (
        <Box sx={{ width: 16, height: 16, display: 'flex', alignItems: 'center' }}>
          {CustomIcon ? <CustomIcon /> : <PlaceholderIcon theme={theme} state={state} />}
        </Box>
      )}
      
      <Box
        component="span"
        sx={{
          fontFamily: 'Inter',
          fontSize: '14px',
          fontWeight: 500,
          lineHeight: '20px',
          letterSpacing: '-0.1px',
          ...(isGradient ? {
            background: textColor,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            WebkitTextFillColor: 'transparent',
          } : {
            color: textColor,
          }),
        }}
      >
        {label}
      </Box>

      {showBadge && (
        <NotificationCounter theme={theme} state={state} number={badgeNumber} />
      )}
    </Box>
  );
};

export default Tab;
