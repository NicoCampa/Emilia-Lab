"use client";
import { useRef, useState } from "react";
import { Check, ChevronDown, Globe2, X } from "lucide-react";
import {
  languages,
  locales,
  localizedPath,
  splitPath,
  type Locale,
} from "@/content/locales";
import { forgetLanguage, languageStorageKey } from "@/lib/browserData";
import Link from "@/components/Link";
import { useLanguage } from "./LanguageProvider";

export function LanguagePicker({ onOpen }: { onOpen: () => void }) {
  const { locale, t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [remember, setRemember] = useState(false);
  const title = t("Scegli la lingua", "Choose language");

  function show() {
    onOpen();
    try {
      setRemember(localStorage.getItem(languageStorageKey) === locale);
    } catch {
      setRemember(false);
    }
    dialog.current?.showModal();
  }
  function choose(code: Locale) {
    try {
      if (remember) localStorage.setItem(languageStorageKey, code);
      else forgetLanguage();
    } catch {
      // The URL still carries the selected language.
    }
    dialog.current?.close();
    if (code === locale) return;
    const { path } = splitPath(location.pathname);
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
          <div className="browser-preference">
            <label className="remember-choice">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
              />
              {t("Ricorda la mia prossima scelta su questo dispositivo", "Remember my next selection on this device")}
            </label>
            <Link href="/privacy#browser-data" onClick={() => dialog.current?.close()}>
              {t("Opzioni di memoria locale", "Local storage settings")}
            </Link>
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
