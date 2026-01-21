import { Box, Typography } from '@mui/material';
import { Slider } from './Slider';

export const SlidersSection = () => {
  const sliderValues = [25, 50, 75, 100];
  const BASE_WIDTH = 320;

  const Row = ({ value, theme, labelPosition }) => (
    <Box
      key={`${theme}-${labelPosition}-${value}`}
      sx={{
        display: 'grid',
        gridTemplateColumns: '96px 1fr',
        alignItems: 'center',
        columnGap: 2,
      }}
    >
      <Typography
        sx={{
          color: '#979AA0',
          fontFamily: 'Inter',
          fontSize: '14px',
          fontWeight: 500,
          letterSpacing: '-0.1px',
          lineHeight: '20px',
        }}
      >
        {`0 → ${value}`}
      </Typography>
      <Slider
        theme={theme}
        initialValue={value}
        width={BASE_WIDTH}
        labelPosition={labelPosition}
        showStartControl={false}
      />
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Box sx={{ display: 'flex', gap: 4 }}>
        <Box sx={{ flex: 1, bgcolor: 'white', p: 4, borderRadius: 2, border: '2px dashed #E5E5E7' }}>
          <Typography sx={{ color: '#323539', fontFamily: 'Inter', fontSize: '20px', fontWeight: 600, mb: 3 }}>
            Light Theme - No Labels
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', rowGap: 2 }}>
            {sliderValues.map((v) => (
              <Row key={`light-no-${v}`} value={v} theme="light" labelPosition="no" />
            ))}
          </Box>
        </Box>

        <Box sx={{ flex: 1, bgcolor: '#323539', p: 4, borderRadius: 2, border: '2px dashed #323539' }}>
          <Typography sx={{ color: '#F9F9F9', fontFamily: 'Inter', fontSize: '20px', fontWeight: 600, mb: 3 }}>
            Dark Theme - No Labels
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', rowGap: 2 }}>
            {sliderValues.map((v) => (
              <Row key={`dark-no-${v}`} value={v} theme="dark" labelPosition="no" />
            ))}
          </Box>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 4 }}>
        <Box sx={{ flex: 1, bgcolor: 'white', p: 4, borderRadius: 2, border: '2px dashed #E5E5E7' }}>
          <Typography sx={{ color: '#323539', fontFamily: 'Inter', fontSize: '20px', fontWeight: 600, mb: 3 }}>
            Light Theme - Bottom Labels
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', rowGap: 4 }}>
            {sliderValues.map((v) => (
              <Row key={`light-bottom-${v}`} value={v} theme="light" labelPosition="bottom" />
            ))}
          </Box>
        </Box>

        <Box sx={{ flex: 1, bgcolor: '#323539', p: 4, borderRadius: 2, border: '2px dashed #323539' }}>
          <Typography sx={{ color: '#F9F9F9', fontFamily: 'Inter', fontSize: '20px', fontWeight: 600, mb: 3 }}>
            Dark Theme - Bottom Labels
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', rowGap: 4 }}>
            {sliderValues.map((v) => (
              <Row key={`dark-bottom-${v}`} value={v} theme="dark" labelPosition="bottom" />
            ))}
          </Box>
        </Box>
      </Box>

      <Box sx={{ p: 3, border: '1px solid #DDDFE4', borderRadius: 2, bgcolor: 'white' }}>
        <Typography sx={{ color: '#323539', fontFamily: 'Inter', fontSize: '18px', fontWeight: 600, mb: 2 }}>
          Example
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', rowGap: 3 }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: '96px 1fr', alignItems: 'center', columnGap: 2 }}>
            <Box />
            <Slider initialValue={65} width={BASE_WIDTH} labelPosition="bottom" showStartControl={false} />
          </Box>
          <Box component="pre" sx={{ m: 0, p: 2, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto', fontFamily: 'monospace' }}>
{`import { Slider } from '../components/sliders/Slider';

<Slider 
  initialValue={65}
  width={320}
  labelPosition="bottom"
  showStartControl={false}
/>`}
          </Box>
        </Box>
      </Box>

      <Box sx={{ p: 3, border: '1px solid #DDDFE4', borderRadius: 2, bgcolor: 'white' }}>
        <Typography sx={{ color: '#323539', fontFamily: 'Inter', fontSize: '18px', fontWeight: 600, mb: 2 }}>
          Usage
        </Typography>
        <Box component="pre" sx={{ m: 0, p: 2, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto', fontFamily: 'monospace' }}>
{`import { Slider } from '../components/sliders/Slider';

// Basic slider with no labels
<Slider 
  initialValue={50} 
  width={320} 
  labelPosition="no" 
/>

// Slider with bottom labels
<Slider 
  initialValue={75} 
  width={240} 
  labelPosition="bottom" 
/>

// Slider with top floating tooltip
<Slider 
  initialValue={25} 
  width={160} 
  labelPosition="topFloating" 
/>

// Dark theme slider
<Slider 
  theme="dark"
  initialValue={50} 
  width={320}
/>`}
        </Box>
      </Box>
    </Box>
  );
};

export default SlidersSection;
