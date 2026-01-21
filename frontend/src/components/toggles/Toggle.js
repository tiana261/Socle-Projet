import React from 'react';
import { Box } from '@mui/material';

export const Toggle = ({
  theme = 'light',
  size = 'small',
  state = 'active',
  checked = false,
  onChange,
  disabled = false,
}) => {
  const isSmall = size === 'small';
  const isDisabled = disabled || state === 'disabled';
  
  const toggleWidth = isSmall ? '27.2px' : '35px';
  const toggleHeight = isSmall ? '16px' : '20px';
  const buttonSize = isSmall ? '12.8px' : '16.667px';
  const padding = '2px';
  const shadowSize = isSmall ? '2.4px' : '2.5px';

  const getBackgroundColor = () => {
    if (isDisabled) {
      return theme === 'light' ? '#F8F9FB' : '#2B2D2F';
    }
    if (checked) {
      return '#F86863';
    }
    return theme === 'light' ? '#E5E5E7' : '#2B2D2F';
  };

  const getButtonColor = () => {
    if (isDisabled) {
      return theme === 'light' ? '#E5E5E7' : '#525D6A';
    }
    if (checked) {
      return '#FFF';
    }
    return theme === 'light' ? '#FFF' : '#979AA0';
  };

  const getFocusBoxShadow = () => {
    if (state !== 'focused') return 'none';
    
    if (checked) {
      return theme === 'light' 
        ? `0 0 0 ${shadowSize} #B2D5FF`
        : `0 0 0 ${shadowSize} #454D56`;
    }
    return theme === 'light'
      ? `0 0 0 ${shadowSize} #EFF1F3`
      : `0 0 0 ${shadowSize} #454D56`;
  };

  const handleClick = () => {
    if (!isDisabled && onChange) {
      onChange(!checked);
    }
  };

  const getButtonBoxShadow = () => {
    if (isDisabled && theme === 'dark' && !checked) {
      return 'none';
    }
    const shadowValue = isSmall ? '0.8px' : '0.833px';
    const blur1 = isSmall ? '1.6px' : '1.667px';
    const blur2 = isSmall ? '2.4px' : '2.5px';
    const offset = isSmall ? '-0.8px' : '-0.833px';
    
    return `0 ${shadowValue} ${blur1} ${offset} rgba(16, 24, 40, 0.10), 0 ${shadowValue} ${blur2} 0 rgba(16, 24, 40, 0.10)`;
  };

  return (
    <Box
      sx={{
        display: 'flex',
        padding: isSmall ? '4px 0' : '2px 0',
        alignItems: 'flex-start',
        gap: '8px',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
      }}
      onClick={handleClick}
    >
      <Box
        sx={{
          display: 'flex',
          width: toggleWidth,
          height: toggleHeight,
          padding: padding,
          justifyContent: checked ? 'flex-end' : 'flex-start',
          alignItems: 'center',
          borderRadius: '16px',
          backgroundColor: getBackgroundColor(),
          boxShadow: getFocusBoxShadow(),
          transition: 'all 0.2s ease-in-out',
        }}
      >
        <Box
          sx={{
            width: buttonSize,
            height: buttonSize,
            flexShrink: 0,
            borderRadius: '128px',
            backgroundColor: getButtonColor(),
            boxShadow: getButtonBoxShadow(),
            transition: 'all 0.2s ease-in-out',
          }}
        />
      </Box>
    </Box>
  );
};

export default Toggle;
