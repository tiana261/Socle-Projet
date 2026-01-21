import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';

const colorStyles = {
  light: {
    gray: {
      bg: '#F3F4F6',
      text: '#374151',
      icon: '#323539',
      gradient: false
    },
    primary: {
      bg: 'linear-gradient(90deg, rgba(255,73,70,0.2) 0%, rgba(255,26,140,0.2) 100%)',
      text: 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)',
      icon: 'url(#gradient)',
      gradient: true
    },
    success: {
      bg: '#D1FAE5',
      text: '#2AA63C',
      icon: '#2AA63C',
      gradient: false
    },
    warning: {
      bg: '#FED7AA',
      text: '#EEA23E',
      icon: '#EEA23E',
      gradient: false
    },
    danger: {
      bg: '#FEE2E2',
      text: '#C8322B',
      icon: '#C8322B',
      gradient: false
    },
    purple: {
      bg: '#DBEAFE',
      text: '#0A77FF',
      icon: '#0A77FF',
      gradient: false
    }
  },
  dark: {
    gray: {
      bg: '#323539',
      text: '#F9F9F9',
      icon: '#F9F9F9',
      gradient: false
    },
    primary: {
      bg: 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)',
      text: '#FFFFFF',
      icon: 'white',
      gradient: false
    },
    success: {
      bg: '#2AA63C',
      text: '#FFFFFF',
      icon: 'white',
      gradient: false
    },
    warning: {
      bg: '#EEA23E',
      text: '#FFFFFF',
      icon: 'white',
      gradient: false
    },
    danger: {
      bg: '#C8322B',
      text: '#FFFFFF',
      icon: 'white',
      gradient: false
    },
    purple: {
      bg: '#0A77FF',
      text: '#FFFFFF',
      icon: 'white',
      gradient: false
    }
  }
};

export const Label = ({
  children = 'Label',
  theme,
  type = 'label',
  size = 'small',
  color = 'gray',
  roundness = 'full',
  leadIcon,
  onClose
}) => {
  const muiTheme = useTheme();
  const effectiveTheme = theme ?? muiTheme.palette.mode;
  const styles = colorStyles[effectiveTheme][color];
  const padding = size === 'small' ? '2px 10px' : '4px 12px';
  const fontSize = size === 'small' ? '10.5px' : '12px';
  const lineHeight = size === 'small' ? '15px' : '18px';
  const borderRadius = roundness === 'full' ? '100px' : '4px';

  const renderDot = () => (
    <Box
      sx={{
        width: '5px',
        height: '5px',
        borderRadius: '50%',
        background: effectiveTheme === 'light' 
          ? (color === 'primary' ? 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)' : styles.icon)
          : styles.icon
      }}
    />
  );

  const renderCloseIcon = () => (
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
      {styles.gradient && effectiveTheme === 'light' ? (
        <>
          <defs>
            <linearGradient id="gradient" x1="2.25" y1="4.5" x2="6.75" y2="4.5" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FF4946"/>
              <stop offset="1" stopColor="#FF1A8C"/>
            </linearGradient>
          </defs>
          <path d="M6.75 2.25L2.25 6.75M6.75 6.75001L2.25 2.25" stroke="url(#gradient)" strokeWidth="0.9975" strokeLinecap="round"/>
        </>
      ) : (
        <path d="M6.75 2.25L2.25 6.75M6.75 6.75001L2.25 2.25" stroke={styles.icon} strokeWidth="0.9975" strokeLinecap="round"/>
      )}
    </svg>
  );

  const renderLeadIcon = () => {
    if (leadIcon) return leadIcon;
    const iconSize = size === 'small' ? '9' : '10.5';
    return (
      <svg width={iconSize} height={iconSize} viewBox="0 0 9 9" fill="none" xmlns="http://www.w3.org/2000/svg">
        {styles.gradient && effectiveTheme === 'light' ? (
          <>
            <defs>
              <linearGradient id="gradient-arrow" x1="2.25" y1="4.57767" x2="6.75" y2="4.57767" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF4946"/>
                <stop offset="1" stopColor="#FF1A8C"/>
              </linearGradient>
            </defs>
            <path d="M4.5 7.125L4.5 2.25M2.25 4.125L4.23484 2.14017C4.38128 1.99372 4.61872 1.99372 4.76516 2.14017L6.75 4.125" stroke="url(#gradient-arrow)" strokeWidth="0.9975" strokeLinecap="round"/>
          </>
        ) : (
          <path d="M4.5 7.125L4.5 2.25M2.25 4.125L4.23484 2.14017C4.38128 1.99372 4.61872 1.99372 4.76516 2.14017L6.75 4.125" stroke={styles.icon} strokeWidth="0.9975" strokeLinecap="round"/>
        )}
      </svg>
    );
  };

  const textStyle = styles.gradient && effectiveTheme === 'light' && color === 'primary'
    ? {
        background: styles.text,
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
        WebkitTextFillColor: 'transparent',
      }
    : { color: styles.text };

  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        borderRadius,
        padding,
        background: styles.bg,
        fontFamily: 'Inter',
        fontSize,
        lineHeight,
        fontWeight: 400,
        letterSpacing: '-0.075px',
      }}
    >
      {type === 'dot' && renderDot()}
      {type === 'leadIcon' && renderLeadIcon()}
      <Box component="span" sx={textStyle}>
        {children}
      </Box>
      {type === 'xClose' && (
        <Box
          component="button"
          onClick={onClose}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            padding: 0,
          }}
        >
          {renderCloseIcon()}
        </Box>
      )}
    </Box>
  );
};
