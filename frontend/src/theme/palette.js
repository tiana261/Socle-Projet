import { AppColors } from './appColors';

export const lightPalette = {
  mode: 'light',
  ...AppColors,
};

export const darkPalette = {
  mode: 'dark',
  primary: AppColors.primary,
  secondary: AppColors.secondary,
  error: AppColors.error,
  warning: AppColors.warning,
  success: AppColors.success,
  info: AppColors.info,
  background: {
    default: '#1a1a1a',
    paper: '#252525',
  },
  text: {
    primary: '#E5E7EB',
    secondary: '#9CA3AF',
    disabled: '#6B7280',
  },
  divider: '#383D43',
};
