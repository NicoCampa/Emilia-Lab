import { NextResponse, type NextRequest } from "next/server";
import { splitPath } from "./content/locales";

// Reuse the same page tree for each language. The public URL stays localized.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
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
