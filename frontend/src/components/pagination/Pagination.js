import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const PaginationButton = ({ page, onClick, disabled, children }) => {
  const theme = useTheme();
  const mode = theme.palette.mode;

  return (
    <Box
      component="button"
      onClick={onClick}
      disabled={disabled}
      sx={{
        display: 'flex',
        width: '40px',
        height: '40px',
        padding: '10px',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '6px',
        border: '1px solid',
        borderColor: mode === 'dark' ? '#323539' : '#E5E5E7',
        backgroundColor: mode === 'dark' ? '#252525' : '#F8F9FB',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        '&:hover:not(:disabled)': {
          backgroundColor: mode === 'dark' ? '#323539' : '#E5E5E7',
        },
      }}
    >
      {children}
    </Box>
  );
};

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
}) => {
  const [inputValue, setInputValue] = useState(currentPage.toString());

  useEffect(() => {
    setInputValue(currentPage.toString());
  }, [currentPage]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setInputValue(value);
    }
  };

  const validateAndNavigate = () => {
    const pageNumber = parseInt(inputValue, 10);
    if (!isNaN(pageNumber) && pageNumber >= 1 && pageNumber <= totalPages) {
      if (pageNumber !== currentPage) {
        onPageChange(pageNumber);
      }
    } else {
      setInputValue(currentPage.toString());
    }
  };

  const handleInputBlur = () => validateAndNavigate();
  const handleInputKeyDown = (e) => {
    if (e.key === 'Enter') {
      validateAndNavigate();
      e.target.blur();
    }
  };
  const handleInputFocus = (e) => e.target.select();

  return (
    <Box
      className={className}
      sx={{
        p: '8px 5px',
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '14px',
        fontWeight: 500,
      }}
    >
      <Box sx={{ display: 'flex', gap: 1 }}>
        <PaginationButton page="first" onClick={() => onPageChange(1)} disabled={currentPage === 1}>
          <ChevronsLeft size={16} />
        </PaginationButton>
        <PaginationButton page="prev" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
          <ChevronLeft size={16} />
        </PaginationButton>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mx: { xs: 4, sm: 6, md: 8, lg: 10 } }}>
        <Box
          component="input"
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          onKeyDown={handleInputKeyDown}
          onFocus={handleInputFocus}
          sx={{
            width: '40px',
            height: '40px',
            textAlign: 'center',
            borderRadius: '6px',
            border: '1px solid #FF4946',
            backgroundColor: '#F5E5E5',
            color: '#FF4946',
            fontWeight: 500,
            fontSize: '14px',
            outline: 'none',
            '&:focus': {
              ring: '2px',
              ringColor: '#FF4946',
              borderColor: '#FF4946',
            },
          }}
        />
        <Box component="span" sx={{ color: '#979AA0' }}>of {totalPages}</Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 1 }}>
        <PaginationButton page="next" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
          <ChevronRight size={16} />
        </PaginationButton>
        <PaginationButton page="last" onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages}>
          <ChevronsRight size={16} />
        </PaginationButton>
      </Box>
    </Box>
  );
};

export default Pagination;
