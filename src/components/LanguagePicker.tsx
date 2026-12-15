"use client";
import { useRef } from "react";
import { Check, ChevronDown, Globe2, X } from "lucide-react";
import {
  languages,
  locales,
  localizedPath,
  splitPath,
  type Locale,
} from "@/content/locales";
import { rememberLanguage, useLanguage } from "./LanguageProvider";

export function LanguagePicker({ onOpen }: { onOpen: () => void }) {
  const { locale, t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const title = t("Scegli la lingua", "Choose language");

  function show() {
    onOpen();
    dialog.current?.showModal();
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
          <div className="language-list">
            {locales.map((code) => (
              <button
                type="button"
                key={code}
                aria-pressed={code === locale}
                onClick={() => choose(code)}
              >
                <bdi lang={code}>{languages[code]}</bdi>
                {code === locale && <Check size={19} aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
