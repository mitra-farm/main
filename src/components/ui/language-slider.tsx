import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const LANGUAGES: { code: string; label: string; native?: string }[] = [
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'hi', label: 'हिन्दी', native: 'हिन्दी' },
  { code: 'mr', label: 'मराठी', native: 'मराठी' },
];

const LanguageSlider: React.FC = () => {
  const { i18n } = useTranslation();
  const [lang, setLang] = useState<string>(() => {
    // Prefer i18n current language first (covers onboarding change), then localStorage, then fallback
    try {
      // i18n.language is usually available synchronously
      return i18n?.language || (typeof window !== 'undefined' ? localStorage.getItem('locale') || 'en' : 'en');
    } catch (e) {
      return 'en';
    }
  });

  useEffect(() => {
    if (!lang) return;
    // Only change i18n if it's different
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang).catch(() => {});
    }
    try {
      if (typeof window !== 'undefined') localStorage.setItem('locale', lang);
    } catch (e) {
      // ignore storage errors
    }
  }, [lang, i18n]);

  useEffect(() => {
    // keep internal state in sync if language changed elsewhere
    const handle = () => setLang(i18n.language || 'en');
    handle();
    // @ts-ignore
    if (i18n && i18n.on) i18n.on('languageChanged', handle);
    return () => {
      // @ts-ignore
      if (i18n && i18n.off) i18n.off('languageChanged', handle);
    };
  }, [i18n]);

  return (
    <div className="w-full border-b border-border bg-background/60 backdrop-blur-sm fixed top-0 left-0 right-0 z-50 md:left-80">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-end">
        <div className="flex items-center gap-2 bg-muted/20 rounded-full p-1 shadow-sm">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              onClick={() => setLang(l.code)}
              className={`text-sm font-medium px-3 py-1 rounded-full transition-all duration-150 focus:outline-none ${
                lang === l.code ? 'bg-primary text-primary-foreground shadow' : 'text-foreground/80 hover:bg-muted/40'
              }`}
              aria-pressed={lang === l.code}
              aria-label={`Switch language to ${l.native || l.label}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LanguageSlider;
