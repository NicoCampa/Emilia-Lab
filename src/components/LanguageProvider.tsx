"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { siteContent } from "@/content/site";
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
const preference = "emilia-language";

export function rememberLanguage(locale: Locale) {
  try {
    localStorage.setItem(preference, locale);
  } catch {
    // The URL also carries the selection when storage is disabled.
  }
}

export function LanguageProvider({
  children,
  locale,
  catalog,
}: Settings & { children: ReactNode }) {
  useEffect(() => {
    // An explicit language link always wins. Only restore on a bare home visit.
    if (locale !== "it") {
      rememberLanguage(locale);
    } else if (
      location.pathname === "/" &&
      !location.search &&
      !location.hash
    ) {
      try {
        const saved = localStorage.getItem(preference);
        if (isLocale(saved) && saved !== "it")
          location.replace(localizedPath("/", saved));
      } catch {
        // Private browsing may disable storage.
      }
    }
  }, [locale]);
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
