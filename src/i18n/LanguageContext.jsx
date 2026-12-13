import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from './translations';

const LanguageContext = createContext(null);
const STORAGE_KEY = 'john-portfolio-language';

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en';

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'km') return saved;
    } catch {
      /* Ignore blocked localStorage. */
    }

    const browserLang = window.navigator.language?.toLowerCase() ?? '';
    return browserLang.startsWith('km') ? 'km' : 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* Ignore blocked localStorage. */
    }

    document.title =
      lang === 'km' ? 'John — អ្នកបង្កើតគេហទំព័រ' : 'John — Creative Developer';
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, copy: translations[lang] }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
