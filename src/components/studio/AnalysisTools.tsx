"use client";
import { useState } from "react";
import { ArrowRight, Check, Minus } from "lucide-react";
import { useCopy } from "../LanguageProvider";
import { matchesTerm } from "@/lib/keywords";
import { localIntent, type Intent } from "@/lib/leads";
import type { audit } from "@/lib/visibility";

async function analyze(endpoint: string, input: string) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ input }),
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw Error("Unavailable");
  return response.json();
}
export function Visibility() {
  const t = useCopy();
  const [site, setSite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [data, setData] = useState<Awaited<ReturnType<typeof audit>> | null>(
    null,
  );
  const labels = {
    title: t("Titolo della pagina", "Page title"),
    description: t("Meta descrizione", "Meta description"),
    heading: t("Titolo principale H1", "Main heading H1"),
    language: t("Lingua dichiarata", "Declared language"),
    structured: t("Dati strutturati JSON-LD", "Structured data in JSON-LD"),
    links: t("Link di navigazione o contatto", "Navigation or contact links"),
    indexable: t(
      "Nessuna direttiva noindex rilevata",
      "No noindex directive detected",
    ),
  };
  async function check() {
    setData(null);
    setStatus("loading");
    try {
      const url = new URL(
        /^https?:\/\//i.test(site.trim())
          ? site.trim()
          : "https://" + site.trim(),
      );
      if (
        url.username ||
        url.password ||
        url.port ||
        !url.hostname.includes(".")
      )
        throw Error("Domain");
      setData(await analyze("/api/visibilita", url.hostname));
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }
  return (
    <div className="fields">
      <p>
        {t(
          "Verifica sette segnali tecnici nella pagina iniziale di un sito pubblico. Il test legge l’HTML iniziale via HTTPS. Non misura le citazioni nelle risposte AI né il posizionamento su Google.",
          "Check seven technical signals on a public homepage. The test reads the initial HTML over HTTPS. It cannot measure AI citations or Google rankings.",
        )}
      </p>
      <form
        className="fields"
        onSubmit={(e) => {
          e.preventDefault();
          void check();
        }}
      >
        <label>
          {t("Dominio del sito", "Website domain")}
          <input
            type="text"
            inputMode="url"
            autoCapitalize="off"
            placeholder="emilia-lab.vercel.app"
            maxLength={255}
            required
            value={site}
            disabled={status === "loading"}
            onChange={(e) => {
              setSite(e.target.value);
              setData(null);
              setStatus("idle");
            }}
          />
        </label>
        <div className="actions">
          <button
            className="pill"
            disabled={!site.trim() || status === "loading"}
          >
            {status === "loading"
              ? t("Verifica in corso…", "Checking…")
              : t("Analizza il sito", "Check website")}
            <ArrowRight aria-hidden="true" />
          </button>
          <button
            className="minor"
            type="button"
            disabled={status === "loading"}
            onClick={() => {
              setSite("emilia-lab.vercel.app");
              setStatus("idle");
              setData(null);
            }}
          >
            {t("Usa Emilia Lab", "Use Emilia Lab")}
          </button>
        </div>
      </form>
      {status === "error" && (
        <p role="alert">
          {t(
            "Non riesco a leggere la pagina. Verifica il dominio e riprova tra poco. Alcuni siti bloccano le richieste automatiche o reindirizzano a pagine interne.",
            "Couldn’t read this page. Check the domain and try again shortly. Some sites block automated requests or redirect to internal pages.",
          )}
        </p>
      )}
      {data && (
        <div className="result" role="status">
          <h3>{data.host}</h3>
          <p>
            {Object.values(data.checks).filter(Boolean).length}/7{" "}
            {t("verifiche superate", "checks passed")}
          </p>
          {(Object.keys(labels) as Array<keyof typeof labels>).map((id) => (
            <div key={id} className="result-row">
              {data.checks[id] ? (
                <Check aria-hidden="true" />
              ) : (
                <Minus aria-hidden="true" />
              )}
              <span>{labels[id]}</span>
              <b>{data.checks[id] ? "OK" : t("Verifica", "Review")}</b>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

type Result = { intent: Intent; confidence?: number };
export function Leads({ enabled }: { enabled: boolean }) {
  const t = useCopy();
  const examples = [
    t(
      "Vorrei comprare un trilocale a Modena. Budget 250.000 €. Possiamo fissare una visita?",
      "I’d like to buy a flat in Modena. Budget €250,000. Could we schedule a viewing?",
    ),
    t(
      "Cerco un bilocale in affitto a Parma. Quali zone consigliate?",
      "I’m looking to rent a one-bedroom apartment in Parma. Which areas do you recommend?",
    ),
    t(
      "Sto pensando di vendere casa a Bologna. Fate valutazioni?",
      "I’m thinking of selling my home in Bologna. Do you offer valuations?",
    ),
  ];
  const [text, change] = useState(examples[0]);
  const [data, setData] = useState<Result | null>(null);
  const [busy, wait] = useState(false);
  const [failed, fail] = useState(false);
  const [live, setLive] = useState(false);
  function clear() {
    setData(null);
    fail(false);
  }
  function update(value: string) {
    change(value);
    clear();
  }
  const example = examples.indexOf(text);
  const budget =
    example === 0 ||
    /[€$]\s*\d|\d[\d.,]*\s*(€|euro|mila|k\b)|budget\D{0,6}\d/i.test(text);
  const visit =
    example === 0 ||
    matchesTerm(text, [t("visita", "Visit"), t("visita", "viewing")]) ||
    /visit|appuntament|viewing|sopralluogo/i.test(text);
  const outputs = {
    buy: [
      t("Acquisto", "Buying"),
      visit && budget
        ? t("Proponi un orario per la visita.", "Suggest a viewing time.")
        : budget
          ? t("Chiedi se desidera una visita.", "Offer a viewing.")
          : t("Chiedi il budget indicativo.", "Ask about budget."),
    ],
    rent: [
      t("Affitto", "Renting"),
      budget
        ? t("Verifica la data di ingresso.", "Check the move-in date.")
        : t("Chiedi il canone mensile desiderato.", "Ask about monthly rent."),
    ],
    sell: [
      t("Vendita", "Selling"),
      t(
        "Proponi una valutazione con un consulente.",
        "Offer a valuation with an agent.",
      ),
    ],
    review: [
      t("Da verificare", "Review"),
      t(
        "Assegna il messaggio a una persona per chiarire la richiesta.",
        "Ask a team member to clarify the request.",
      ),
    ],
  };
  async function classify() {
    clear();
    if (!live) {
      const sampleIntents: Intent[] = ["buy", "rent", "sell"];
      setData({
        intent:
          sampleIntents[example] ??
          localIntent(text, {
            buy: matchesTerm(text, [
              t("comprare", "buy"),
              t("acquisto", "purchase"),
              outputs.buy[0],
            ]),
            rent: matchesTerm(text, [t("affitto", "rent"), outputs.rent[0]]),
            sell: matchesTerm(text, [
              t("vendere", "sell"),
              t("valutazione", "valuation"),
              outputs.sell[0],
            ]),
            review: matchesTerm(text, [
              t("no", "no"),
              t("non", "not"),
              t("senza", "without"),
            ]),
          }),
      });
      return;
    }
    wait(true);
    try {
      setData(await analyze("/api/jev", text));
    } catch {
      fail(true);
    } finally {
      wait(false);
    }
  }
  return (
    <div className="fields">
      <p>
        {t(
          "Prova a smistare le richieste di un’agenzia immobiliare. Usa solo messaggi inventati, senza dati personali.",
          "Sort enquiries for a real estate agency. Use fictional messages without personal data.",
        )}
      </p>
      <div className="actions samples">
        {examples.map((s, i) => (
          <button
            type="button"
            key={i}
            disabled={busy}
            aria-pressed={text === s}
            onClick={() => update(s)}
          >
            {t("Esempio", "Example")} {i + 1}
          </button>
        ))}
      </div>
      <label>
        {t("Richiesta", "Enquiry")}
        <textarea
          value={text}
          rows={4}
          maxLength={500}
          disabled={busy}
          onChange={(e) => update(e.target.value)}
        />
      </label>
      {enabled && (
        <label className="check">
          <input
            type="checkbox"
            checked={live}
            disabled={busy}
            onChange={(e) => {
              setLive(e.target.checked);
              clear();
            }}
          />
          {t(
            "Invia il testo a TypeSafe AI per classificare l’intento con Jev",
            "Send text to TypeSafe AI to classify intent with Jev",
          )}
        </label>
      )}
      <p className="fine">
        {live
          ? t(
              "Jev valuta l’intento. Sotto l’80% di confidenza il messaggio passa in revisione. Le altre verifiche usano parole chiave.",
              "Jev evaluates intent. Below 80% confidence the message is flagged for review. Other checks use keywords.",
            )
          : t(
              "Demo locale basata su parole chiave. Jev non è attivo. Nessuna richiesta viene inoltrata.",
              "Local keyword demo. Jev is inactive. No enquiries are forwarded.",
            )}
      </p>
      <button
        className="pill"
        type="button"
        disabled={busy || !text.trim()}
        onClick={classify}
      >
        {busy ? t("Analisi…", "Working…") : t("Classifica", "Classify")}
        <ArrowRight aria-hidden="true" />
      </button>
      {failed && (
        <p role="alert">
          {t(
            "Jev non disponibile. Riprova o deseleziona Jev per usare le regole locali.",
            "Jev unavailable. Retry or deselect Jev to use local rules.",
          )}
        </p>
      )}
      {data && (
        <div className="result" role="status">
          <h3>{outputs[data.intent][0]}</h3>
          <p>
            {data.confidence === undefined
              ? t("Regole locali", "Local rules")
              : `Jev · ${Math.round(data.confidence * 100)}%`}
          </p>
          <div className="result-row">
            {t("Budget", "Budget")}{" "}
            <b>
              {budget ? t("Rilevato", "Detected") : t("Da verificare", "Check")}
            </b>
          </div>
          <div className="result-row">
            {t("Visita", "Viewing")}
            <b>
              {visit
                ? t("Menzionata", "Mentioned")
                : t("Da verificare", "Check")}
            </b>
          </div>
          <p>{outputs[data.intent][1]}</p>
        </div>
      )}
    </div>
  );
}
