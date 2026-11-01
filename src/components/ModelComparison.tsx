"use client";

import { ArrowRight, Check, FlaskConical, RotateCcw } from "lucide-react";
import { useId, useState } from "react";
import { experiments } from "@/content/experiments";
import { useLanguage } from "./LanguageProvider";

export function ModelComparison({ expanded = false }: { expanded?: boolean }) {
  const { content, language } = useLanguage();
  const copy = content.playground;
  const [scenario, setScenario] = useState(0);
  const [mode, setMode] = useState(1);
  const [choice, setChoice] = useState<number | null>(null);
  const id = useId();
  const example = experiments[language][scenario];
  function changeMode(value: number) {
    setMode(value);
    setChoice(null);
  }
  return (
    <div className="comparison-wrap">
      {expanded ? (
        <div className="scenario-picker">
          <label htmlFor={`${id}-scenario`}>{copy.scenarios}</label>
          <select
            id={`${id}-scenario`}
            value={scenario}
            onChange={(event) => {
              setScenario(Number(event.target.value));
              setChoice(null);
            }}
          >
            {experiments[language].map((item, index) => (
              <option key={index} value={index}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
      ) : null}
      <div className="comparison">
        <div className="comparison-heading">
          <FlaskConical size={19} aria-hidden="true" />
          <span>{copy.label}</span>
          {expanded ? (
            <button
              className="icon-button"
              type="button"
              title={copy.reset}
              aria-label={copy.reset}
              onClick={() => {
                setChoice(null);
                setMode(0);
              }}
            >
              <RotateCcw size={17} />
            </button>
          ) : null}
        </div>
        <div
          className="segmented-control"
          role="group"
          aria-label={
            language === "it" ? "Contesto del prompt" : "Prompt context"
          }
        >
          {[copy.generic, copy.context].map((label, index) => (
            <button
              type="button"
              key={index}
              aria-pressed={mode === index}
              onClick={() => changeMode(index)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="comparison-prompt">{example.prompts[mode]}</p>
        <div className="response-grid">
          {example.responses[mode].map((response, index) => (
            <article
              className={`response ${choice === index ? "response-selected" : ""}`}
              key={index}
            >
              <h3>
                <span className="response-dot" />
                {copy.response} {index === 0 ? "A" : "B"}
                {choice === index ? (
                  <Check size={16} aria-hidden="true" />
                ) : null}
              </h3>
              <p>{response}</p>
            </article>
          ))}
        </div>
        <div className="comparison-vote">
          <p>{copy.question}</p>
          <div role="group" aria-label={copy.question}>
            {["A", "B"].map((label, index) => (
              <button
                type="button"
                key={index}
                aria-label={`${copy.choice} ${label}`}
                aria-pressed={choice === index}
                onClick={() => setChoice(index)}
              >
                {label}
                {choice === index ? (
                  <Check size={14} aria-hidden="true" />
                ) : null}
              </button>
            ))}
          </div>
        </div>
        {choice !== null ? (
          <p className="comparison-feedback" role="status">
            {copy.feedback}
          </p>
        ) : null}
        <p className="comparison-disclosure">{copy.disclosure}</p>
      </div>
      {expanded ? (
        <aside className="takeaway-box">
          <ArrowRight size={19} aria-hidden="true" />
          <div>
            <strong>{copy.takeaway}</strong>
            <p>{example.takeaway}</p>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
