import { Box, Typography } from '@mui/material';
import ColorSection from './ColorSection';

const baseColors = [
  { label: 'White', hexCode: 'FFFFFF' },
  { label: 'Black', hexCode: '000000' },
];

const neutralColors = [
  { label: '25', hexCode: 'FCFCFD' },
  { label: '50', hexCode: 'FAFBFC' },
  { label: '100', hexCode: 'F8F9FB' },
  { label: '200', hexCode: 'F9F9F9' },
  { label: '300', hexCode: 'F7F7F8' },
  { label: '400', hexCode: 'F5F5F5' },
  { label: '500', hexCode: 'EFEFF1' },
  { label: '600', hexCode: 'EAEBF0' },
  { label: '700', hexCode: 'E5E5E7' },
  { label: '800', hexCode: 'C1C3C7' },
  { label: '900', hexCode: 'A1A4AC' },
  { label: '950', hexCode: '9599A1' },
];

const grayColors = [
  { label: '25', hexCode: '979AA0' },
  { label: '50', hexCode: '858C95' },
  { label: '100', hexCode: '596574' },
  { label: '200', hexCode: '525D6A' },
  { label: '300', hexCode: '4C5560' },
  { label: '400', hexCode: '454D56' },
  { label: '500', hexCode: '3F454D' },
  { label: '600', hexCode: '383D43' },
  { label: '700', hexCode: '323539' },
  { label: '800', hexCode: '2B2D2F' },
  { label: '900', hexCode: '252525' },
  { label: '950', hexCode: '181818' },
];

const coralColors = [
  { label: '25', hexCode: 'F5E6E5' },
  { label: '50', hexCode: 'EBBEBD' },
  { label: '100', hexCode: 'EBAAA8' },
  { label: '200', hexCode: 'ED9491' },
  { label: '300', hexCode: 'F27C78' },
  { label: '400', hexCode: 'F86863' },
  { label: '500', hexCode: 'FC5A54' },
  { label: '600', hexCode: 'FF4946' },
  { label: '700', hexCode: 'FF3B38' },
  { label: '800', hexCode: 'FF221F' },
  { label: '900', hexCode: 'FF0905' },
  { label: '950', hexCode: 'E50400' },
];

const fushiaColors = [
  { label: '25', hexCode: 'F6EFF2' },
  { label: '50', hexCode: 'EBD1DE' },
  { label: '100', hexCode: 'E1A8C5' },
  { label: '200', hexCode: 'E495BD' },
  { label: '300', hexCode: 'E87DB2' },
  { label: '400', hexCode: 'EE63A8' },
  { label: '500', hexCode: 'F53D99' },
  { label: '600', hexCode: 'FF1A8C' },
  { label: '700', hexCode: 'FA007C' },
  { label: '800', hexCode: 'E00070' },
  { label: '900', hexCode: 'C20060' },
  { label: '950', hexCode: 'B20059' },
];

const errorColors = [
  { label: '25', hexCode: 'FDFCFC' },
  { label: '50', hexCode: 'FFEFEE' },
  { label: '100', hexCode: 'FDDDDC' },
  { label: '200', hexCode: 'FEA19B' },
  { label: '300', hexCode: 'FE827B' },
  { label: '400', hexCode: 'FF645A' },
  { label: '500', hexCode: 'FF453A' },
  { label: '600', hexCode: 'E33B32' },
  { label: '700', hexCode: 'C8322B' },
  { label: '800', hexCode: '901F1B' },
  { label: '900', hexCode: '751614' },
  { label: '950', hexCode: '590C0C' },
];

const warningColors = [
  { label: '25', hexCode: 'FBFAF8' },
  { label: '50', hexCode: 'FFFAF2' },
  { label: '100', hexCode: 'FFE4C0' },
  { label: '200', hexCode: 'FFDDA1' },
  { label: '300', hexCode: 'FFD08A' },
  { label: '400', hexCode: 'FFC772' },
  { label: '500', hexCode: 'FFAE43' },
  { label: '600', hexCode: 'EEA23E' },
  { label: '700', hexCode: 'D78100' },
  { label: '800', hexCode: 'A15C00' },
  { label: '900', hexCode: '6B3D00' },
  { label: '950', hexCode: '4D2C00' },
];

const successColors = [
  { label: '25', hexCode: 'F8FBF8' },
  { label: '50', hexCode: 'F3FFF6' },
  { label: '100', hexCode: 'B1EEB9' },
  { label: '200', hexCode: '91E99E' },
  { label: '300', hexCode: '71E382' },
  { label: '400', hexCode: '52DD67' },
  { label: '500', hexCode: '32D74B' },
  { label: '600', hexCode: '2EBF43' },
  { label: '700', hexCode: '2AA63C' },
  { label: '800', hexCode: '268E34' },
  { label: '900', hexCode: '22762C' },
  { label: '950', hexCode: '0D3510' },
];

const oceanBlueColors = [
  { label: '25', hexCode: 'E2EDFF' },
  { label: '50', hexCode: 'CFE0FB' },
  { label: '100', hexCode: 'B6D1F9' },
  { label: '200', hexCode: '9EC1F7' },
  { label: '300', hexCode: '85B2F4' },
  { label: '400', hexCode: '6DA2F2' },
  { label: '500', hexCode: '5492F0' },
  { label: '600', hexCode: '3C83EE' },
  { label: '700', hexCode: '3069BE' },
  { label: '800', hexCode: '244F8F' },
  { label: '900', hexCode: '18345F' },
  { label: '950', hexCode: '0C1A30' },
];

export default function ColorPalette() {
  return (
    <Box className="color-palette" sx={{ display: 'flex', flexDirection: 'column', gap: '44px' }}>
      <Box className="color-palette__primary" sx={{ display: 'flex', flexDirection: 'column', gap: '44px' }}>
        <Typography
          sx={{
            color: '#323539',
            fontFamily: 'Inter',
            fontSize: '27px',
            fontWeight: 600,
            lineHeight: '33px',
            letterSpacing: '-0.55px',
          }}
        >
          Primary Colors
        </Typography>

        <ColorSection title="Base" colors={baseColors} />
        <ColorSection title="Neutral" colors={neutralColors} />
        <ColorSection title="Gray" colors={grayColors} />
        <ColorSection title="Primary (Coral)" colors={coralColors} />
        <ColorSection title="Primary (Fushia)" colors={fushiaColors} />
      </Box>

      <Box className="color-palette__secondary" sx={{ display: 'flex', flexDirection: 'column', gap: '44px' }}>
        <Typography
          sx={{
            color: '#323539',
            fontFamily: 'Inter',
            fontSize: '27px',
            fontWeight: 600,
            lineHeight: '33px',
            letterSpacing: '-0.55px',
          }}
        >
          Secondary Colors
        </Typography>

        <ColorSection title="Error" colors={errorColors} />
        <ColorSection title="Warning" colors={warningColors} />
        <ColorSection title="Success" colors={successColors} />
        <ColorSection title="Ocean Blue" colors={oceanBlueColors} />
      </Box>
    </Box>
  );
}
