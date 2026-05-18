import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext({ language: 'fr', setLanguage: () => {}, t: (k) => k });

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

  const setLanguage = (lang) => {
    localStorage.setItem('reda_lang', lang);
    setLanguageState(lang);
  };

  const toggle = () => setLanguage(language === 'fr' ? 'en' : 'fr');

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggle }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
