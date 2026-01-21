import { useState, useRef, useEffect } from 'react';
import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';

export const Slider = ({
  theme,
  labelPosition = 'no',
  minValue = 0,
  maxValue = 100,
  initialValue = 0,
  width = 320,
  onChange,
  showStartControl = true
}) => {
  const muiTheme = useTheme();
  const effectiveTheme = theme ?? muiTheme.palette.mode;
  
  const [value, setValue] = useState(initialValue);
  const [isDragging, setIsDragging] = useState(false);
  const [activeControl, setActiveControl] = useState(null);
  const sliderRef = useRef(null);

  const progressWidth = ((value - minValue) / (maxValue - minValue)) * width;

  const handleMouseDown = (control) => (e) => {
    e.preventDefault();
    setIsDragging(true);
    setActiveControl(control);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging || !sliderRef.current || activeControl !== 'end') return;

      const rect = sliderRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(e.clientX - rect.left, width));
      const percentage = (x / width) * 100;
      const newValue = Math.round((percentage / 100) * (maxValue - minValue) + minValue);
      
      setValue(newValue);
      onChange?.(newValue);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setActiveControl(null);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, activeControl, width, maxValue, minValue, onChange]);

  const renderControlPoint = (position, pointValue) => {
    const leftPos = position === 'start' ? 0 : progressWidth;
    const showLabel = labelPosition === 'bottom';
    const showTooltip = labelPosition === 'topFloating' || labelPosition === 'bottomFloating';
    
    const controlBg = effectiveTheme === 'light' ? '#FFF' : '#181818';
    const controlBorder = effectiveTheme === 'light' ? '#E5E5E7' : '#323539';
    const labelColor = effectiveTheme === 'light' ? '#323539' : '#F9F9F9';
    const tooltipBg = effectiveTheme === 'light' ? '#FFF' : '#252525';
    const tooltipBorder = effectiveTheme === 'light' ? '#E5E5E7' : '#323539';

    return (
      <Box
        sx={{
          position: 'absolute',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          left: `${leftPos}px`,
          top: '-7px',
          gap: labelPosition === 'bottom' ? '4px' : labelPosition === 'topFloating' ? '10px' : '6px'
        }}
      >
        {showTooltip && labelPosition === 'topFloating' && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '8px 12px',
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              top: '-48px',
              filter: effectiveTheme === 'light' 
                ? 'drop-shadow(0 1px 2px rgba(16, 24, 40, 0.04))' 
                : 'drop-shadow(0 1px 3px rgba(16, 24, 40, 0.10)) drop-shadow(0 1px 2px rgba(16, 24, 40, 0.10))'
            }}
          >
            <Box
              sx={{
                background: tooltipBg,
                border: `1px solid ${tooltipBorder}`,
                borderRadius: '6px',
                padding: '8px 12px',
                color: labelColor,
                textAlign: 'center',
                fontFamily: 'Inter',
                fontSize: '15px',
                fontWeight: 600,
                lineHeight: '22px'
              }}
            >
              {pointValue}%
            </Box>
          </Box>
        )}

        <Box
          sx={{
            position: 'relative',
            cursor: 'pointer',
            width: '20px',
            height: '20px'
          }}
          onMouseDown={handleMouseDown(position)}
        >
          <Box
            sx={{
              width: '20px',
              height: '20px',
              borderRadius: '20px',
              border: `2px solid ${controlBorder}`,
              background: controlBg,
              boxShadow: '0 1px 2px 0 rgba(16, 24, 40, 0.04)'
            }}
          />
        </Box>

        {showLabel && (
          <Box
            sx={{
              color: labelColor,
              textAlign: 'center',
              fontFamily: 'Inter',
              fontSize: '14px',
              fontWeight: 500,
              lineHeight: '20px',
              letterSpacing: '-0.1px',
              whiteSpace: 'nowrap',
              position: 'absolute',
              top: '24px'
            }}
          >
            {pointValue}%
          </Box>
        )}

        {showTooltip && labelPosition === 'bottomFloating' && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '8px 12px',
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              top: '26px',
              filter: effectiveTheme === 'light' 
                ? 'drop-shadow(0 1px 2px rgba(16, 24, 40, 0.04))' 
                : 'drop-shadow(0 1px 3px rgba(16, 24, 40, 0.10)) drop-shadow(0 1px 2px rgba(16, 24, 40, 0.10))'
            }}
          >
            <Box
              sx={{
                background: tooltipBg,
                border: `1px solid ${tooltipBorder}`,
                borderRadius: '6px',
                padding: '8px 12px',
                color: labelColor,
                textAlign: 'center',
                fontFamily: 'Inter',
                fontSize: '15px',
                fontWeight: 600,
                lineHeight: '22px'
              }}
            >
              {pointValue}%
            </Box>
          </Box>
        )}
      </Box>
    );
  };

  return (
    <Box 
      ref={sliderRef}
      sx={{
        position: 'relative',
        width: `${width}px`,
        height: '8px',
        userSelect: 'none'
      }}
    >
      <Box
        sx={{
          width: `${progressWidth}px`,
          height: '6px',
          borderRadius: '128px',
          background: 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)',
          position: 'absolute',
          left: 0,
          top: 0
        }}
      />
      
      {showStartControl && renderControlPoint('start', minValue)}
      {renderControlPoint('end', value)}
    </Box>
  );
};

export default Slider;
