import React from 'react';
import { Box } from '@mui/material';
import { Check } from 'lucide-react';

export const Checkbox = ({
  theme = 'light',
  type = 'round',
  state = 'unchecked',
  style = 'stroke',
  size = 'medium',
  checked,
  onChange,
  disabled,
}) => {
  const isChecked = checked ?? (state === 'checked' || state === 'disabled');
  const isDisabled = disabled ?? (state === 'disabled');
  const isFocused = style === 'focused';
  const isFill = style === 'fill';
  
  const sizeMap = {
    small: { box: 16, padding: type === 'radio' ? 4 : 4, icon: 10, innerCircle: 4 },
    medium: { box: 20, padding: type === 'radio' ? 2 : 2, icon: 12, innerCircle: 6 },
  };
  
  const dimensions = sizeMap[size];
  const borderRadius = type === 'square' ? '6px' : type === 'radio' ? '50%' : '128px';
  
  const colors = {
    light: {
      stroke: {
        border: isDisabled ? '#E5E5E7' : isChecked ? '#F86863' : '#E5E5E7',
        bg: isChecked && isFill ? '#F86863' : isFill ? '#F8F9FB' : '#FFF',
        checkmark: isDisabled ? '#E5E5E7' : '#F86863',
        checkmarkFill: isDisabled ? '#FFF' : '#FFF',
      },
      fill: {
        border: isDisabled ? '#E5E5E7' : isChecked ? '#F86863' : '#E5E5E7',
        bg: isDisabled ? (isChecked ? '#E5E5E7' : '#F8F9FB') : (isChecked ? '#F86863' : '#F8F9FB'),
        checkmark: isDisabled ? '#E5E5E7' : '#FFF',
        checkmarkFill: isDisabled ? '#FFF' : '#FFF',
        shadow: 'none',
      },
      focused: {
        border: isDisabled ? '#E5E5E7' : '#F86863',
        bg: isChecked && !isDisabled ? '#F86863' : isDisabled ? '#E5E5E7' : '#F5E6E5',
        checkmark: '#FFF',
        shadow: isDisabled ? '#EFF1F3' : '#B2D5FF',
      },
    },
    dark: {
      stroke: {
        border: isDisabled ? '#323539' : isChecked ? '#F86863' : '#323539',
        bg: isChecked && isFill ? '#F86863' : isFill ? '#252525' : '#181818',
        checkmark: isDisabled ? '#323539' : '#F86863',
        checkmarkFill: isDisabled ? '#525D6A' : '#FFF',
      },
      fill: {
        border: isDisabled ? '#323539' : isChecked ? '#F86863' : '#323539',
        bg: isDisabled ? (isChecked ? '#323539' : '#252525') : (isChecked ? '#F86863' : '#252525'),
        checkmark: isDisabled ? '#525D6A' : '#FFF',
        checkmarkFill: isDisabled ? '#525D6A' : '#FFF',
        shadow: 'none',
      },
      focused: {
        border: isDisabled ? '#323539' : '#F86863',
        bg: isChecked && !isDisabled ? '#F86863' : isDisabled ? '#323539' : '#252525',
        checkmark: isDisabled ? '#525D6A' : '#FFF',
        shadow: '#454D56',
      },
    },
  };
  
  const colorSet = isFill && !isFocused ? colors[theme].fill : (isFocused ? colors[theme].focused : colors[theme].stroke);
  const borderWidth = theme === 'dark' && !isChecked && !isFocused ? '1px' : '2px';
  
  const handleClick = () => {
    if (!isDisabled && onChange) {
      onChange(!isChecked);
    }
  };
  
  return (
    <Box
      onClick={handleClick}
      sx={{
        display: 'flex',
        padding: size === 'small' ? '4px 0' : '2px 0',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          width: `${dimensions.box}px`,
          height: `${dimensions.box}px`,
          padding: isChecked ? `${dimensions.padding}px` : 0,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: borderRadius,
          border: `${borderWidth} solid ${colorSet.border}`,
          backgroundColor: colorSet.bg,
          boxShadow: isFocused ? `0 0 0 3px ${colorSet.shadow}` : 'none',
          position: 'relative',
          transition: 'all 0.2s ease',
        }}
      >
        {type === 'radio' && isChecked && (
          <Box
            sx={{
              width: `${dimensions.innerCircle}px`,
              height: `${dimensions.innerCircle}px`,
              borderRadius: '50%',
              backgroundColor: isFocused || isFill ? colorSet.checkmark : colorSet.border,
            }}
          />
        )}
        {type !== 'radio' && isChecked && (
          <Check
            size={dimensions.icon}
            strokeWidth={size === 'small' ? 2.5 : 2.4}
            color={isFill || isFocused ? colorSet.checkmarkFill : colorSet.checkmark}
            style={{ position: 'absolute' }}
          />
        )}
      </Box>
    </Box>
  );
};

export default Checkbox;
