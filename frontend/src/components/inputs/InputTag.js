import React from 'react';
import { Box } from '@mui/material';
import { Info } from 'lucide-react';
import { Tag } from './Tag';

export const InputTag = ({
  label = 'Label',
  placeholder = 'Input text',
  value = '',
  hintText = 'Hint text',
  size = 'small',
  state = 'placeholder',
  theme = 'light',
  error = false,
  showIcon = true,
  tags = ['Label', 'Label'],
  onTagRemove,
  onChange,
  className = ''
}) => {
  const isDisabled = state === 'disabled';
  const isFocused = state === 'focus';
  const hasValue = state === 'filled' || value !== '';

  const getLabelStyles = () => ({
    display: 'block',
    fontSize: '12px',
    fontWeight: 500,
    lineHeight: '16px',
    letterSpacing: '-0.1px',
    marginBottom: '4px',
    color: theme === 'dark' ? '#F9F9F9' : (isDisabled ? '#858C95' : '#323539'),
  });

  const getInputContainerStyles = () => {
    const baseStyles = {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      borderRadius: '6px',
      border: '1px solid',
      height: size === 'small' ? '40px' : '46px',
      padding: size === 'small' ? '10px 16px 10px 12px' : '12px 16px 12px 12px',
      backgroundColor: theme === 'dark' ? '#252525' : '#F8F9FB',
    };

    let borderColor = theme === 'dark' ? '#323539' : '#E5E5E7';
    let boxShadow = 'none';

    if (error && hasValue) {
      borderColor = theme === 'dark' ? '#E33B32' : '#C8322B';
    } else if (error && isFocused) {
      borderColor = theme === 'dark' ? '#E33B32' : '#C8322B';
      boxShadow = theme === 'dark' ? '0 0 0 3px #454D56' : '0 0 0 3px #FDDDDC';
    } else if (isFocused) {
      borderColor = theme === 'dark' ? '#0A77FF' : '#0E69E2';
      boxShadow = theme === 'dark' ? '0 0 0 3px #454D56' : '0 0 0 3px #B2D5FF';
    }

    return { ...baseStyles, borderColor, boxShadow };
  };

  const getInputStyles = () => {
    let textColor = theme === 'dark' ? '#F9F9F9' : '#323539';

    if (!hasValue) {
      textColor = theme === 'dark' ? '#979AA0' : '#858C95';
    } else if (error && (state === 'filled' || state === 'focus')) {
      textColor = theme === 'dark' ? '#E33B32' : '#C8322B';
    }

    return {
      flex: 1,
      backgroundColor: 'transparent',
      border: 0,
      outline: 'none',
      fontSize: '12px',
      fontWeight: 500,
      lineHeight: '16px',
      letterSpacing: '-0.1px',
      color: textColor,
      '&::placeholder': {
        color: error && (state === 'filled' || state === 'focus')
          ? (theme === 'dark' ? '#E33B32' : '#C8322B')
          : (theme === 'dark' ? '#979AA0' : '#858C95'),
      },
    };
  };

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

  const getTagVariant = () => {
    if (state === 'placeholder') return 'gray';
    if (error && (state === 'filled' || state === 'focus')) return 'danger';
    return 'primary';
  };

  return (
    <Box className={className}>
      {label && <Box component="label" sx={getLabelStyles()}>{label}</Box>}

      <Box sx={getInputContainerStyles()}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
          {tags.map((tag, index) => (
            <Tag
              key={index}
              label={tag}
              variant={getTagVariant()}
              disabled={isDisabled}
              theme={theme}
              onRemove={onTagRemove ? () => onTagRemove(index) : undefined}
            />
          ))}

          <Box
            component="input"
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            disabled={isDisabled}
            sx={getInputStyles()}
          />
        </Box>

        {showIcon && (
          <Info size={20} strokeWidth={1.5} color={getIconColor()} />
        )}
      </Box>

      {hintText && <Box component="span" sx={getHintTextStyles()}>{hintText}</Box>}
    </Box>
  );
};

export default InputTag;
