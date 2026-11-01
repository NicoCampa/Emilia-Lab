"use client";

import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { useLanguage } from "./LanguageProvider";
import { contactEmail } from "@/content/site";

export function Footer() {
  const { content } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link href="/" aria-label="Emilia Lab — Home">
          <BrandMark />
        </Link>
        <nav aria-label="Footer">
          <Link href="/learn">{content.nav.paths}</Link>
          <Link href="/playground">{content.nav.playground}</Link>
          <a href={`mailto:${contactEmail}`}>{content.footer.contact}</a>
          <Link href="/privacy">{content.footer.privacy}</Link>
        </nav>
        <p>© 2026 Emilia Lab. {content.footer.copyright}</p>
      </div>
    </footer>
  );
}
