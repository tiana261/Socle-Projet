import React, { useState } from 'react';
import { Box, Checkbox, Typography, Collapse, IconButton } from '@mui/material';
import { ChevronDown } from 'lucide-react';
import { FreezeBlockItem } from './FreezeBlockItem';

export const FreezeBlock = ({
  visitName,
  frozenCount,
  totalCount,
  items,
  checked,
  defaultOpen = false,
  onChange,
  onToggle,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    onToggle?.(next);
  };

  return (
    <Box sx={{ px: 1.5, py: 1.25 }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1.5,
          border: '1px solid #E5E5E7',
          borderRadius: 1,
          backgroundColor: '#FFFFFF',
          px: 2,
          py: 1.25,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 0 }}>
          <Checkbox size="small" checked={checked} onChange={(e) => onChange?.(e.target.checked)} />
          <Typography sx={{ color: '#2B2D2F', fontSize: 14, fontWeight: 600, lineHeight: '18px' }}>{visitName}</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography sx={{ color: '#858C95', fontSize: 13 }}>{`${frozenCount}/${totalCount} frozen`}</Typography>
          <IconButton size="small" onClick={toggle} sx={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s ease' }}>
            <ChevronDown size={16} />
          </IconButton>
        </Box>
      </Box>

      <Collapse in={open} timeout="auto" unmountOnExit>
        <Box sx={{ mt: 1.25, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {items.map((it, idx) => (
            <FreezeBlockItem key={`${it.pageName}-${idx}`} {...it} />
          ))}
        </Box>
      </Collapse>
    </Box>
  );
};

export default FreezeBlock;
