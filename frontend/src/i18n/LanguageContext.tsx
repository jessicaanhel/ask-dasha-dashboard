import React, { createContext, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { en, Texts } from './en';
import { nl } from './nl';
import { findPage, Language, languageOfPath, PageId } from '../site/pages';

export type { Language } from '../site/pages';

const TEXTS: Record<Language, Texts> = { nl, en };

interface LanguageContextValue {
  language: Language;
  // The page being shown, or null on a "not found" address
  pageId: PageId | null;
  t: Texts;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/*
 * The language comes from the address: Dutch at /, English under /en.
 * So every page has its own address per language (search engines need that), and nothing
 * is stored in the visitor's browser.
 */
export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const page = findPage(pathname);
  const language = page?.language ?? languageOfPath(pathname);

  // Screen readers and the browser's spell check read this
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, pageId: page?.id ?? null, t: TEXTS[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return context;
};

// Shortcut for components that only need the texts
export const useTexts = () => useLanguage().t;
