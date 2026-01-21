import React, { useState } from 'react';
import { Box } from '@mui/material';
import dayjs from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';

export const DateOnce = ({ mode = 'light', defaultValue = dayjs(), onChange }) => {
  const [value, setValue] = useState(defaultValue);

  const light = mode === 'light';

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          p: 1.25,
          border: '1px solid',
          borderColor: light ? '#E5E5E7' : '#2D2F33',
          borderRadius: '12px',
          backgroundColor: light ? '#FFFFFF' : '#1B1C1F',
          '.MuiPickersDay-root.Mui-selected': {
            background: 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)',
            color: '#FFF',
            borderRadius: '8px',
          },
          '.MuiPickersDay-root:not(.Mui-selected)': {
            color: light ? '#323539' : '#E5E5E7',
          },
          '.MuiPickersCalendarHeader-label': {
            color: light ? '#323539' : '#E5E5E7',
            fontWeight: 600,
          },
          '.MuiIconButton-root': {
            color: light ? '#858C95' : '#A1A6AE',
          },
          '.MuiDayCalendar-weekDayLabel': {
            color: light ? '#C3C7CF' : '#A1A6AE',
            fontWeight: 500,
          },
        }}
      >
        <DateCalendar
          value={value}
          onChange={(newVal) => {
            setValue(newVal);
            onChange?.(newVal);
          }}
        />
      </Box>
    </LocalizationProvider>
  );
};

export default DateOnce;
