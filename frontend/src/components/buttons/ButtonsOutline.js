import React from 'react';
import { Button } from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';
import { ColorTokens } from '../../theme/colors';
import { Check, ChevronRight } from 'lucide-react';

const StyledButton = styled(Button, {
  shouldForwardProp: (prop) => !['$themeMode', '$size', '$roundness', '$state', '$kind'].includes(prop),
})(({ $themeMode, $size, $roundness, $state, $kind }) => {
  const paddings = { small: '8px 12px', medium: '10px 14px', large: '12px 16px' };
  const fontSizes = { small: '12px', medium: '14px', large: '16px' };
  const radius = $roundness === 'round' ? 6 : 2;

  const baseBorderLight = ColorTokens.neutral['600'];
  const baseBorderDark = ColorTokens.gray['600'];
  const baseBorder = $kind === 'danger' ? ColorTokens.error['600'] : ($themeMode === 'dark' ? baseBorderDark : baseBorderLight);
  const hoverBorder = $kind === 'stroke'
    ? ColorTokens.fushia['500']
    : ($kind === 'danger' ? ColorTokens.error['700'] : baseBorder);
  const textLight = '#323539';
  const textDark = '#E6E8EB';
  const inactiveBg = $themeMode === 'dark' ? 'transparent' : ColorTokens.neutral['100'];
  const inactiveText = $themeMode === 'dark' ? ColorTokens.gray['200'] : textLight;
  const borderColor = $state === 'hover' ? hoverBorder : baseBorder;
  const activeText = $kind === 'danger' ? ColorTokens.error['600'] : ($themeMode === 'dark' ? textDark : textLight);
  const borderCss = $kind === 'text'
    ? 'none'
    : (($kind === 'danger' && $state === 'hover')
      ? `0.227px solid ${hoverBorder}`
      : `1px solid ${borderColor}`);

  const pressedShadow = '0 0 0 0.68px #EFF1F3';
  const ring = '0 0 0 2px rgba(127,86,217,0.35)';
  const insetBorder = 'inset 0 0 0 1px rgba(255,255,255,0.5)';
  const shadowSm = '0px 1px 2px 0px rgba(16,24,40,0.04)';
  const hoverBgDanger = ColorTokens.error['50'];
  const hoverShadowDanger = '0 0.227px 0.453px 0 rgba(16,24,40,0.04)';
  const pressedShadowDanger = '0 0 0 0.68px #FDDDDC';
  const gradientText = 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)';

  return {
    textTransform: 'none',
    border: borderCss,
    padding: paddings[$size],
    borderRadius: radius,
    fontSize: fontSizes[$size],
    lineHeight: 1.33,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    color: $state === 'inactive' ? inactiveText : activeText,
    background: $state === 'inactive' ? inactiveBg : ($kind === 'danger' && $state === 'hover' ? hoverBgDanger : 'transparent'),
    boxShadow: $kind === 'text'
      ? 'none'
      : (($kind === 'danger' && $state === 'hover')
        ? hoverShadowDanger
        : ($state === 'pressed' ? ($kind === 'danger' ? pressedShadowDanger : pressedShadow) : shadowSm)),
    '& .MuiButton-startIcon svg, & .MuiButton-endIcon svg': {
      width: '1em',
      height: '1em',
      color: 'inherit',
    },
    '&:hover': {
      opacity: 0.95,
      borderColor: hoverBorder,
      border: $kind === 'danger' ? `0.227px solid ${hoverBorder}` : ($kind === 'text' ? 'none' : undefined),
      background: $kind === 'danger' ? hoverBgDanger : 'transparent',
      boxShadow: $kind === 'text' ? 'none' : ($kind === 'danger' ? hoverShadowDanger : shadowSm),
    },
    '&:active': {
      boxShadow: $kind === 'text' ? 'none' : ($kind === 'danger' ? pressedShadowDanger : pressedShadow),
      borderColor: $kind === 'danger' ? ColorTokens.error['600'] : baseBorder,
      border: $kind === 'text' ? 'none' : undefined,
      background: $kind === 'text' ? 'transparent' : undefined,
    },
    '&:focus-visible': { boxShadow: `${insetBorder}, ${ring}, ${shadowSm}` },
    '&:disabled': {
      opacity: 0.4,
      color: inactiveText,
      background: inactiveBg,
      borderColor: $themeMode === 'dark' ? baseBorderDark : baseBorderLight,
    },
    ...( $kind === 'text' && $state === 'hover' ? {
      '& .btn-label': {
        backgroundImage: gradientText,
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
        WebkitTextFillColor: 'transparent',
      },
      '& .MuiButton-startIcon svg, & .MuiButton-endIcon svg': {
        color: '#FF1A8C',
      },
    } : {}),
    ...( $kind === 'text' ? {
      '&:hover .btn-label': {
        backgroundImage: gradientText,
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
        WebkitTextFillColor: 'transparent',
      },
      '&:hover .MuiButton-startIcon svg, &:hover .MuiButton-endIcon svg': {
        color: '#FF1A8C',
      },
    } : {}),
  };
});

export const ButtonsOutline = ({
  label,
  showLeftIcon = true,
  showRightIcon = true,
  themeMode,
  size = 'small',
  roundness = 'round',
  state = 'default',
  outlineType = 'stroke',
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
      $size={size}
      $roundness={roundness}
      $state={state}
      $kind={outlineType}
      startIcon={showLeftIcon && startIcon ? startIcon : undefined}
      endIcon={showRightIcon && endIcon ? endIcon : undefined}
      disabled={state === 'inactive' || rest.disabled}
      {...rest}
    >
      <span className="btn-label">{label ?? children}</span>
    </StyledButton>
  );
};

export default ButtonsOutline;
