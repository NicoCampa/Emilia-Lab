"use client";
import Link from "@/components/Link";
import { useState } from "react";
import { ArrowUpRight, Copy } from "lucide-react";
import { contactEmail } from "@/content/site";
import { services, training } from "@/content/studio";
import { useCopy, useLanguage } from "../LanguageProvider";

export function ContactPage({
  initial,
  option,
}: {
  initial?: string;
  option: number;
}) {
  const t = useCopy();
  const { localize } = useLanguage();
  const choices = [
    ...services.map((s) => ({
      slug: s.slug,
      name: t(s.name, s.name),
      items: localize(s).packages,
    })),
    {
      slug: "academy",
      name: t("Consulenza e formazione", "Consulting and training"),
      items: localize(training),
    },
    { slug: "altro", name: t("Altro progetto", "Another project"), items: [] },
  ];
  const [slug, select] = useState(
    choices.find((x) => x.slug === initial)?.slug ?? "altro",
  );
  const current = choices.find((x) => x.slug === slug)!;
  const [item, choose] = useState(current.items[option] ? option : -1);
  const [name, setName] = useState("");
  const [text, edit] = useState("");
  const [copied, mark] = useState<"ok" | "manual" | null>(null);
  const subject = `Emilia Lab — ${current.name}`;
  const selected =
    current.items[item]?.[0] ??
    (slug === "web"
      ? t("Prima analisi gratuita", "Free initial review")
      : current.name);
  const body = [
    t("Ciao, sono {name}.", "Hello, my name is {name}.").replace("{name}", () =>
      name.trim(),
    ),
    t("Mi interessa {project}.", "I’m interested in {project}.").replace(
      "{project}",
      () => selected,
    ),
    "",
    text.trim(),
  ].join("\n");
  const href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const valid = !!name.trim() && !!text.trim();
  async function copy() {
    try {
      await navigator.clipboard.writeText(subject + "\n\n" + body);
      mark("ok");
    } catch {
      mark("manual");
    }
  }
  return (
    <div className="studio-wrap inner-page split contact-page">
      <div>
        <h1 className="serif">{t("Parliamone.", "Let’s talk.")}</h1>
        <p className="intro-text">
          {t(
            "Sono Nicolò, il freelance dietro Emilia Lab. Raccontami cosa vorresti fare, quali strumenti usi e quando vorresti partire.",
            "I’m Nicolò, the freelancer behind Emilia Lab. Tell me what you have in mind, what tools you use and when you’d like to start.",
          )}
        </p>
        <a className="email" href={`mailto:${contactEmail}`}>
          {contactEmail}
        </a>
        <p className="fine">
          <Link href="/impressum">{t("Informazioni legali", "Legal notice")}</Link>
        </p>
      </div>
      <form
        className="fields"
        onChange={() => mark(null)}
        onSubmit={(e) => {
          e.preventDefault();
          if (valid) window.location.href = href;
        }}
      >
        <label>
          {t("Il tuo nome", "Your name")}
          <input
            autoComplete="name"
            required
            maxLength={70}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          {t("Servizio", "Service")}
          <select
            value={slug}
            onChange={(e) => {
              select(e.target.value);
              choose(-1);
            }}
          >
            {choices.map((x) => (
              <option key={x.slug} value={x.slug}>
                {x.name}
              </option>
            ))}
          </select>
        </label>
        {current.items.length > 0 && (
          <label>
            {t("Opzione", "Option")}
            <select
              value={item}
              onChange={(e) => choose(Number(e.target.value))}
            >
              <option value={-1}>
                {slug === "web"
                  ? t("Prima analisi gratuita", "Free initial review")
                  : t("Da definire insieme", "Let’s decide together")}
              </option>
              {current.items.map(([label], i) => (
                <option key={i} value={i}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        )}
        <label>
          {t("Il tuo progetto", "Your project")}
          <textarea
            rows={5}
            required
            maxLength={700}
            value={text}
            onChange={(e) => edit(e.target.value)}
            placeholder={
              slug === "web"
                ? t(
                    "Indica il tuo sito e cosa vuoi migliorare.",
                    "Share your website and what you want to improve.",
                  )
                : t(
                    "Obiettivi, tempi e budget indicativo…",
                    "Goals, timing and approximate budget…",
                  )
            }
          />
        </label>
        <p className="fine">
          {t(
            "Si aprirà una bozza nella tua app di posta. Controllala e inviala da lì, oppure copia il testo e scrivimi direttamente.",
            "Review and send the draft from your email app, or copy it and email me directly.",
          )}{" "}
          <Link href="/privacy">{t("Privacy", "Privacy")}</Link>
        </p>
        <div className="actions">
          <button className="pill" type="submit" disabled={!valid}>
            {t("Apri l’email", "Open email draft")}
            <ArrowUpRight aria-hidden="true" />
          </button>
          <button
            type="button"
            className="minor"
            disabled={!valid}
            onClick={copy}
          >
            <Copy size={17} aria-hidden="true" />
            {t("Copia testo", "Copy text")}
          </button>
        </div>
        {copied === "ok" && (
          <p role="status">{t("Testo copiato.", "Copied.")}</p>
        )}
        {copied === "manual" && (
          <label>
            {t("Seleziona e copia la bozza", "Select and copy the draft")}
            <textarea
              readOnly
              value={body}
              rows={6}
              onFocus={(e) => e.target.select()}
            />
          </label>
        )}
      </form>
    </div>
  );
}
