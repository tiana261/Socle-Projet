import { Box, Typography } from '@mui/material';
import TypographyRow from './TypographyRow';

export default function TypographyPalette() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3, bgcolor: '#FFF', borderRadius: 2 }}>
      <Typography variant="h4" sx={{ fontWeight: 600, color: '#323539' }}>
        Typography - Headings
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TypographyRow
          name="Headline XL"
          weight="Bold"
          size="28 pt"
          lineHeight="40"
          letterSpacing="-2%"
          fontSize={28}
          fontWeight={700}
          lineHeightValue="40px"
          letterSpacingValue="-0.56px"
        />
        <TypographyRow
          name="Headline L"
          weight="Bold"
          size="24 pt"
          lineHeight="36"
          letterSpacing="-2%"
          fontSize={24}
          fontWeight={700}
          lineHeightValue="36px"
          letterSpacingValue="-0.48px"
        />
        <TypographyRow
          name="Headline M"
          weight="Medium"
          size="18 pt"
          lineHeight="32"
          letterSpacing="-2%"
          fontSize={18}
          fontWeight={500}
          lineHeightValue="32px"
          letterSpacingValue="-0.36px"
        />
        <TypographyRow
          name="Headline S"
          weight="Medium"
          size="16 pt"
          lineHeight="28"
          letterSpacing="-2%"
          fontSize={16}
          fontWeight={700}
          lineHeightValue="20px"
          letterSpacingValue="-0.32px"
        />
        <TypographyRow
          name="Headline XS"
          weight="Medium"
          size="14 pt"
          lineHeight="18"
          letterSpacing="-2%"
          fontSize={14}
          fontWeight={700}
          lineHeightValue="18px"
          letterSpacingValue="-0.28px"
        />
        <TypographyRow
          name="Headline XXS"
          weight="Medium"
          size="12 pt"
          lineHeight="16"
          letterSpacing="-2%"
          fontSize={12}
          fontWeight={700}
          lineHeightValue="16px"
          letterSpacingValue="-0.24px"
        />
      </Box>
    </Box>
  );
}
