import React, { useState } from 'react';
import { Box, Typography, TextField, IconButton, InputAdornment, Popover } from '@mui/material';
import dayjs from 'dayjs';
import { DateOnce } from './DateOnce';
import { DatePeriod } from './DatePeriod';
import { ButtonsOutline, ButtonsFilled } from '../buttons';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';

export const DatePickerSection = () => {
  const [onceLight, setOnceLight] = useState(dayjs());
  const [onceDark, setOnceDark] = useState(dayjs());
  const [periodStartLight, setPeriodStartLight] = useState(dayjs().date(13));
  const [periodEndLight, setPeriodEndLight] = useState(null);
  const [periodStartDark, setPeriodStartDark] = useState(dayjs().date(13));
  const [periodEndDark, setPeriodEndDark] = useState(null);

  const handlePeriodLight = (s, e) => {
    setPeriodStartLight(s);
    setPeriodEndLight(e);
  };
  const handlePeriodDark = (s, e) => {
    setPeriodStartDark(s);
    setPeriodEndDark(e);
  };

  const [onceExampleDate, setOnceExampleDate] = useState(null);
  const [onceExampleInput, setOnceExampleInput] = useState('');
  const [onceAnchor, setOnceAnchor] = useState(null);

  const [periodExampleStart, setPeriodExampleStart] = useState(null);
  const [periodExampleEnd, setPeriodExampleEnd] = useState(null);
  const [periodStartInput, setPeriodStartInput] = useState('');
  const [periodEndInput, setPeriodEndInput] = useState('');
  const [periodAnchor, setPeriodAnchor] = useState(null);

  const cardLight = {
    p: 2,
    border: '1px solid #DDDFE4',
    borderRadius: '12px',
    backgroundColor: '#ffffff',
  };

  const cardDark = {
    p: 2,
    border: '1px solid #2D2F33',
    borderRadius: '12px',
    backgroundColor: '#111214',
  };

  const footer = (mode) => (
    <Box sx={{ display: 'flex', gap: 1.5, mt: 1.5 }}>
      <ButtonsOutline outlineType="stroke" themeMode={mode} size="small">
        Close
      </ButtonsOutline>
      <ButtonsFilled hierarchy="primary" size="small">
        Continue
      </ButtonsFilled>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'max-content max-content', gap: 2, alignItems: 'start', justifyItems: 'start' }}>
        <Box sx={cardLight}>
          <Typography sx={{ color: '#323539', fontSize: '14px', fontWeight: 600, mb: 1 }}>
            Period
          </Typography>
          <DatePeriod
            mode="light"
            defaultStart={periodStartLight}
            defaultEnd={periodEndLight}
            onChange={handlePeriodLight}
          />
          {footer('light')}
        </Box>
        <Box sx={{ ...cardLight, width: 'fit-content' }}>
          <Typography sx={{ color: '#323539', fontSize: '14px', fontWeight: 600, mb: 1 }}>
            Once
          </Typography>
          <DateOnce mode="light" defaultValue={onceLight} onChange={setOnceLight} />
          {footer('light')}
        </Box>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'max-content max-content', gap: 2, alignItems: 'start', justifyItems: 'start' }}>
        <Box sx={cardDark}>
          <Typography sx={{ color: '#E5E5E7', fontSize: '14px', fontWeight: 600, mb: 1 }}>
            Period
          </Typography>
          <DatePeriod
            mode="dark"
            defaultStart={periodStartDark}
            defaultEnd={periodEndDark}
            onChange={handlePeriodDark}
          />
          {footer('dark')}
        </Box>
        <Box sx={{ ...cardDark, width: 'fit-content' }}>
          <Typography sx={{ color: '#E5E5E7', fontSize: '14px', fontWeight: 600, mb: 1 }}>
            Once
          </Typography>
          <DateOnce mode="dark" defaultValue={onceDark} onChange={setOnceDark} />
          {footer('dark')}
        </Box>
      </Box>

      <Box sx={cardLight}>
        <Typography sx={{ color: '#323539', fontSize: '14px', fontWeight: 600, mb: 1 }}>
          Example
        </Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: 'max-content max-content', gap: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <TextField
              label="Start date"
              value={periodStartInput}
              onChange={() => {}}
              InputProps={{
                readOnly: true,
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={(e) => setPeriodAnchor(e.currentTarget)}>
                      <CalendarMonthOutlinedIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ minWidth: 240 }}
            />
            <TextField
              label="End date"
              value={periodEndInput}
              onChange={() => {}}
              InputProps={{
                readOnly: true,
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={(e) => setPeriodAnchor(e.currentTarget)}>
                      <CalendarMonthOutlinedIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ minWidth: 240 }}
            />

            <Popover
              open={Boolean(periodAnchor)}
              anchorEl={periodAnchor}
              onClose={() => setPeriodAnchor(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <Box sx={{ p: 2, width: 700 }}>
                <DatePeriod
                  mode="light"
                  defaultStart={periodExampleStart}
                  defaultEnd={periodExampleEnd}
                  onChange={(s, e) => {
                    setPeriodExampleStart(s);
                    setPeriodExampleEnd(e);
                  }}
                />
                <Box sx={{ display: 'flex', gap: 1.5, mt: 1.5, justifyContent: 'flex-end' }}>
                  <ButtonsOutline outlineType="stroke" size="small" onClick={() => setPeriodAnchor(null)}>
                    Close
                  </ButtonsOutline>
                  <ButtonsFilled hierarchy="primary" size="small" onClick={() => {
                    const fmt = (d) => (d ? d.format('MMMM DD, YYYY') : '');
                    setPeriodStartInput(fmt(periodExampleStart));
                    setPeriodEndInput(fmt(periodExampleEnd));
                    setPeriodAnchor(null);
                  }}>
                    Continue
                  </ButtonsFilled>
                </Box>
              </Box>
            </Popover>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <TextField
              label="Date"
              value={onceExampleInput}
              onChange={() => {}}
              InputProps={{
                readOnly: true,
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={(e) => setOnceAnchor(e.currentTarget)}>
                      <CalendarMonthOutlinedIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{ minWidth: 240 }}
            />

            <Popover
              open={Boolean(onceAnchor)}
              anchorEl={onceAnchor}
              onClose={() => setOnceAnchor(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <Box sx={{ p: 2 }}>
                <DateOnce
                  mode="light"
                  defaultValue={onceExampleDate}
                  onChange={(d) => setOnceExampleDate(d)}
                />
                <Box sx={{ display: 'flex', gap: 1.5, mt: 1.5, justifyContent: 'flex-end' }}>
                  <ButtonsOutline outlineType="stroke" size="small" onClick={() => setOnceAnchor(null)}>
                    Close
                  </ButtonsOutline>
                  <ButtonsFilled hierarchy="primary" size="small" onClick={() => {
                    const val = onceExampleDate ? onceExampleDate.format('MMMM DD, YYYY') : '';
                    setOnceExampleInput(val);
                    setOnceAnchor(null);
                  }}>
                    Continue
                  </ButtonsFilled>
                </Box>
              </Box>
            </Popover>
          </Box>
        </Box>
      </Box>

      <Box sx={cardLight}>
        <Typography sx={{ color: '#323539', fontSize: '14px', fontWeight: 600, mb: 1 }}>
          Usage
        </Typography>
        <Box component="pre" sx={{ m: 0, p: 2, bgcolor: '#F8F9FB', borderRadius: 1, fontSize: 12, overflow: 'auto', fontFamily: 'monospace' }}>
{`import { DateOnce, DatePeriod } from './components/datepicker';

// Once (single date)
<DateOnce mode="light" />
<DateOnce mode="dark" />

// Period (start/end)
<DatePeriod mode="light" />
<DatePeriod mode="dark" />`}
        </Box>
      </Box>
    </Box>
  );
};

export default DatePickerSection;
