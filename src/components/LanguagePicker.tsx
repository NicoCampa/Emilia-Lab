"use client";
import { useRef, useState } from "react";
import { Check, ChevronDown, Globe2, Search, X } from "lucide-react";
import {
  languages,
  locales,
  localizedPath,
  splitPath,
  type Locale,
} from "@/content/locales";
import { rememberLanguage, useLanguage } from "./LanguageProvider";

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("ł", "l")
    .replaceAll("ø", "o");
}

function optionsFor(locale: Locale) {
  const names = new Intl.DisplayNames([locale, "en"], {
    type: "language",
    fallback: "none",
  });
  const english = new Intl.DisplayNames(["en"], {
    type: "language",
    fallback: "none",
  });
  const collator = new Intl.Collator(locale, { sensitivity: "base" });
  return locales
    .map((code) => {
      const native = languages[code];
      const label = names.of(code) ?? english.of(code) ?? native;
      return {
        code,
        native,
        label,
        search: normalize([native, label, english.of(code), code].join(" ")),
      };
    })
    .sort((a, b) => collator.compare(a.label, b.label));
}

export function LanguagePicker({ onOpen }: { onOpen: () => void }) {
  const { locale, t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, search] = useState("");
  const [options, setOptions] = useState<ReturnType<typeof optionsFor>>([]);
  const term = normalize(query.trim());
  const filtered = options
    .filter((item) => item.search.includes(term))
    .sort((a, b) => Number(b.code === term) - Number(a.code === term));
  const title = t("Scegli la lingua", "Choose language");

  function show() {
    onOpen();
    search("");
    setOptions(optionsFor(locale));
    dialog.current?.showModal();
    input.current?.focus();
  }
  function choose(code: Locale) {
    dialog.current?.close();
    if (code === locale) return;
    const { path } = splitPath(location.pathname);
    rememberLanguage(code);
    location.assign(
      localizedPath(path, code) + location.search + location.hash,
    );
  }

  return (
    <>
      <button
        className="language-switch"
        type="button"
        aria-haspopup="dialog"
        aria-label={title + " · " + languages[locale]}
        title={title}
        onClick={show}
      >
        <Globe2 size={19} aria-hidden="true" />
        <bdi>{locale.toUpperCase()}</bdi>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      <dialog
        className="language-dialog"
        ref={dialog}
        aria-labelledby="language-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={() => setOptions([])}
      >
        <div>
          <div className="language-heading">
            <h2 id="language-title">{title}</h2>
            <button
              type="button"
              aria-label={t("Chiudi", "Close")}
              onClick={() => dialog.current?.close()}
            >
              <X size={23} aria-hidden="true" />
            </button>
          </div>
          <label className="language-search">
            <Search size={20} aria-hidden="true" />
            <input
              ref={input}
              type="search"
              autoComplete="off"
              spellCheck={false}
              aria-label={t("Cerca lingua", "Search languages")}
              placeholder={t("Cerca lingua", "Search languages")}
              value={query}
              onChange={(event) => search(event.target.value)}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" &&
                  (filtered.length === 1 || filtered[0]?.code === term)
                )
                  choose(filtered[0].code);
              }}
            />
          </label>
          <div className="language-list" key={term}>
            {filtered.length === 0 && (
              <p role="status">
                {t("Nessuna lingua trovata", "No languages found")}
              </p>
            )}
            {filtered.map(({ code, native, label }) => (
              <button
                type="button"
                key={code}
                aria-pressed={code === locale}
                onClick={() => choose(code)}
              >
                <span>
                  <bdi lang={code}>{native}</bdi>
                  <small>{label}</small>
                </span>
                {code === locale && <Check size={19} aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
