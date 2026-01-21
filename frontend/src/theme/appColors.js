import { ColorTokens } from './colors';

export const AppColors = {
  primary: {
    main: ColorTokens.coral[600],
    light: ColorTokens.coral[400],
    dark: ColorTokens.coral[800],
    contrastText: ColorTokens.base.white,
  },
  secondary: {
    main: ColorTokens.fushia[600],
    light: ColorTokens.fushia[400],
    dark: ColorTokens.fushia[800],
    contrastText: ColorTokens.base.white,
  },
  error: {
    main: ColorTokens.error[500],
    light: ColorTokens.error[300],
    dark: ColorTokens.error[700],
    contrastText: ColorTokens.base.white,
  },
  warning: {
    main: ColorTokens.warning[500],
    light: ColorTokens.warning[300],
    dark: ColorTokens.warning[700],
    contrastText: ColorTokens.gray[900],
  },
  success: {
    main: ColorTokens.success[500],
    light: ColorTokens.success[300],
    dark: ColorTokens.success[700],
    contrastText: ColorTokens.base.white,
  },
  info: {
    main: ColorTokens.oceanBlue[500],
    light: ColorTokens.oceanBlue[300],
    dark: ColorTokens.oceanBlue[700],
    contrastText: ColorTokens.base.white,
  },
  background: {
    default: ColorTokens.neutral[50],
    paper: ColorTokens.base.white,
  },
  text: {
    primary: ColorTokens.gray[700],
    secondary: ColorTokens.gray[500],
    disabled: ColorTokens.gray[400],
  },
  divider: ColorTokens.neutral[700],
};

export const GradientTokens = {
  primary: `linear-gradient(90deg, ${ColorTokens.coral[600]} 0%, ${ColorTokens.fushia[600]} 100%)`,
  secondary: `linear-gradient(135deg, ${ColorTokens.oceanBlue[500]} 0%, ${ColorTokens.oceanBlue[700]} 100%)`,
  success: `linear-gradient(90deg, ${ColorTokens.success[500]} 0%, ${ColorTokens.success[700]} 100%)`,
  warning: `linear-gradient(90deg, ${ColorTokens.warning[500]} 0%, ${ColorTokens.warning[700]} 100%)`,
  error: `linear-gradient(90deg, ${ColorTokens.error[500]} 0%, ${ColorTokens.error[700]} 100%)`,
  neutral: `linear-gradient(180deg, ${ColorTokens.neutral[100]} 0%, ${ColorTokens.neutral[300]} 100%)`,
  dark: `linear-gradient(180deg, ${ColorTokens.gray[800]} 0%, ${ColorTokens.gray[950]} 100%)`,
};
