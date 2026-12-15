"use client";
import Image from "next/image";
import Link from "@/components/Link";
import { splitPath } from "@/content/locales";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useCopy } from "./LanguageProvider";
import { contactEmail } from "@/content/site";

export function Footer() {
  const t = useCopy();
  const home = splitPath(usePathname()).path === "/";
  return (
    <footer className={home ? "sunset" : "studio-footer"}>
      {home && (
        <Image
          alt=""
          src="/studio/tramonto.webp"
          loading="eager"
          fill
          unoptimized
        />
      )}
      <div className="studio-wrap">
        {home && (
          <div className="farewell">
            <h2 className="serif">{t("Parliamone.", "Let’s talk.")}</h2>
            <div>
              <Link className="pill light" href="/contatti">
                {t("Raccontami il progetto", "Tell me about your project")}
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <a className="email" href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
            </div>
          </div>
        )}
        <div className="footer-line">
          <Link href="/" aria-label={"Emilia Lab — " + t("Home", "Homepage")}>
            <BrandMark />
          </Link>
          {!home && <Link href="/contatti">{t("Contatti", "Contact")}</Link>}
          <Link href="/privacy">{t("Privacy", "Privacy")}</Link>
          <Link href="/impressum">{t("Informazioni legali", "Legal notice")}</Link>
          <span>© 2026 Emilia Lab</span>
        </div>
      </div>
    </footer>
  );
}
