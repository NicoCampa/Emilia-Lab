"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";
import { BrandMark } from "./BrandMark";

export function Navbar() {
  const { content, language, setLanguage } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const links = [
    { href: "/#servizi", label: content.nav.services },
    { href: "/#progetti", label: content.nav.projects },
    { href: "/laboratorio", label: content.nav.lab },
    { href: "/learn", label: "Academy" },
  ];

  useEffect(() => {
    if (!open) return;
    function close(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    function outside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setOpen(false);
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {content.footer.skip}
      </a>
      <header
        className={`site-header ${pathname === "/" ? "over-photo" : ""} ${open ? "nav-open" : ""}`}
        ref={header}
      >
        <div className="studio-wrap header-inner">
          <Link
            href="/"
            aria-label="Emilia Lab — Home"
            onClick={() => setOpen(false)}
          >
            <BrandMark />
          </Link>
          <nav
            className="desktop-nav"
            aria-label={
              language === "it" ? "Navigazione principale" : "Main navigation"
            }
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <div
              className="language-switch"
              role="group"
              aria-label={language === "it" ? "Lingua" : "Language"}
            >
              {(["it", "en"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  lang={item}
                  aria-label={item === "it" ? "Italiano" : "English"}
                  aria-pressed={language === item}
                  onClick={() => setLanguage(item)}
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>
            <Link
              className="pill header-cta"
              onClick={() => setOpen(false)}
              href="/contatti"
            >
              {content.nav.contact}
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <button
              className="menu-toggle"
              ref={menuButton}
              type="button"
              aria-controls="mobile-navigation"
              aria-expanded={open}
              aria-label={open ? content.nav.close : content.nav.open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
        {open ? (
          <nav
            className="mobile-nav"
            id="mobile-navigation"
            aria-label={
              language === "it" ? "Navigazione mobile" : "Mobile navigation"
            }
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              className="pill"
              href="/contatti"
              onClick={() => setOpen(false)}
            >
              {content.nav.contact}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </nav>
        ) : null}
      </header>
    </>
  );
}
