'use client';

import { createContext, useContext, useEffect, ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { dictionaries, Language } from './dictionaries';
import { langFromPath, localizePath, stripLocale } from './locale';

type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: typeof dictionaries.en;
  /** Prefix an internal path with the current language (/ai/x -> /th/ai/x). */
  href: (path: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  // The language comes from the URL so each language has its own crawlable page.
  const lang = langFromPath(pathname);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Language) => {
    if (next === lang) return;
    const target = localizePath(next, stripLocale(pathname || '/'));
    router.push(target + window.location.hash);
  };

  const href = (path: string) => localizePath(lang, path);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang], href }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      lang: 'en' as Language,
      setLang: () => {},
      t: dictionaries.en,
      href: (path: string) => path,
    };
  }
  return context;
}
