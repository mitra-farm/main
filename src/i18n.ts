import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import hi from './locales/hi.json';
import mr from './locales/mr.json';

i18n
	.use(initReactI18next)
	.init({
		resources: {
			en: { translation: en },
			hi: { translation: hi },
			mr: { translation: mr },
		},
		// Try to restore persisted locale from localStorage, otherwise fall back to navigator or 'en'
		lng: (typeof window !== 'undefined' && localStorage.getItem('locale')) || (typeof navigator !== 'undefined' ? navigator.language.split('-')[0] : 'en') || 'en',
		fallbackLng: 'en',
		interpolation: { escapeValue: false },
	});

export default i18n;
