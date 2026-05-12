import React, { createContext, useContext, useState } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'fr');

  const t = (key) => translations[lang]?.[key] ?? translations['fr'][key] ?? key;

  const toggleLang = () => {
    const next = lang === 'fr' ? 'pu' : 'fr';
    setLang(next);
    localStorage.setItem('lang', next);
  };

  const setLanguage = (code) => {
    setLang(code);
    localStorage.setItem('lang', code);
  };

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang doit être utilisé dans LanguageProvider');
  return ctx;
};
