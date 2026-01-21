import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Box } from '@mui/material';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

export const Dropdown = ({
  type = 'button',
  size = 'medium',
  theme = 'light',
  headline,
  placeholder = 'Dropdown',
  items = [
    { label: 'Item 1', value: 'item1' },
    { label: 'Item 2', value: 'item2' },
    { label: 'Item 3', value: 'item3' },
    { label: 'Item 4', value: 'item4' }
  ],
  selectedValue,
  selectedValues = [],
  onSelect,
  onSelectMultiple,
  className = '',
  fullWidth = false,
  heightPx,
  menuAlign = 'left',
  searchable = false,
  maxItems,
  searchPlaceholder = 'Search...',
  multiple = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(selectedValue || '');
  const [selectedMultiple, setSelectedMultiple] = useState(selectedValues || []);
  const dropdownRef = useRef(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  useEffect(() => {
    setSelected(selectedValue || '');
  }, [selectedValue]);

  const handleSelect = (value) => {
    if (multiple) {
      const newSelected = selectedMultiple.includes(value)
        ? selectedMultiple.filter(v => v !== value)
        : [...selectedMultiple, value];
      setSelectedMultiple(newSelected);
      onSelectMultiple?.(newSelected);
    } else {
      setSelected(value);
      setIsOpen(false);
      onSelect?.(value);
    }
  };

  const getButtonStyles = () => {
    if (type === 'icon') {
      const baseStyles = {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '6px',
        border: '1px solid',
        height: size === 'small' ? '40px' : '46px',
        padding: size === 'small' ? '10px' : '11px',
        gap: '12px',
      };
      
      if (theme === 'dark') {
        return { ...baseStyles, borderColor: '#323539', backgroundColor: '#181818' };
      }
      return { ...baseStyles, borderColor: '#E5E5E7', backgroundColor: 'white' };
    }

    if (type === 'link') {
      return {
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        height: size === 'small' ? '20px' : '22px',
        background: 'transparent',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
      };
    }

    if (type === 'link-icon') {
      return {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        height: size === 'small' ? '20px' : '24px',
        gap: '12px',
        background: 'transparent',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
      };
    }

    const baseStyles = {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      alignSelf: 'stretch',
      borderRadius: '6px',
      border: '1px solid',
      height: size === 'small' ? '40px' : '46px',
      padding: size === 'small' ? '10px 14px' : '12px 16px',
      cursor: 'pointer',
      outline: 'none',
    };
    
    if (theme === 'dark') {
      const borderColor = isOpen ? '#454D56' : '#323539';
      const shadow = isOpen ? '0 0 0 3px #454D56' : '';
      return { ...baseStyles, borderColor, backgroundColor: '#252525', boxShadow: shadow };
    }

    const borderColor = isOpen ? '#596574' : '#E5E5E7';
    const shadow = isOpen ? '0 0 0 3px #F5E6E5' : '';
    return { ...baseStyles, borderColor, backgroundColor: '#F8F9FB', boxShadow: shadow };
  };

  const getTextStyles = () => {
    const isPlaceholder = multiple ? selectedMultiple.length === 0 : !selected;
    
    if (type === 'link' || type === 'link-icon') {
      return {
        fontSize: '15px',
        fontWeight: 600,
        lineHeight: '22px',
        color: theme === 'dark' ? '#F9F9F9' : '#323539',
      };
    }

    const textColor = isPlaceholder 
      ? (theme === 'dark' ? '#979AA0' : '#858C95')
      : (theme === 'dark' ? '#F9F9F9' : '#323539');
    
    return {
      flex: 1,
      textAlign: 'left',
      fontSize: size === 'small' ? '14px' : '15px',
      fontWeight: 400,
      lineHeight: '22px',
      letterSpacing: '-0.1px',
      color: textColor,
    };
  };

  const getDisplayText = () => {
    if (multiple) {
      if (selectedMultiple.length === 0) return placeholder;
      const selectedItems = items.filter(item => selectedMultiple.includes(item.value));
      return selectedItems.map(item => item.label).join(', ');
    }
    const selectedItem = items.find(item => item.value === selected);
    return selectedItem ? selectedItem.label : placeholder;
  };

  const getIconColor = () => {
    if (type === 'icon' || type === 'link-icon' || type === 'link') {
      return theme === 'dark' ? '#F9F9F9' : '#323539';
    }
    
    const isPlaceholder = !selected;
    if (theme === 'dark') {
      return isPlaceholder ? '#979AA0' : '#F9F9F9';
    }
    return isPlaceholder ? '#858C95' : '#323539';
  };

  const renderButton = () => {
    if (type === 'icon') {
      return (
        <Box
          component="button"
          onClick={() => setIsOpen(!isOpen)}
          sx={getButtonStyles()}
        >
          {isOpen ? (
            <X size={size === 'small' ? 20 : 24} strokeWidth={2} color={getIconColor()} />
          ) : (
            <svg
              width={size === 'small' ? 20 : 24}
              height={size === 'small' ? 20 : 24}
              viewBox={size === 'small' ? '0 0 20 20' : '0 0 24 24'}
              fill="none"
            >
              <path
                d={size === 'small'
                  ? 'M9.68599 9.68741H10.311M9.68599 10.3124H10.311M3.85266 9.68741H4.47766M3.85266 10.3124H4.47766M15.5193 9.68741H16.1443M15.5193 10.3124H16.1443M10.832 9.99996C10.832 10.4602 10.4589 10.8333 9.9987 10.8333C9.53846 10.8333 9.16536 10.4602 9.16536 9.99996C9.16536 9.53972 9.53846 9.16663 9.9987 9.16663C10.4589 9.16663 10.832 9.53972 10.832 9.99996ZM4.9987 9.99996C4.9987 10.4602 4.6256 10.8333 4.16536 10.8333C3.70513 10.8333 3.33203 10.4602 3.33203 9.99996C3.33203 9.53972 3.70513 9.16663 4.16536 9.16663C4.6256 9.16663 4.9987 9.53972 4.9987 9.99996ZM16.6654 9.99996C16.6654 10.4602 16.2923 10.8333 15.832 10.8333C15.3718 10.8333 14.9987 10.4602 14.9987 9.99996C14.9987 9.53972 15.3718 9.16663 15.832 9.16663C16.2923 9.16663 16.6654 9.53972 16.6654 9.99996Z'
                  : 'M11.6248 11.6249H12.3748M11.6248 12.3749H12.3748M4.62476 11.6249H5.37476M4.62476 12.3749H5.37476M18.6248 11.6249H19.3748M18.6248 12.3749H19.3748M13 12C13 12.5523 12.5523 13 12 13C11.4477 13 11 12.5523 11 12C11 11.4477 11.4477 11 12 11C12.5523 11 13 11.4477 13 12ZM6 12C6 12.5523 5.55229 13 5 13C4.44772 13 4 12.5523 4 12C4 11.4477 4.44772 11 5 11C5.55229 11 6 11.4477 6 12ZM20 12C20 12.5523 19.5523 13 19 13C18.4477 13 18 12.5523 18 12C18 11.4477 18.4477 11 19 11C19.5523 11 20 11.4477 20 12Z'
                }
                stroke={getIconColor()}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </Box>
      );
    }

    if (type === 'link' || type === 'link-icon') {
      return (
        <Box
          component="button"
          onClick={() => setIsOpen(!isOpen)}
          sx={getButtonStyles()}
        >
          {type === 'link' && <Box component="span" sx={getTextStyles()}>{placeholder}</Box>}
          {isOpen ? (
            <ChevronUp size={20} strokeWidth={1.67} color={getIconColor()} />
          ) : (
            <ChevronDown size={20} strokeWidth={1.67} color={getIconColor()} />
          )}
        </Box>
      );
    }

    if (searchable && type === 'button') {
      return (
        <Box sx={getButtonStyles()}>
          <Box
            component="input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsOpen(true)}
            placeholder={getDisplayText()}
            sx={{
              flex: 1,
              backgroundColor: 'transparent',
              border: 0,
              outline: 'none',
              fontSize: '14px',
              fontWeight: 400,
              lineHeight: '20px',
              color: query ? (theme === 'dark' ? '#F9F9F9' : '#323539') : (theme === 'dark' ? '#979AA0' : '#858C95'),
            }}
          />
          {isOpen ? (
            <ChevronUp size={20} strokeWidth={1.67} color={getIconColor()} />
          ) : (
            <ChevronDown size={20} strokeWidth={1.67} color={getIconColor()} onClick={() => setIsOpen(!isOpen)} style={{ cursor: 'pointer' }} />
          )}
        </Box>
      );
    }

    return (
      <Box
        component="button"
        onClick={() => setIsOpen(!isOpen)}
        sx={getButtonStyles()}
      >
        <Box component="span" sx={getTextStyles()}>{getDisplayText()}</Box>
        {isOpen ? (
          <ChevronUp size={20} strokeWidth={1.67} color={getIconColor()} />
        ) : (
          <ChevronDown size={20} strokeWidth={1.67} color={getIconColor()} />
        )}
      </Box>
    );
  };

  const filteredItems = useMemo(() => {
    const list = items || [];
    let result = list;
    if (searchable && query.trim() !== '') {
      const q = query.toLowerCase();
      result = list.filter((it) => it.label.toLowerCase().includes(q));
    }
    if (maxItems && maxItems > 0) {
      return result.slice(0, maxItems);
    }
    return result;
  }, [items, searchable, query, maxItems]);

  const dropdownListStyles = {
    position: 'absolute',
    zIndex: 10,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    borderRadius: '6px',
    border: '1px solid',
    boxShadow: '0 1px 2px 0 rgba(16, 24, 40, 0.04)',
    padding: '4px 0',
    width: size === 'small' ? '272px' : '280px',
    borderColor: theme === 'dark' ? '#454D56' : '#E5E5E7',
    backgroundColor: theme === 'dark' ? '#2B2D2F' : 'white',
    marginTop: '4px',
    ...(menuAlign === 'right' ? { right: 0, left: 'auto' } : { left: 0, right: 'auto' }),
    ...(fullWidth ? { width: '100%' } : {}),
    maxHeight: 280,
    overflowY: 'auto',
    overflowX: 'hidden',
  };

  const getListItemStyles = () => ({
    display: 'flex',
    height: '40px',
    padding: '0 16px',
    alignItems: 'center',
    alignSelf: 'stretch',
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: theme === 'dark' ? '#323539' : '#E5E5E7',
      opacity: 0.8,
    },
  });

  const getItemTextStyles = () => ({
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: '20px',
    letterSpacing: '-0.1px',
    color: theme === 'dark' ? '#F9F9F9' : '#323539',
  });

  return (
    <Box
      ref={dropdownRef}
      sx={{
        position: 'relative',
        display: 'inline-block',
        ...(fullWidth ? { width: '100%' } : {}),
      }}
      className={className}
    >
      {headline && type === 'button' && (
        <Box sx={{
          fontSize: '14px',
          fontWeight: 500,
          lineHeight: '20px',
          letterSpacing: '-0.1px',
          color: theme === 'dark' ? '#979AA0' : '#323539',
          marginBottom: '4px',
        }}>
          {headline}
        </Box>
      )}
      
      {renderButton()}

      {isOpen && (
        <Box sx={dropdownListStyles}>
          {filteredItems.length === 0 && (
            <Box sx={getListItemStyles()}>
              <Box component="span" sx={getItemTextStyles()}>No results</Box>
            </Box>
          )}
          {filteredItems.map((item) => (
            <Box
              key={item.value}
              onClick={() => handleSelect(item.value)}
              sx={getListItemStyles()}
            >
              <Box component="span" sx={getItemTextStyles()}>{item.label}</Box>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default Dropdown;
