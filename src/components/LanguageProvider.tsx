"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { siteContent } from "@/content/site";
import { languageStorageKey, previousLanguageStorageKey } from "@/lib/browserData";
import {
  isLocale,
  localizedPath,
  translator,
  type Catalog,
  type Locale,
} from "@/content/locales";

type Settings = { locale: Locale; catalog: Catalog };
type LanguageContextValue = ReturnType<typeof translator> & {
  locale: Locale;
  content: typeof siteContent.it;
};
const LanguageContext = createContext<LanguageContextValue | null>(null);
export function LanguageProvider({
  children,
  locale,
  catalog,
}: Settings & { children: ReactNode }) {
  useEffect(() => {
    try {
      localStorage.removeItem(previousLanguageStorageKey);
      // Restore only on a bare home visit. Explicit language links take priority.
      if (location.pathname === "/" && !location.search && !location.hash) {
        const saved = localStorage.getItem(languageStorageKey);
        if (isLocale(saved) && saved !== "it") location.replace(localizedPath("/", saved));
      }
    } catch {
      // Local storage can be disabled.
    }
  }, []);
  const value = useMemo(() => {
    const { t, localize } = translator(locale, catalog);
    return { locale, t, localize, content: localize(siteContent) };
  }, [locale, catalog]);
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
  return useLanguage().t;
}
