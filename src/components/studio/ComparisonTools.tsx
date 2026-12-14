"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useCopy, useLanguage } from "../LanguageProvider";
import { experiments } from "@/content/experiments";

export function Compare() {
  const { language } = useLanguage();
  const t = useCopy();
  const sample = experiments[language][0];
  const [texts, set] = useState(sample.responses[1]);
  const [keyword, change] = useState(t("esempio", "example"));
  const [vote, choose] = useState<number | null>(null);
  const [demo, showDemo] = useState(true);
  return (
    <div className="fields">
      <p>
        {t(
          "Confronta due risposte allo stesso prompt. Parti dagli esempi preparati oppure incolla l’output dei tuoi modelli. L’analisi è locale e non verifica i fatti.",
          "Compare two answers to one prompt. Start with prepared examples or paste outputs from your models. Checks are local and do not verify facts.",
        )}
      </p>
      {demo && <p className="sample-prompt">{sample.prompts[1]}</p>}
      <label>
        {t("Termine da cercare", "Term to find")}
        <input
          value={keyword}
          onChange={(e) => {
            change(e.target.value);
            choose(null);
          }}
          maxLength={70}
        />
      </label>
      <div className="model-grid">
        {texts.map((text, i) => {
          const label = t("Risposta ", "Answer ") + (i ? "B" : "A");
          const count = text.trim() ? text.trim().split(/\s+/).length : 0;
          const match =
            keyword.trim() &&
            text.toLowerCase().includes(keyword.trim().toLowerCase());
          return (
            <div className="fields" key={i}>
              <label>
                {label}
                <textarea
                  maxLength={6000}
                  rows={7}
                  value={text}
                  onChange={(e) => {
                    set(texts.map((s, j) => (i === j ? e.target.value : s)));
                    choose(null);
                    showDemo(false);
                  }}
                />
              </label>
              <p className="fine">
                {count} {t("parole", "words")} · {text.length}{" "}
                {t("caratteri", "characters")}{" "}
                {keyword.trim() && (
                  <>
                    <br />
                    {match
                      ? t("Termine presente", "Term found")
                      : t("Termine assente", "Term missing")}
                  </>
                )}
              </p>
              <button
                className="minor"
                aria-pressed={vote === i}
                disabled={texts.some((x) => !x.trim())}
                onClick={() => choose(i)}
              >
                {t("Preferisco la risposta ", "I prefer answer ")}
                {i ? "B" : "A"}
              </button>
            </div>
          );
        })}
      </div>
      {vote !== null && (
        <div role="status" className="result">
          {t("Hai scelto la risposta ", "You chose answer ")}
          {vote ? "B" : "A"}.{" "}
          {t(
            "Verifica anche le fonti e il rispetto dei vincoli prima di riutilizzarla.",
            "Check sources and constraints before reusing it.",
          )}
        </div>
      )}
      <div className="actions">
        <button
          type="button"
          className="minor"
          onClick={() => {
            set(["", ""]);
            change("");
            choose(null);
            showDemo(false);
          }}
        >
          {t("Svuota", "Clear")}
        </button>
        <button
          type="button"
          className="minor"
          onClick={() => {
            set(sample.responses[1]);
            change(t("esempio", "example"));
            choose(null);
            showDemo(true);
          }}
        >
          <RotateCcw size={16} aria-hidden="true" />
          {t("Ripristina esempi", "Restore examples")}
        </button>
        <Link href="/playground" className="minor">
          {t("Altri esercizi", "More exercises")}
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function Savings() {
  const t = useCopy();
  const { language } = useLanguage();
  const rows = [
    [t("Operazioni a settimana", "Tasks each week"), 1, 500, 40],
    [t("Minuti per operazione", "Minutes per task"), 1, 120, 15],
    [t("Tempo automatizzabile", "Time that can be automated"), 0, 100, 60],
    [t("Costo orario del lavoro", "Hourly cost of work"), 1, 200, 30],
  ] as const;
  const [values, set] = useState<number[]>(rows.map((r) => r[3]));
  const [tasks, minutes, percent, cost] = values;
  const hours = (((((tasks * minutes) / 60) * percent) / 100) * 52) / 12;
  const format = (num: number) =>
    num.toLocaleString(language === "it" ? "it-IT" : "en-GB", {
      maximumFractionDigits: 1,
    });
  return (
    <div className="fields">
      <p>
        {t(
          "Parti da un’attività ripetitiva, come preparare preventivi. Regola i valori per stimare il tempo liberato in un mese medio.",
          "Choose a recurring task such as drafting quotes. Adjust the values to estimate time saved in an average month.",
        )}
      </p>
      {rows.map(([label, min, max], i) => (
        <label className="range-field" key={i}>
          <span>
            {label}
            <strong>
              {values[i]}
              {["", "", "%", " €"][i]}
            </strong>
          </span>
          <input
            aria-label={label}
            type="range"
            min={min}
            max={max}
            value={values[i]}
            onChange={(e) =>
              set(values.map((v, j) => (i === j ? Number(e.target.value) : v)))
            }
          />
        </label>
      ))}
      <div className="result" role="status">
        <h3>
          {format(hours)} {t("ore al mese", "hours a month")}
        </h3>
        <p>
          {t("Valore stimato del tempo", "Estimated value of time")} · €
          {format(hours * cost)}
        </p>
      </div>
      <p className="fine">
        {t(
          "Stima su 52 settimane divise per 12 mesi, prima dei costi di software, avvio e controllo umano. Il tempo liberato non equivale necessariamente a una riduzione dei costi.",
          "Estimate based on 52 weeks over 12 months before software, setup and review costs. Time freed up may not reduce cash expenses.",
        )}
      </p>
      <button
        className="minor"
        type="button"
        onClick={() => set(rows.map((r) => r[3]))}
      >
        <RotateCcw size={16} aria-hidden="true" />
        {t("Ripristina", "Reset")}
      </button>
    </div>
  );
}
