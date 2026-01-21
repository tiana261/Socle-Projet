import React, { useState, useCallback } from 'react';
import { Box } from '@mui/material';
import dayjs from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { PickersDay } from '@mui/x-date-pickers/PickersDay';

export const DatePeriod = ({
  mode = 'light',
  defaultStart = dayjs(),
  defaultEnd = dayjs().add(7, 'day'),
  onChange,
}) => {
  const [start, setStart] = useState(defaultStart);
  const [end, setEnd] = useState(defaultEnd);

  const light = mode === 'light';

  const handleSelect = useCallback((newDay) => {
    if (!newDay) return;
    if (start && end) {
      setStart(newDay);
      setEnd(null);
      onChange?.(newDay, null);
      return;
    }
    if (!start) {
      setStart(newDay);
      onChange?.(newDay, end ?? null);
      return;
    }
    if (newDay.isBefore(start, 'day')) {
      setEnd(start);
      setStart(newDay);
      onChange?.(newDay, start);
    } else if (newDay.isSame(start, 'day')) {
      setEnd(newDay);
      onChange?.(start, newDay);
    } else {
      setEnd(newDay);
      onChange?.(start, newDay);
    }
  }, [start, end, onChange]);

  const Day = (props) => {
    const { day } = props;
    const isStart = !!start && day.isSame(start, 'day');
    const isEnd = !!end && day.isSame(end, 'day');
    const inRange = !!start && !!end && day.isAfter(start, 'day') && day.isBefore(end, 'day');

    const rangeBg = light ? 'rgba(255, 73, 70, 0.12)' : 'rgba(255, 73, 70, 0.25)';

    return (
      <PickersDay
        {...props}
        sx={{
          ...(inRange && {
            backgroundColor: rangeBg,
            borderRadius: '8px',
            color: light ? '#323539' : '#E5E5E7',
          }),
          ...((isStart || isEnd) && {
            background: 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)',
            color: '#FFF',
            borderRadius: '8px',
          }),
        }}
      />
    );
  };

  const surfaceSx = {
    p: 1.25,
    border: '1px solid',
    borderColor: light ? '#E5E5E7' : '#2D2F33',
    borderRadius: '12px',
    backgroundColor: light ? '#FFFFFF' : '#1B1C1F',
    '.MuiPickersDay-root.Mui-selected': {
      background: 'linear-gradient(90deg, #FF4946 0%, #FF1A8C 100%)',
      color: '#FFF',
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
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{ ...surfaceSx }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
          <DateCalendar
            value={start}
            onChange={handleSelect}
            referenceDate={start ?? dayjs()}
            slots={{ day: Day }}
          />
          <DateCalendar
            value={end}
            onChange={handleSelect}
            referenceDate={start ? start.add(1, 'month') : dayjs().add(1, 'month')}
            slots={{ day: Day }}
          />
        </Box>
      </Box>
    </LocalizationProvider>
  );
};

export default DatePeriod;
