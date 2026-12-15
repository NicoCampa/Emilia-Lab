"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowUp, ArrowUpRight, MessageCircle, X } from "lucide-react";
import { assistantMessageLimit, assistantServiceSlugs, type AssistantTopic } from "@/content/assistant";
import type { AssistantIntent } from "@/lib/assistantIntent";
import { contactUrl } from "@/content/studio";
import Link from "@/components/Link";
import { useLanguage } from "./LanguageProvider";

type Message = {
  id: number;
  role: "user" | "assistant";
  text: string;
};

type Question = { text: string; topic?: AssistantTopic };

export function StudioAssistant() {
  const { locale, t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const nextId = useRef(0);
  const context = useRef<AssistantIntent | null>(null);
  const titleId = useId();
  const hintId = useId();
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [retry, setRetry] = useState<Question | null>(null);
  const [service, setService] = useState("");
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

  useEffect(() => {
    const list = thread.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, pending, retry]);

  useEffect(() => {
    const panel = dialog.current;
    const viewport = window.visualViewport;
    if (!panel || !viewport) return;

    function adjustForKeyboard() {
      if (!panel || !viewport || !panel.open) return;
      const covered = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      panel.style.setProperty("--chat-keyboard-inset", `${covered}px`);
      panel.style.setProperty("--chat-visible-height", `${viewport.height}px`);
    }

    viewport.addEventListener("resize", adjustForKeyboard);
    viewport.addEventListener("scroll", adjustForKeyboard);
    return () => {
      viewport.removeEventListener("resize", adjustForKeyboard);
      viewport.removeEventListener("scroll", adjustForKeyboard);
    };
  }, []);

  function append(role: Message["role"], text: string) {
    const id = ++nextId.current;
    setMessages((current) => [...current, { id, role, text }]);
  }

  async function ask(question: Question, isRetry = false) {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setRetry(null);
    if (!isRetry) append("user", question.text);
    try {
      const response = await fetch(`/api/assistente?lang=${locale}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(question.topic
          ? { topic: question.topic }
          : { message: question.text, context: context.current }),
        signal: AbortSignal.timeout(13000),
      });
      if (!response.ok) throw new Error("Assistant unavailable");
      const data = await response.json();
      if (data.clarify === true) {
        append("assistant", t(
          "Posso aiutarti con i servizi e i prezzi di Emilia Lab. Su cosa vuoi saperne di più?",
          "I can help with Emilia Lab’s services and prices. What would you like to know more about?",
        ));
      } else {
        if (typeof data.answer !== "string" || !data.context) throw new Error("Invalid answer");
        const intent: AssistantIntent = data.context;
        context.current = intent;
        setService(intent.topics.length === 1 ? assistantServiceSlugs[intent.topics[0]] : "");
        append("assistant", data.answer);
      }
    } catch {
      setRetry(question);
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || busy.current) return;
    setDraft("");
    void ask({ text });
  }

  function handleEnter(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing && event.nativeEvent.keyCode !== 229) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  const typing = t("L’assistente sta scrivendo", "The assistant is typing");
  const placeholder = t("Scrivi un messaggio…", "Write a message…");

  return (
    <>
      <button
        className="studio-chat-launcher"
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          if (thread.current) thread.current.scrollTop = thread.current.scrollHeight;
        }}
      >
        <MessageCircle size={23} aria-hidden="true" />
        <span>{title}</span>
      </button>
      <dialog
        className="studio-chat"
        ref={dialog}
        aria-labelledby={titleId}
        onClose={(event) => {
          event.currentTarget.style.removeProperty("--chat-keyboard-inset");
          event.currentTarget.style.removeProperty("--chat-visible-height");
        }}
      >
        <header className="studio-chat-heading">
          <div className="studio-chat-identity">
            <img src="/brand/favicon.svg" width={38} height={38} alt="" />
            <div>
              <h2 id={titleId}>{title}</h2>
              <span>Emilia Lab</span>
            </div>
          </div>
          <button type="button" aria-label={t("Chiudi", "Close")} onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div
          className="studio-chat-thread"
          ref={thread}
          role="log"
          aria-label={t("Conversazione", "Conversation")}
          tabIndex={0}
        >
          <p className="studio-chat-bubble">
            {t("Ciao! Come posso aiutarti con il tuo progetto?", "Hi! How can I help with your project?")}
          </p>
          {messages.map((message) => (
            <p
              className={`studio-chat-bubble studio-chat-bubble--${message.role}`}
              key={message.id}
            >
              <span className="sr-only">
                {message.role === "user" ? t("Tu", "You") : title}{" · "}
              </span>
              {message.text}
            </p>
          ))}
          {pending && (
            <div className="studio-chat-bubble studio-chat-typing">
              <span className="sr-only">{typing}</span>
              <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
            </div>
          )}
          {retry && (
            <div className="studio-chat-retry">
              <p>{t("La risposta non è arrivata.", "The reply didn’t come through.")}</p>
              <button type="button" onClick={() => void ask(retry, true)}>{t("Riprova", "Try again")}</button>
            </div>
          )}
        </div>
        <div className="studio-chat-bottom">
          <div className="studio-chat-topics" role="group" aria-label={t("Categorie", "Categories")}>
            {topicIds.map((topic) => (
              <button
                type="button"
                key={topic}
                aria-disabled={pending}
                onClick={() => void ask({ text: topics[topic], topic })}
              >
                {topics[topic]}
              </button>
            ))}
          </div>
          <form className="studio-chat-composer" onSubmit={send}>
            <textarea
              aria-label={t("Messaggio", "Message")}
              aria-describedby={hintId}
              rows={2}
              maxLength={assistantMessageLimit}
              placeholder={placeholder}
              value={draft}
              onChange={(event) => setDraft(event.currentTarget.value)}
              onKeyDown={handleEnter}
            />
            <button type="submit" disabled={!draft.trim() || pending} aria-label={t("Invia messaggio", "Send message")}>
              <ArrowUp size={22} aria-hidden="true" />
            </button>
          </form>
          <p className="studio-chat-hint" id={hintId}>
            {t("Risposte AI. Evita dati personali.", "AI responses. Avoid sharing personal data.")}{" "}
            <Link href="/privacy#studio-assistant" onClick={() => dialog.current?.close()}>{t("Privacy", "Privacy")}</Link>
          </p>
        </div>
        <footer className="studio-chat-footer">
          <Link href={service ? contactUrl(service) : "/contatti"} onClick={() => dialog.current?.close()}>
            {t("Contatta Emilia Lab", "Contact Emilia Lab")} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </footer>
      </dialog>
    </>
  );
}
