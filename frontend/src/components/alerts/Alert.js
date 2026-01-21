import React from 'react';
import { Box, IconButton } from '@mui/material';
import { X } from 'lucide-react';

const getVariantColors = (variant, theme, type) => {
  const colors = {
    info: {
      lightBorder: type === 'color' ? '#FF4946' : '#E5E5E7',
      darkBorder: type === 'color' ? '#FF4946' : '#323539',
      lightBg: type === 'color' ? '#F5F5F5' : '#FFF',
      darkBg: type === 'color' ? '#252525' : '#181818',
      lightText: type === 'color' ? '#2B2D2F' : '#323539',
      darkText: type === 'color' ? '#F9F9F9' : '#F9F9F9',
      lightSecondary: type === 'color' ? '#2B2D2F' : '#858C95',
      darkSecondary: type === 'color' ? '#979AA0' : '#979AA0',
      closeLight: type === 'color' ? '#2B2D2F' : '#858C95',
      closeDark: type === 'color' ? '#F9F9F9' : '#979AA0',
    },
    warning: {
      lightBorder: type === 'color' ? '#D78100' : '#E5E5E7',
      darkBorder: type === 'color' ? '#FFD08A' : '#323539',
      lightBg: type === 'color' ? '#FFFAF2' : '#FFF',
      darkBg: type === 'color' ? '#252525' : '#181818',
      lightText: type === 'color' ? '#323539' : '#323539',
      darkText: type === 'color' ? '#F9F9F9' : '#F9F9F9',
      lightSecondary: type === 'color' ? '#323539' : '#858C95',
      darkSecondary: type === 'color' ? '#979AA0' : '#979AA0',
      closeLight: type === 'color' ? '#EEA23E' : '#858C95',
      closeDark: type === 'color' ? '#979AA0' : '#979AA0',
    },
    error: {
      lightBorder: type === 'color' ? '#C8322B' : '#E5E5E7',
      darkBorder: type === 'color' ? '#F27C78' : '#323539',
      lightBg: type === 'color' ? '#FFEFEE' : '#FFF',
      darkBg: type === 'color' ? '#252525' : '#181818',
      lightText: type === 'color' ? '#323539' : '#323539',
      darkText: type === 'color' ? '#F9F9F9' : '#F9F9F9',
      lightSecondary: type === 'color' ? '#323539' : '#858C95',
      darkSecondary: type === 'color' ? '#979AA0' : '#979AA0',
      closeLight: type === 'color' ? '#C8322B' : '#858C95',
      closeDark: type === 'color' ? '#979AA0' : '#979AA0',
    },
    success: {
      lightBorder: type === 'color' ? '#2AA63C' : '#E5E5E7',
      darkBorder: type === 'color' ? '#71E382' : '#323539',
      lightBg: type === 'color' ? '#F3FFF6' : '#FFF',
      darkBg: type === 'color' ? '#252525' : '#181818',
      lightText: type === 'color' ? '#323539' : '#323539',
      darkText: type === 'color' ? '#F9F9F9' : '#F9F9F9',
      lightSecondary: type === 'color' ? '#323539' : '#858C95',
      darkSecondary: type === 'color' ? '#979AA0' : '#979AA0',
      closeLight: type === 'color' ? '#2AA63C' : '#858C95',
      closeDark: type === 'color' ? '#979AA0' : '#979AA0',
    },
  };

  const variantColor = colors[variant];
  return {
    border: theme === 'light' ? variantColor.lightBorder : variantColor.darkBorder,
    bg: theme === 'light' ? variantColor.lightBg : variantColor.darkBg,
    text: theme === 'light' ? variantColor.lightText : variantColor.darkText,
    secondary: theme === 'light' ? variantColor.lightSecondary : variantColor.darkSecondary,
    close: theme === 'light' ? variantColor.closeLight : variantColor.closeDark,
  };
};

export const Alert = ({
  type = 'white',
  variant = 'info',
  theme = 'light',
  size = 'desktop',
  title = 'Alert Title',
  message = 'Alert message goes here',
  onClose,
  children,
  selected = false,
}) => {
  const colors = getVariantColors(variant, theme, type);
  const isDesktop = size === 'desktop';
  
  let selectedShadow = '0 0 0 1.875px rgba(0,0,0,0.1)';
  if (variant === 'info' && type === 'white') {
    selectedShadow = '0 0 0 1.875px #F5E6E5';
  }

  return (
    <Box
      sx={{
        display: 'inline-flex',
        padding: isDesktop ? '15px' : '10px',
        justifyContent: 'center',
        alignItems: 'flex-start',
        gap: '10px',
        borderRadius: '7.5px',
        border: `0.625px solid ${colors.border}`,
        background: colors.bg,
        boxShadow: selected 
          ? `${selectedShadow}, 0 0.625px 1.25px 0 rgba(16, 24, 40, 0.04)`
          : '0 0.625px 1.25px 0 rgba(16, 24, 40, 0.04)',
        width: isDesktop ? '625px' : '225px',
        position: 'relative',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          width: isDesktop ? '575px' : 'auto',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '5px',
          flex: '1 0 0',
        }}
      >
        <Box
          component="span"
          sx={{
            fontFamily: 'Inter',
            fontSize: isDesktop ? '15px' : '13px',
            fontWeight: 600,
            lineHeight: isDesktop ? '22px' : '18px',
            color: colors.text,
          }}
        >
          {title}
        </Box>
        <Box
          component="span"
          sx={{
            fontFamily: 'Inter',
            fontSize: isDesktop ? '14px' : '12px',
            fontWeight: 400,
            lineHeight: isDesktop ? '20px' : '16px',
            letterSpacing: '-0.1px',
            color: colors.secondary,
          }}
        >
          {message || children}
        </Box>
      </Box>
      {onClose && (
        <IconButton
          onClick={onClose}
          sx={{
            padding: 0,
            width: '20px',
            height: '20px',
            color: colors.close,
            '&:hover': {
              backgroundColor: 'transparent',
              opacity: 0.7,
            },
          }}
        >
          <X size={20} />
        </IconButton>
      )}
    </Box>
  );
};

export default Alert;
