import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import translationEN from '../locales/en/translation.json';
import translationKN from '../locales/kn/translation.json';

const resources = {
  en: {
    translation: translationEN,
  },
  kn: {
    translation: translationKN,
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en', // Default language
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false, // React already escapes XSS
  },
});

export default i18n;
