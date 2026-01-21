import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './locales/en.json';
import frTranslations from './locales/fr.json';

i18n.use(initReactI18next).init({
  lng: localStorage.getItem('language') ?? 'en',
  fallbackLng: 'en',
  resources: {
    en: {
      translations: enTranslations,
      translation: enTranslations
    },
    fr: {
      translations: frTranslations,
      translation: frTranslations
    }
  },
  ns: ['translations', 'translation'],
  defaultNS: 'translations',
  interpolation: {
    escapeValue: false
  },
  react: {
    useSuspense: false
  }
});

export default i18n;
