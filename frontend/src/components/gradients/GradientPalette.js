import { Box } from '@mui/material';
import GradientSection from './GradientSection';

const mainGradients = [
  [
    {
      gradient: 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)',
      startNumber: '600',
      startHex: 'ff4946',
      degree: '90deg',
      endNumber: '600',
      endHex: 'ff1a8c',
    },
    {
      gradient: 'linear-gradient(252deg, #FF4946 12.44%, #FF1A8C 87.56%)',
      startNumber: '600',
      startHex: '3E67E3',
      degree: '-90deg',
      endNumber: '600',
      endHex: '5390F8',
    },
  ],
  [
    {
      gradient: 'linear-gradient(90deg, #F8F9FB 0%, #F5F5F5 100%)',
      startNumber: '100',
      startHex: 'F8F9FB',
      degree: '90deg',
      endNumber: '400',
      endHex: 'F5F5F5',
    },
    {
      gradient: 'linear-gradient(258deg, #DDDFE4 17.37%, #878D97 82.63%)',
      startNumber: '800',
      startHex: '878D97',
      degree: '45deg',
      endNumber: '700',
      endHex: 'DDDFE4',
    },
    {
      gradient: 'linear-gradient(45deg, #101828 14.64%, #475467 85.36%)',
      startNumber: '900',
      startHex: '151B28',
      degree: '90deg',
      endNumber: '200',
      endHex: '384255',
    },
  ],
];

const pastelGradients = [
  [
    {
      gradient: 'linear-gradient(90deg, #F5E6E5 0%, #F6EFF2 100%)',
      startHex: 'F5E6E5',
      degree: '90deg',
      endHex: 'F6EFF2',
    },
    {
      gradient: 'linear-gradient(90deg, #F6EFF2 0%, #F5E6E5 100%)',
      startHex: 'F6EFF2',
      degree: '-90deg',
      endHex: 'F6EFF2',
    },
  ],
];

export default function GradientPalette() {
  return (
    <Box 
      className="gradient-palette" 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'flex-start', 
        gap: '64px', 
        alignSelf: 'stretch' 
      }}
    >
      <GradientSection title="Main" gradients={mainGradients} />
      <GradientSection title="Pastel" gradients={pastelGradients} />
    </Box>
  );
}
