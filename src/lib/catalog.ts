import { cache } from "react";
import { headers } from "next/headers";
import {
  isLocale,
  localizedPath,
  locales,
  translator,
  type Catalog,
} from "@/content/locales";
import { siteContent } from "@/content/site";

export const pageCopy = cache(async () => {
  const code = (await headers()).get("x-emilia-locale");
  const locale = isLocale(code) ? code : "it";
  const catalog: Catalog =
    locale === "it" || locale === "en"
      ? {}
      : (await import(`../locales/${locale}.json`)).default;
  const { t, localize } = translator(locale, catalog);
  const content = localize(siteContent);
  function metadata(
    path: string,
    title: string,
    description: string,
    image?: string,
  ) {
    const url = localizedPath(path, locale);
    const languages = Object.fromEntries(
      locales.map((l) => [l, localizedPath(path, l)]),
    );
    return {
      title,
      description,
      alternates: {
        canonical: url,
        languages: { ...languages, "x-default": path },
      },
      openGraph: {
        url,
        title,
        description,
        images: [image ?? "/studio/colli.webp"],
      },
    };
  }
  return { locale, catalog, t, localize, content, metadata };
});
