import { Box, Typography } from '@mui/material';

const Divider = () => (
  <svg width="1" height="15" viewBox="0 0 1 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0.5 0.5L0.499999 14.5" stroke="#979AA0" strokeLinecap="round"/>
  </svg>
);

const TypographyInfoRow = ({
  name,
  weight,
  size,
  lineHeight,
  letterSpacing,
  fontFamily = 'Inter',
  fontSize,
  fontWeight,
  lineHeightValue,
  letterSpacingValue,
  decoration,
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        paddingBottom: '24px',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        alignSelf: 'stretch',
        borderBottom: '1px solid #EAEBF0',
      }}
    >
      <Typography
        sx={{
          color: '#323539',
          fontFamily,
          fontSize: `${fontSize}px`,
          fontWeight,
          lineHeight: lineHeightValue,
          letterSpacing: letterSpacingValue,
          textDecoration: decoration === 'Underlined' ? 'underline' : 'none',
        }}
      >
        {name}
      </Typography>
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Typography variant="caption" sx={{ color: '#858C95', fontWeight: 500 }}>Weight:</Typography>
          <Typography variant="caption" sx={{ color: '#323539' }}>{weight}</Typography>
        </Box>
        <Divider />
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Typography variant="caption" sx={{ color: '#858C95', fontWeight: 500 }}>Size:</Typography>
          <Typography variant="caption" sx={{ color: '#323539' }}>{size}</Typography>
        </Box>
        <Divider />
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Typography variant="caption" sx={{ color: '#858C95', fontWeight: 500 }}>Line Height:</Typography>
          <Typography variant="caption" sx={{ color: '#323539' }}>{lineHeight}</Typography>
        </Box>
        <Divider />
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Typography variant="caption" sx={{ color: '#858C95', fontWeight: 500 }}>Letter Spacing:</Typography>
          <Typography variant="caption" sx={{ color: '#323539' }}>{letterSpacing}</Typography>
        </Box>
        {decoration && (
          <>
            <Divider />
            <Box sx={{ display: 'flex', gap: 0.5 }}>
              <Typography variant="caption" sx={{ color: '#858C95', fontWeight: 500 }}>Decoration:</Typography>
              <Typography variant="caption" sx={{ color: '#323539' }}>{decoration}</Typography>
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
};

export default function Typography2Palette() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 3, bgcolor: '#FFF', borderRadius: 2 }}>
      <Typography variant="h4" sx={{ fontWeight: 600, color: '#323539' }}>
        Typography - Body Text
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TypographyInfoRow
          name="Text XL"
          weight="Medium"
          size="18 pt"
          lineHeight="28"
          letterSpacing="-0.1 px"
          fontSize={18}
          fontWeight={500}
          lineHeightValue="28px"
          letterSpacingValue="-0.1px"
        />
        <TypographyInfoRow
          name="Text L"
          weight="Medium"
          size="16 pt"
          lineHeight="24"
          letterSpacing="0.15 px"
          fontSize={16}
          fontWeight={500}
          lineHeightValue="24px"
          letterSpacingValue="0.15px"
        />
        <TypographyInfoRow
          name="Text M"
          weight="Regular"
          size="14 pt"
          lineHeight="18"
          letterSpacing="-0.1 px"
          fontSize={14}
          fontWeight={400}
          lineHeightValue="18px"
          letterSpacingValue="-0.1px"
        />
        <TypographyInfoRow
          name="Text S"
          weight="Regular"
          size="12 pt"
          lineHeight="16"
          letterSpacing="-0.1 px"
          fontSize={12}
          fontWeight={400}
          lineHeightValue="16px"
          letterSpacingValue="-0.1px"
        />
        <TypographyInfoRow
          name="Text XS"
          weight="Regular"
          size="10 pt"
          lineHeight="14"
          letterSpacing="-0.1 px"
          fontSize={10}
          fontWeight={400}
          lineHeightValue="14px"
          letterSpacingValue="-0.1px"
        />
        <TypographyInfoRow
          name="Text Links M"
          weight="Medium"
          size="14 pt"
          lineHeight="18"
          letterSpacing="-0.1 px"
          fontSize={14}
          fontWeight={500}
          lineHeightValue="18px"
          letterSpacingValue="-0.1px"
          decoration="Underlined"
        />
        <TypographyInfoRow
          name="Text Links XS"
          weight="Medium"
          size="12 pt"
          lineHeight="16"
          letterSpacing="-0.1 px"
          fontSize={12}
          fontWeight={500}
          lineHeightValue="16px"
          letterSpacingValue="-0.1px"
          decoration="Underlined"
        />
        <TypographyInfoRow
          name="Text Button M"
          weight="Medium"
          size="14 pt"
          lineHeight="18"
          letterSpacing="-0.1 px"
          fontSize={14}
          fontWeight={500}
          lineHeightValue="18px"
          letterSpacingValue="-0.1px"
        />
        <TypographyInfoRow
          name="Text Button XS"
          weight="Medium"
          size="12 pt"
          lineHeight="16"
          letterSpacing="-0.1 px"
          fontSize={12}
          fontWeight={500}
          lineHeightValue="16px"
          letterSpacingValue="-0.1px"
        />
      </Box>
    </Box>
  );
}
