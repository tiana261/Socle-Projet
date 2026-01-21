import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n/config';
import { lightPalette } from './theme';
import App from './App';
import AppProviders from './app/providers/AppProviders';

const theme = createTheme({
  palette: lightPalette,
  typography: {
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
});

function AppWithProviders() {
  return (
    <AppProviders>
      <I18nextProvider i18n={i18n}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <App />
        </ThemeProvider>
      </I18nextProvider>
    </AppProviders>
  );
}

export default AppWithProviders;
