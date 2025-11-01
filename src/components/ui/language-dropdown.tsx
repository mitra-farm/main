import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const OPTIONS = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'mr', label: 'मराठी' },
];

const LanguageDropdown: React.FC = () => {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(() => i18n?.language || (typeof window !== 'undefined' ? localStorage.getItem('locale') || 'en' : 'en'));

  useEffect(() => {
    const handle = () => setValue(i18n.language || 'en');
    handle();
    // @ts-ignore
    if (i18n && i18n.on) i18n.on('languageChanged', handle);
    return () => {
      // @ts-ignore
      if (i18n && i18n.off) i18n.off('languageChanged', handle);
    };
  }, [i18n]);

  const select = (code: string) => {
    setValue(code);
    try { if (typeof window !== 'undefined') localStorage.setItem('locale', code); } catch (e) {}
    if (i18n.language !== code) i18n.changeLanguage(code).catch(() => {});
    setOpen(false);
  };

  return (
    <div className="relative inline-block text-left">
      <div>
        <button
          type="button"
          onClick={() => setOpen((s) => !s)}
          className="inline-flex justify-center w-full rounded-md border border-border shadow-sm px-3 py-1 bg-card text-sm font-medium text-foreground hover:bg-muted/50"
          aria-expanded={open}
          aria-haspopup="true"
        >
          {OPTIONS.find(o => o.code === value)?.label || 'Language'}
        </button>
      </div>

      {open && (
        <div className="origin-top-right absolute right-0 mt-2 w-44 rounded-md shadow-lg bg-card ring-1 ring-black ring-opacity-5 focus:outline-none z-30">
          <div className="py-1">
            {OPTIONS.map((opt) => (
              <button
                key={opt.code}
                onClick={() => select(opt.code)}
                className={`w-full text-left px-4 py-2 text-sm ${value === opt.code ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-muted/30'}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageDropdown;
