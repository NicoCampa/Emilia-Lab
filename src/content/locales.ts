// Endonyms stay readable regardless of the current UI language.
export const languages = {
  it: "Italiano",
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
};

export type Locale = keyof typeof languages;
export const locales = Object.keys(languages) as Locale[];
export const isLocale = (value: string | null): value is Locale =>
  !!value && Object.hasOwn(languages, value);
export type Catalog = Record<string, string>;
export type Translate = (italian: string, english: string) => string;

export function localizedPath(path: string, locale: Locale) {
  if (!path.startsWith("/") || path.startsWith("//") || locale === "it")
    return path;
  return "/" + locale + path.replace(/^\/(?=[?#]|$)/, "");
}

export function splitPath(path: string): { locale: Locale; path: string } {
  const [, prefix, ...parts] = path.split("/");
  return isLocale(prefix)
    ? { locale: prefix, path: "/" + parts.join("/") }
    : { locale: "it", path };
}

export function translator(locale: Locale, catalog: Catalog = {}) {
  const currency = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });
  const translate = (text: string): string => {
    const price = /^€([\d,]+)( \/ month)?$/.exec(text);
    if (price) {
      const amount = currency.format(Number(price[1].replaceAll(",", "")));
      return price[2] ? amount + " / " + (catalog.month ?? "month") : amount;
    }
    return catalog[text] ?? text;
  };

  // Only copy blocks go through this function. IDs, routes, quiz scores and
  // form input stay independent of the displayed language.
  function mapCopy(value: unknown): unknown {
    if (typeof value === "string") return translate(value);
    if (Array.isArray(value)) return value.map(mapCopy);
    if (value && typeof value === "object")
      return Object.fromEntries(
        Object.entries(value).map(([k, v]) => [k, mapCopy(v)]),
      );
    return value;
  }
  function localize<T>(copy: { it: T; en: T }): T {
    if (locale === "it" || locale === "en") return copy[locale];
    return mapCopy(copy.en) as T;
  }
  const t: Translate = (it, en) => localize({ it, en });
  return { localize, t };
}
