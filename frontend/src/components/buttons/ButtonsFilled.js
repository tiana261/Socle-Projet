import React from 'react';
import { Button } from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';
import { ColorTokens } from '../../theme/colors';
import { Check, ChevronRight } from 'lucide-react';

const StyledButton = styled(Button, {
  shouldForwardProp: (prop) =>
    !['$themeMode', '$hierarchy', '$destructive', '$size', '$roundness', '$state'].includes(prop),
})(({ $themeMode, $hierarchy, $destructive, $size, $roundness, $state }) => {
  const paddings = { small: '8px 12px', medium: '10px 14px', large: '12px 16px' };
  const fontSizes = { small: '12px', medium: '14px', large: '16px' };
  const radius = $roundness === 'round' ? 6 : 2;

  const gradient1 = 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)';
  const gradient2 = 'linear-gradient(252deg, #FF4946 12.44%, #FF1A8C 87.56%)';
  const gray = $themeMode === 'dark' ? '#475467' : '#6B7280';
  const dangerDefault = ColorTokens.error['600'];
  const dangerHover = ColorTokens.error['800'];

  const baseBackground = $hierarchy === 'primary' ? ($destructive ? dangerDefault : gradient1) : gray;
  const background =
    $hierarchy === 'primary'
      ? ($destructive
          ? ($state === 'hover' ? dangerHover : baseBackground)
          : ($state === 'hover' ? gradient2 : baseBackground))
      : baseBackground;
  const inactiveBg = $themeMode === 'dark' ? ColorTokens.gray['900'] : ColorTokens.neutral['100'];
  const inactiveText = $themeMode === 'dark' ? ColorTokens.gray['200'] : undefined;

  const ring = $destructive ? '0 0 0 3px rgb(253, 221, 220)' : '0 0 0 2px rgba(127,86,217,0.35)';
  const insetBorder = 'inset 0 0 0 1px rgba(255,255,255,0.5)';
  const shadowSm = '0px 1px 2px 0px rgba(16,24,40,0.04)';
  
  const stateStyles = {
    default: { boxShadow: shadowSm },
    hover: { boxShadow: shadowSm },
    pressed: { boxShadow: `${insetBorder}, ${ring}, ${shadowSm}` },
    inactive: { opacity: 0.4, cursor: 'not-allowed', background: inactiveBg, color: inactiveText },
  };

  return {
    textTransform: 'none',
    border: 'none',
    padding: paddings[$size],
    borderRadius: radius,
    fontSize: fontSizes[$size],
    lineHeight: 1.33,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    color: '#FFF',
    background,
    ...stateStyles[$state],
    '& .MuiButton-startIcon svg, & .MuiButton-endIcon svg': {
      width: '1em',
      height: '1em',
      color: 'inherit',
    },
    '&:hover': {
      opacity: 0.95,
      background:
        $hierarchy === 'primary'
          ? ($destructive ? dangerHover : gradient2)
          : background,
    },
    '&:active': {
      background:
        $hierarchy === 'primary'
          ? ($destructive ? dangerDefault : gradient1)
          : background,
      boxShadow: `${insetBorder}, ${ring}, ${shadowSm}`,
    },
    '&:focus-visible': { boxShadow: `${insetBorder}, ${ring}, ${shadowSm}` },
    '&:disabled': { opacity: 0.4, background: inactiveBg, color: inactiveText },
  };
});

export const ButtonsFilled = ({
  label,
  showLeftIcon = true,
  showRightIcon = true,
  themeMode,
  hierarchy = 'primary',
  destructive = false,
  size = 'small',
  roundness = 'round',
  state = 'default',
  startIcon = <Check size={16} />,
  endIcon = <ChevronRight size={16} />,
  children,
  ...rest
}) => {
  const muiTheme = useTheme();
  const effectiveMode = themeMode ?? muiTheme.palette.mode;
  
  return (
    <StyledButton
      $themeMode={effectiveMode}
      $hierarchy={hierarchy}
      $destructive={destructive}
      $size={size}
      $roundness={roundness}
      $state={state}
      startIcon={showLeftIcon && startIcon ? startIcon : undefined}
      endIcon={showRightIcon && endIcon ? endIcon : undefined}
      disabled={state === 'inactive' || rest.disabled}
      {...rest}
    >
      {label ?? children}
    </StyledButton>
  );
};

export default ButtonsFilled;
