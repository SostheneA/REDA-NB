import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';

const LanguageContext = createContext({ language: 'fr', setLanguage: () => {}, toggle: () => {} });

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('reda_lang') || 'fr';
    }
    return 'fr';
  });

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((lang) => {
    localStorage.setItem('reda_lang', lang);
    setLanguageState(lang);
  }, []);

  const toggle = useCallback(() => {
    setLanguageState((prev) => {
      const next = prev === 'fr' ? 'en' : 'fr';
      localStorage.setItem('reda_lang', next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ language, setLanguage, toggle }),
    [language, setLanguage, toggle]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
