'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { Lang, Bilingual } from './types';

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (b: Bilingual | undefined) => string;
}

const LangContext = createContext<LangContextValue>({
  lang: 'pt',
  setLang: () => {},
  t: (b) => b?.pt ?? '',
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('pt');

  useEffect(() => {
    const stored = localStorage.getItem('nei-lang') as Lang | null;
    if (stored === 'pt' || stored === 'en') queueMicrotask(() => setLangState(stored));
  }, []);

  function setLang(l: Lang) {
    setLangState(l);
    localStorage.setItem('nei-lang', l);
  }

  function t(b: Bilingual | undefined): string {
    if (!b) return '';
    return b[lang] ?? b.pt ?? '';
  }

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
