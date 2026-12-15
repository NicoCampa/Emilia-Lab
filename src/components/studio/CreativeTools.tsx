"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ArrowUp, ArrowLeftRight, RotateCcw } from "lucide-react";
import { matchesTerm } from "@/lib/keywords";
import { useCopy } from "../LanguageProvider";

export function Photography() {
  const t = useCopy();
  const [value, setValue] = useState(46);
  return (
    <div className="fields">
      <p>
        {t(
          "Limone è un marchio inventato. Trascina il cursore per confrontare lo scatto da catalogo con la campagna estiva. Entrambe le immagini sono generate con AI.",
          "Limone is a fictional brand. Drag the slider to compare the catalogue shot with the summer campaign. Both images are AI-generated.",
        )}
      </p>
      <div className="photo-slider">
        <Image
          src="/studio/limone.webp"
          fill
          unoptimized
          priority
          alt={t(
            "Lattina tra limoni e spruzzi d’acqua",
            "Can framed by lemons and splashing water",
          )}
        />
        <Image
          src="/studio/pack.webp"
          fill
          unoptimized
          priority
          alt={t("Lattina su fondo grigio", "Can against grey")}
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
        />
        {value > 0 && value < 100 && (
          <span style={{ left: `${value}%` }}>
            <ArrowLeftRight aria-hidden="true" />
          </span>
        )}
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          aria-label={t("Confronta prima e dopo", "Compare before and after")}
          onChange={(e) => setValue(+e.target.value)}
        />
      </div>
      <div className="actions samples">
        {[
          t("Catalogo", "Catalogue"),
          t("Confronta", "Compare"),
          t("Campagna", "Campaign"),
        ].map((s, i) => (
          <button
            type="button"
            key={i}
            onClick={() => setValue([100, 50, 0][i])}
            aria-pressed={
              i === 1 ? value > 0 && value < 100 : value === [100, 50, 0][i]
            }
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Assistant() {
  const t = useCopy();
  const answers: [RegExp, string, string][] = [
    [
      /check.?in|arriv|ingresso/i,
      t("A che ora è il check-in?", "When is check-in?"),
      t(
        "Puoi arrivare dalle 15 alle 20. Per arrivi più tardi chiedi conferma alla reception.",
        "Check-in is from 3 to 8 pm. For later arrivals, confirm with reception.",
      ),
    ],
    [
      /check.?out|partenz|lasciar|leav/i,
      t("E il check-out?", "What about check-out?"),
      t(
        "Puoi lasciare la camera entro le 11 e tenere i bagagli in reception fino alle 18.",
        "Check out by 11 am. You can leave luggage at reception until 6 pm.",
      ),
    ],
    [
      /colazion|breakfast|mangi|ristorant/i,
      t("La colazione è inclusa?", "Is breakfast included?"),
      t(
        "La colazione è inclusa e viene servita in veranda dalle 7.30 alle 10. Avvisa la reception per esigenze alimentari.",
        "Breakfast is included and served on the veranda from 7:30 to 10 am. Let reception know about dietary requirements.",
      ),
    ],
    [
      /parchegg|parking|auto|car\b/i,
      t("Dove parcheggio?", "Is there parking?"),
      t(
        "Il parcheggio gratuito è dietro al casale. Segui i cartelli all’ingresso.",
        "Free parking is behind the house. Follow the signs at the entrance.",
      ),
    ],
    [
      /cane|cani|gatt|animali|pet|dog|cat\b/i,
      t("Posso portare il cane?", "Can I bring a dog?"),
      t(
        "Gli animali sono ammessi nelle camere al piano terra. Chiedi conferma prima di prenotare.",
        "Pets are welcome in the ground floor rooms. Please confirm before booking.",
      ),
    ],
    [
      /prezz|cost|book|disponib|prenot|price|availab|camera|room/i,
      t("Come prenoto?", "How do I book?"),
      t(
        "Per prezzi e disponibilità serve la reception. Indica date e numero di ospiti. Questa demo non effettua prenotazioni.",
        "Reception can confirm prices and availability. Have your dates and group size ready. This demo does not make bookings.",
      ),
    ],
  ];
  const [input, edit] = useState("");
  const [history, setHistory] = useState<
    { question: string; answer: number }[]
  >([]);
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = log.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [history]);
  function ask(message: string) {
    const question = message.trim();
    if (!question) return;
    const terms = [
      [t("check-in", "check-in"), t("arrivo", "arrival")],
      [t("check-out", "check-out"), t("partenza", "departure")],
      [t("colazione", "breakfast")],
      [t("parcheggio", "parking")],
      [t("animali", "pets"), t("cane", "dog"), t("gatto", "cat")],
      [t("prezzo", "price"), t("prenotazione", "booking"), t("camera", "room")],
    ];
    let answer = answers.findIndex(([, label]) => label === question);
    if (answer < 0)
      answer = terms.findIndex((group) => matchesTerm(question, group));
    if (answer < 0)
      answer = answers.findIndex(([pattern]) => pattern.test(question));
    setHistory((h) => [...h.slice(-15), { question, answer }]);
    edit("");
  }
  return (
    <div className="fields">
      <p>
        {t(
          "Casa sui colli è un agriturismo immaginario. Prova la chat con risposte predefinite. I messaggi restano nel browser.",
          "Casa sui colli is a fictional farmhouse. Try the chat with preset replies. Messages stay in your browser.",
        )}
      </p>
      <div className="guest-chat">
        <div className="guest-cover">
          <Image src="/studio/casa.webp" alt="" fill unoptimized priority />
          <span className="serif">Casa sui colli</span>
        </div>
        <div
          className="messages"
          role="log"
          ref={log}
          aria-label={t("Conversazione", "Conversation")}
        >
          <p>
            {t(
              "Ciao! Cosa vuoi sapere sul soggiorno?",
              "Hello! What would you like to know about your stay?",
            )}
          </p>
          {history.map((item, i) => (
            <div key={i}>
              <p>{item.question}</p>
              <p>
                {answers[item.answer]?.[2] ??
                  t(
                    "Non ho questa informazione. Puoi provare una domanda qui sotto o chiedere alla reception.",
                    "I don’t have that information. Try a question below or check with reception.",
                  )}
              </p>
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
        >
          <input
            required
            value={input}
            onChange={(e) => edit(e.target.value)}
            maxLength={220}
            placeholder={t("Scrivi una domanda…", "Ask a question…")}
            aria-label={t("Domanda", "Question")}
          />
          <button disabled={!input.trim()} aria-label={t("Invia", "Send")}>
            <ArrowUp aria-hidden="true" />
          </button>
        </form>
      </div>
      <div className="actions samples">
        {answers.map(([, label], i) => (
          <button type="button" key={i} onClick={() => ask(label)}>
            {label}
          </button>
        ))}
      </div>
      {!!history.length && (
        <button
          type="button"
          className="minor"
          onClick={() => {
            setHistory([]);
            edit("");
          }}
        >
          <RotateCcw size={16} aria-hidden="true" />{" "}
          {t("Ricomincia", "Restart")}
        </button>
      )}
    </div>
  );
}
