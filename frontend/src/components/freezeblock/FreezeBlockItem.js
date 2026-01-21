import React from 'react';
import { Box, Checkbox, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import LockOpenOutlinedIcon from '@mui/icons-material/LockOpenOutlined';

const StatusPill = ({ status }) => {
  const styles =
    status === 'frozen'
      ? { bg: '#F1F7FF', bd: '#D7E7FF', fg: '#1D4ED8', icon: <LockOutlinedIcon fontSize="inherit" /> }
      : status === 'toBeFrozen'
      ? { bg: '#F8F9FB', bd: '#E5E5E7', fg: '#858C95', icon: <LockOpenOutlinedIcon fontSize="inherit" /> }
      : { bg: '#FFF7ED', bd: '#FED7AA', fg: '#F97316', icon: <LockOpenOutlinedIcon fontSize="inherit" /> };

  const label = status === 'frozen' ? 'Frozen' : status === 'toBeFrozen' ? 'To be frozen' : 'Unfrozen';

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.5,
        px: 1,
        height: 20,
        borderRadius: 10,
        border: `1px solid ${styles.bd}`,
        backgroundColor: styles.bg,
        color: styles.fg,
        fontSize: 11,
        lineHeight: '14px',
      }}
    >
      <Box sx={{ display: 'inline-flex', alignItems: 'center', fontSize: 12 }}>{styles.icon}</Box>
      <Typography sx={{ fontSize: 11, lineHeight: '14px', color: styles.fg }}>{label}</Typography>
    </Box>
  );
};

export const FreezeBlockItem = ({ pageName, lastModified, status, checked, onChange }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1.5,
        p: 1,
        borderRadius: 1,
        border: '1px solid #F0F1F3',
        backgroundColor: '#FFFFFF',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
        <Checkbox size="small" checked={checked} onChange={(e) => onChange?.(e.target.checked)} />
        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ color: '#323539', fontSize: 13, fontWeight: 600, lineHeight: '18px' }}>{pageName}</Typography>
          <Typography sx={{ color: '#858C95', fontSize: 12, lineHeight: '16px' }}>{lastModified}</Typography>
        </Box>
      </Box>
      <StatusPill status={status} />
    </Box>
  );
};

export default FreezeBlockItem;
