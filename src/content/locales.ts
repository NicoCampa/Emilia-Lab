// Endonyms stay readable regardless of the current UI language.
export const languages = {
  it: "Italiano",
  en: "English",
  sq: "Shqip",
  hy: "Հայերեն",
  az: "Azərbaycanca",
  eu: "Euskara",
  ba: "Башҡортса",
  be: "Беларуская",
  bs: "Bosanski",
  br: "Brezhoneg",
  bg: "Български",
  ca: "Català",
  cv: "Чӑвашла",
  co: "Corsu",
  crh: "Къырымтатарджа",
  hr: "Hrvatski",
  cs: "Čeština",
  da: "Dansk",
  nl: "Nederlands",
  et: "Eesti",
  fo: "Føroyskt",
  fi: "Suomi",
  fr: "Français",
  fy: "Frysk",
  fur: "Furlan",
  gl: "Galego",
  ka: "ქართული",
  de: "Deutsch",
  el: "Ελληνικά",
  hu: "Magyar",
  is: "Íslenska",
  ga: "Gaeilge",
  kk: "Қазақша",
  lv: "Latviešu",
  lij: "Ligure",
  lt: "Lietuvių",
  lmo: "Lombard",
  lb: "Lëtzebuergesch",
  mk: "Македонски",
  mt: "Malti",
  gv: "Gaelg",
  no: "Norsk bokmål",
  oc: "Occitan",
  os: "Ирон",
  pl: "Polski",
  pt: "Português",
  ro: "Română",
  rom: "Romani čhib",
  ru: "Русский",
  se: "Davvisámegiella",
  gd: "Gàidhlig",
  sr: "Српски",
  scn: "Sicilianu",
  szl: "Ślōnski",
  sk: "Slovenčina",
  sl: "Slovenščina",
  es: "Español",
  sv: "Svenska",
  tt: "Татарча",
  tr: "Türkçe",
  udm: "Удмурт",
  uk: "Українська",
  vec: "Vèneto",
  cy: "Cymraeg",
  yi: "ייִדיש",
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
