"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { type Language, siteContent } from "@/content/site";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  content: (typeof siteContent)[Language];
};
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("it");
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("emilia-language");
      if (stored === "it" || stored === "en") setLanguageState(stored);
    } catch {
      /* The site also works when browser storage is unavailable. */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const value = useMemo(
    () => ({
      language,
      content: siteContent[language],
      setLanguage(next: Language) {
        setLanguageState(next);
        try {
          window.localStorage.setItem("emilia-language", next);
        } catch {
          /* Keep the in-memory preference. */
        }
      },
    }),
    [language],
  );
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value)
    throw new Error("useLanguage must be used within LanguageProvider");
  return value;
}

export function useCopy() {
  const { language } = useLanguage();
  return (italian: string, english: string) =>
    language === "it" ? italian : english;
}
