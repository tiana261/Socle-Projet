import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Breadcrumbs as MUIBreadcrumbs, Link, Typography } from '@mui/material';

export const BreadcrumbsNav = ({ items, separator }) => {
  const lastIndex = items.length - 1;

  return (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      <MUIBreadcrumbs
        aria-label="breadcrumb"
        separator={separator ?? '›'}
        sx={{ fontSize: '14px' }}
      >
        {items.map((item, idx) => {
          const isLast = idx === lastIndex;
          const content = (
            <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
              {item.icon && <Box component="span" sx={{ display: 'inline-flex' }}>{item.icon}</Box>}
              {item.label}
            </Box>
          );

          if (isLast || !item.href) {
            return (
              <Typography key={`${item.label}-${idx}`} color="text.primary" sx={{ fontSize: '14px', display: 'inline-flex', alignItems: 'center' }}>
                {content}
              </Typography>
            );
          }

          return (
            <Link
              key={`${item.href}-${idx}`}
              component={RouterLink}
              to={item.href}
              color="text.secondary"
              underline="hover"
              sx={{ fontSize: '14px', display: 'inline-flex', alignItems: 'center' }}
            >
              {content}
            </Link>
          );
        })}
      </MUIBreadcrumbs>
    </Box>
  );
};

export default BreadcrumbsNav;
