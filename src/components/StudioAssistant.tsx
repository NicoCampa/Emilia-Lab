"use client";

import { useId, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";
import type { AssistantTopic } from "@/content/assistant";
import { contactUrl } from "@/content/studio";
import Link from "@/components/Link";
import { useLanguage } from "./LanguageProvider";

export function StudioAssistant() {
  const { locale, t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const busy = useRef(false);
  const [pending, setPending] = useState<AssistantTopic | null>(null);
  const [result, setResult] = useState<{ topic: AssistantTopic; answer: string }>();
  const [failed, setFailed] = useState(false);
  const title = t("Assistente AI", "AI assistant");
  const topics: Record<AssistantTopic, string> = {
    web: t("Siti e ricerca AI", "Websites and AI search"),
    automation: t("Automazioni e preventivi", "Automation and quotes"),
    creative: t("Campagne e avatar AI", "Campaigns and AI avatars"),
    decision: t("Modelli decisionali", "Decision models"),
    training: t("Corsi e formazione", "Courses and training"),
    pricing: t("Prezzi indicativi", "Starting prices"),
  };
  const topicIds = Object.keys(topics) as AssistantTopic[];
  const serviceSlugs: Record<AssistantTopic, string> = {
    web: "web",
    automation: "automazioni",
    creative: "creative",
    decision: "decisioni",
    training: "academy",
    pricing: "",
  };
  const service = result && serviceSlugs[result.topic];

  async function ask(topic: AssistantTopic) {
    if (busy.current) return;
    busy.current = true;
    setPending(topic);
    setResult(undefined);
    setFailed(false);
    try {
      const response = await fetch(`/api/assistente?lang=${locale}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: topic }),
        signal: AbortSignal.timeout(13000),
      });
      if (!response.ok) throw new Error("Assistant unavailable");
      const data = await response.json();
      if (typeof data.answer !== "string") throw new Error("Invalid answer");
      setResult({ topic, answer: data.answer });
    } catch {
      setFailed(true);
    } finally {
      busy.current = false;
      setPending(null);
    }
  }

  return (
    <>
      <button
        className="studio-chat-launcher"
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <MessageCircle size={23} aria-hidden="true" />
        <span>{title}</span>
      </button>
      <dialog className="studio-chat" ref={dialog} aria-labelledby={titleId}>
        <div className="studio-chat-heading">
          <h2 id={titleId}>{title}</h2>
          <button type="button" aria-label={t("Chiudi", "Close")} onClick={() => dialog.current?.close()}>
            <X size={21} aria-hidden="true" />
          </button>
        </div>
        <div className="studio-chat-body">
          <p>
            {t(
              "Scegli una domanda sui servizi di Emilia Lab. Le risposte sono generate da DeepSeek e possono contenere errori.",
              "Choose a question about Emilia Lab’s services. DeepSeek generates the answers, which may contain errors.",
            )}
          </p>
          <div className="studio-chat-topics">
            {topicIds.map((topic) => (
              <button
                type="button"
                key={topic}
                aria-pressed={(pending ?? result?.topic) === topic}
                aria-disabled={pending !== null}
                onClick={() => void ask(topic)}
              >
                {topics[topic]}
              </button>
            ))}
          </div>
          <div className="studio-chat-result" role="status">
            {pending && <p>{t("Sto preparando la risposta…", "Preparing your answer…")}</p>}
            {result && <p>{result.answer}</p>}
            {failed && (
              <p>{t(
                "L’assistente è temporaneamente indisponibile. Riprova o contatta Emilia Lab.",
                "The assistant is temporarily unavailable. Try again or contact Emilia Lab.",
              )}</p>
            )}
          </div>
        </div>
        <div className="studio-chat-footer">
          <Link href="/privacy#studio-assistant" onClick={() => dialog.current?.close()}>{t("Privacy", "Privacy")}</Link>
          <Link href={service ? contactUrl(service) : "/contatti"} onClick={() => dialog.current?.close()}>
            {t("Contatta Emilia Lab", "Contact Emilia Lab")} <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </dialog>
    </>
  );
}
