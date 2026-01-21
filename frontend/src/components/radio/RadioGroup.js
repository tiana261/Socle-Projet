import React, { useState } from 'react';
import { Box } from '@mui/material';
import { ButtonsFilled, ButtonsOutline } from '../buttons';

export const RadioGroup = ({
  options,
  value,
  onChange,
  variant = 'outline',
  size = 'small',
}) => {
  const [internal, setInternal] = useState(value ?? null);
  const selected = value !== undefined ? value : internal;

  const handleClick = (val) => {
    onChange?.(val);
    if (value === undefined) setInternal(val);
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
      {options.map((opt) => {
        const isSelected = selected === opt.value;
        if (variant === 'outline') {
          return (
            <ButtonsOutline
              key={opt.value}
              outlineType="stroke"
              size={size}
              showLeftIcon
              showRightIcon={false}
              state={isSelected ? 'pressed' : 'default'}
              startIcon={
                <Box sx={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '10px',
                  border: '1.25px solid #E5E5E7',
                  background: isSelected ? '#FF1A8C' : '#FFF',
                }} />
              }
              onClick={() => handleClick(opt.value)}
            >
              {opt.label}
            </ButtonsOutline>
          );
        }
        return (
          <ButtonsFilled
            key={opt.value}
            size={size}
            hierarchy="primary"
            showLeftIcon
            showRightIcon={false}
            state={isSelected ? 'pressed' : 'default'}
            startIcon={
              <Box sx={{
                width: '10px',
                height: '10px',
                borderRadius: '10px',
                border: '1.25px solid rgba(255,255,255,0.85)',
                background: isSelected ? '#FFF' : 'transparent',
              }} />
            }
            onClick={() => handleClick(opt.value)}
          >
            {opt.label}
          </ButtonsFilled>
        );
      })}
    </Box>
  );
};

export default RadioGroup;
