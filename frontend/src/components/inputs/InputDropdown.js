import React, { useState } from 'react';
import { Box } from '@mui/material';
import { Info, ChevronDown } from 'lucide-react';

export const InputDropdown = ({
  label = 'Label',
  placeholder = 'Input text',
  value = '',
  hintText = 'Hint text',
  size = 'small',
  state = 'placeholder',
  theme = 'light',
  error = false,
  showIcon = true,
  dropdownValue = 'EUR',
  dropdownOptions = ['EUR', 'USD', 'GBP'],
  onDropdownChange,
  onChange,
  className = '',
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const isDisabled = state === 'disabled';
  const isFocused = state === 'focus';
  const hasValue = state === 'filled' || value !== '';

  const handleDropdownClick = () => {
    if (!isDisabled) {
      setIsDropdownOpen(!isDropdownOpen);
    }
  };

  const handleOptionClick = (option) => {
    if (onDropdownChange) {
      onDropdownChange(option);
    }
    setIsDropdownOpen(false);
  };

  const getLabelStyles = () => ({
    display: 'block',
    fontSize: '12px',
    fontWeight: 500,
    lineHeight: '16px',
    letterSpacing: '-0.1px',
    marginBottom: '4px',
    color: theme === 'dark' ? '#F9F9F9' : (isDisabled ? '#858C95' : '#323539'),
  });

  const getContainerStyles = () => {
    let boxShadow = 'none';

    if (error && isFocused) {
      boxShadow = theme === 'dark' ? '0 0 0 3px #454D56' : '0 0 0 3px #FDDDDC';
    } else if (isFocused) {
      boxShadow = theme === 'dark' ? '0 0 0 3px #454D56' : '0 0 0 3px #B2D5FF';
    }

    return {
      display: 'flex',
      alignItems: 'center',
      borderRadius: '6px',
      overflow: 'hidden',
      boxShadow,
    };
  };

  const getInputBoxStyles = () => {
    const baseStyles = {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      flex: 1,
      border: '1px solid',
      borderRight: 0,
      borderTopLeftRadius: '6px',
      borderBottomLeftRadius: '6px',
      height: size === 'small' ? '40px' : '46px',
      padding: size === 'small' ? '8px 16px' : '12px 16px',
      backgroundColor: theme === 'dark' ? '#252525' : '#F8F9FB',
    };

    let borderColor = theme === 'dark' ? '#323539' : '#E5E5E7';

    if (error && hasValue) {
      borderColor = theme === 'dark' ? '#E33B32' : '#C8322B';
    } else if (error && isFocused) {
      borderColor = theme === 'dark' ? '#E33B32' : '#C8322B';
    } else if (isFocused) {
      borderColor = '#3B82F6';
    }

    return { ...baseStyles, borderColor };
  };

  const getDropdownStyles = () => {
    const baseStyles = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '6px',
      border: '1px solid',
      borderLeft: 0,
      borderTopRightRadius: '6px',
      borderBottomRightRadius: '6px',
      height: size === 'small' ? '40px' : '46px',
      padding: size === 'small' ? '10px 12px' : '10px 14px',
      backgroundColor: theme === 'dark' ? '#323539' : '#F8F9FB',
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      position: 'relative',
    };

    let borderColor = theme === 'dark' ? '#323539' : '#E5E5E7';

    if (error && hasValue) {
      borderColor = theme === 'dark' ? '#E33B32' : '#C8322B';
    } else if (error && isFocused) {
      borderColor = theme === 'dark' ? '#E33B32' : '#C8322B';
    } else if (isFocused) {
      borderColor = theme === 'dark' ? '#0A77FF' : '#0E69E2';
    }

    return { ...baseStyles, borderColor };
  };

  const getInputStyles = () => {
    let textColor = theme === 'dark' ? '#F9F9F9' : '#323539';

    if (!hasValue) {
      textColor = theme === 'dark' ? '#979AA0' : '#858C95';
    } else if (error && hasValue) {
      textColor = theme === 'dark' ? '#E33B32' : '#C8322B';
    }

    return {
      flex: 1,
      backgroundColor: 'transparent',
      border: 0,
      outline: 'none',
      fontSize: '15px',
      fontWeight: hasValue ? 500 : 400,
      lineHeight: '22px',
      color: textColor,
      '&::placeholder': {
        color: theme === 'dark' ? '#979AA0' : '#858C95',
      },
    };
  };

  const getDropdownTextStyles = () => ({
    fontSize: '14px',
    fontWeight: 600,
    lineHeight: '20px',
    color: isDisabled
      ? (theme === 'dark' ? '#979AA0' : '#858C95')
      : (theme === 'dark' ? '#F9F9F9' : '#323539'),
  });

  const getHintTextStyles = () => {
    let color = theme === 'dark' ? '#979AA0' : '#858C95';

    if (error && (hasValue || isFocused)) {
      color = theme === 'dark' ? '#E33B32' : '#C8322B';
    }

    return {
      display: 'block',
      fontSize: '12px',
      fontWeight: 500,
      lineHeight: '16px',
      letterSpacing: '-0.1px',
      marginTop: '4px',
      color,
    };
  };

  const getIconColor = () => {
    if (error && (hasValue || isFocused)) {
      return theme === 'dark' ? '#E33B32' : '#C8322B';
    }
    return theme === 'dark' ? '#979AA0' : '#858C95';
  };

  const getChevronColor = () => {
    if (isDisabled) {
      return theme === 'dark' ? '#979AA0' : '#858C95';
    }
    return theme === 'dark' ? '#F9F9F9' : '#323539';
  };

  return (
    <Box className={className}>
      {label && <Box component="label" sx={getLabelStyles()}>{label}</Box>}

      <Box sx={getContainerStyles()}>
        <Box sx={getInputBoxStyles()}>
          <Box
            component="input"
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            disabled={isDisabled}
            sx={getInputStyles()}
          />

          {showIcon && (
            <Info size={20} strokeWidth={1.5} color={getIconColor()} />
          )}
        </Box>

        <Box onClick={handleDropdownClick} sx={getDropdownStyles()}>
          <Box component="span" sx={getDropdownTextStyles()}>
            {dropdownValue}
          </Box>
          <ChevronDown size={20} strokeWidth={1.67} color={getChevronColor()} />

          {isDropdownOpen && (
            <Box
              sx={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: '4px',
                backgroundColor: theme === 'dark' ? '#2B2D2F' : 'white',
                border: '1px solid',
                borderColor: theme === 'dark' ? '#454D56' : '#E5E5E7',
                borderRadius: '6px',
                boxShadow: '0 1px 2px 0 rgba(16, 24, 40, 0.04)',
                zIndex: 10,
                minWidth: '112px',
              }}
            >
              {dropdownOptions.map((option, index) => (
                <Box
                  key={index}
                  onClick={() => handleOptionClick(option)}
                  sx={{
                    padding: '8px 12px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 400,
                    color: theme === 'dark' ? '#F9F9F9' : '#323539',
                    '&:hover': {
                      backgroundColor: theme === 'dark' ? '#323539' : '#E5E5E7',
                    },
                  }}
                >
                  {option}
                </Box>
              ))}
            </Box>
          )}
        </Box>
      </Box>

      {hintText && <Box component="span" sx={getHintTextStyles()}>{hintText}</Box>}
    </Box>
  );
};

export default InputDropdown;
