import React, { useState } from 'react';
import { Box } from '@mui/material';
import { ChevronDown, ChevronUp, Home } from 'lucide-react';

export const Accordion = ({
  title,
  theme = 'light',
  type = 'box',
  defaultOpen = false,
  leftIcon,
  leftIconColor = '#FF4946',
  showLeftIcon = true,
  showRightIcon = true,
  label,
  children,
  onToggle,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const handleToggle = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    onToggle?.(newState);
  };

  const isDark = theme === 'dark';
  const isBox = type === 'box';

  return (
    <Box
      sx={{
        ...(isBox && {
          borderRadius: '4px',
          border: '1px solid #DDDFE4',
        }),
        bgcolor: isDark ? '#1F2937' : '#FFF',
      }}
    >
      <Box
        onClick={handleToggle}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          cursor: 'pointer',
          px: isBox ? 2 : 0,
          py: isBox ? 1.5 : 1,
          ...(isOpen && isBox && {
            borderBottom: '1px solid #DDDFE4',
          }),
        }}
      >
        {showLeftIcon && (
          <Box sx={{ width: 16, height: 16, flexShrink: 0, color: leftIconColor }}>
            {leftIcon || <Home size={16} strokeWidth={1.5} />}
          </Box>
        )}
        
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, flex: 1 }}>
          <Box
            component="span"
            sx={{
              fontFamily: 'Apax',
              fontWeight: 700,
              fontSize: '14px',
              lineHeight: '18px',
              letterSpacing: '-0.28px',
              color: isDark ? '#F9F9F9' : '#323539',
            }}
          >
            {title}
          </Box>
          
          {label && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                px: 1,
                py: 0.25,
                borderRadius: '4px',
                bgcolor: label.bgColor,
              }}
            >
              {label.dotColor && (
                <Box
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    bgcolor: label.dotColor,
                  }}
                />
              )}
              <Box
                component="span"
                sx={{
                  fontFamily: 'Inter',
                  fontSize: '8px',
                  fontWeight: 400,
                  lineHeight: '11px',
                  letterSpacing: '-0.08px',
                  color: label.color,
                }}
              >
                {label.text}
              </Box>
            </Box>
          )}
        </Box>

        {showRightIcon && (
          <Box sx={{ width: 16, height: 16, flexShrink: 0, color: isDark ? '#F9F9F9' : '#323539' }}>
            {isOpen ? (
              <ChevronUp size={16} strokeWidth={1.5} />
            ) : (
              <ChevronDown size={16} strokeWidth={1.5} />
            )}
          </Box>
        )}
      </Box>

      {isOpen && children && (
        <Box sx={{ p: isBox ? 2 : 1 }}>
          {children}
        </Box>
      )}
    </Box>
  );
};

export default Accordion;
