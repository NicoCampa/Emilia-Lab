import { NextResponse, type NextRequest } from "next/server";
import { splitPath } from "./content/locales";

// Keep links to retired translations working on the default Italian site.
const retiredLocales = new Set([
  "az", "ba", "be", "bg", "br", "bs", "ca", "co", "crh", "cs",
  "cv", "cy", "da", "el", "et", "eu", "fi", "fo", "fur", "fy",
  "ga", "gd", "gl", "gv", "hr", "hu", "hy", "is", "ka", "kk",
  "lb", "lij", "lmo", "lt", "lv", "mk", "mt", "nl", "no", "oc",
  "os", "pl", "pt", "ro", "rom", "ru", "scn", "se", "sk", "sl",
  "sq", "sr", "sv", "szl", "tr", "tt", "udm", "uk", "vec", "yi",
]);

// Reuse the same page tree for each language. The public URL stays localized.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, prefix, ...segments] = pathname.split("/");
  if (retiredLocales.has(prefix)) {
    const url = new URL(request.url);
    url.pathname = "/" + segments.join("/");
    return NextResponse.redirect(url, 308);
  }

  const { locale, path } = splitPath(pathname);
  const headers = new Headers(request.headers);
  headers.set("x-emilia-locale", locale);
  const options = { request: { headers } };
  if (path === pathname) return NextResponse.next(options);
  const url = new URL(request.url);
  url.pathname = path;
  return locale === "it"
    ? NextResponse.redirect(url, 308)
    : NextResponse.rewrite(url, options);
}

export const config = {
  matcher: ["/((?!api/|_next/|.*\\..*).*)"],
};
